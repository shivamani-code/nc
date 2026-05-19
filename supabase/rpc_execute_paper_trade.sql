-- ============================================================
-- RPC: execute_paper_trade
-- Atomic execution of paper trades (Buy/Sell)
-- ============================================================
CREATE OR REPLACE FUNCTION public.execute_paper_trade(
  p_portfolio_id UUID,
  p_symbol TEXT,
  p_asset_name TEXT,
  p_side TEXT, -- 'buy' or 'sell'
  p_quantity NUMERIC,
  p_price NUMERIC
) RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
  v_user_id UUID;
  v_virtual_balance NUMERIC;
  v_total_cost NUMERIC;
  v_existing_position RECORD;
  v_new_avg_price NUMERIC;
  v_new_quantity NUMERIC;
  v_realized_pnl NUMERIC := 0;
  v_trade_id UUID;
  v_transaction_id UUID;
  v_result JSONB;
BEGIN
  -- 1. Validate inputs
  IF p_quantity <= 0 THEN
    RAISE EXCEPTION 'Quantity must be greater than 0';
  END IF;
  IF p_price <= 0 THEN
    RAISE EXCEPTION 'Price must be greater than 0';
  END IF;
  IF p_side NOT IN ('buy', 'sell') THEN
    RAISE EXCEPTION 'Side must be "buy" or "sell"';
  END IF;

  -- 2. Get and lock portfolio
  SELECT user_id, virtual_balance INTO v_user_id, v_virtual_balance
  FROM public.portfolios
  WHERE id = p_portfolio_id
  FOR UPDATE; -- Row-level lock to prevent race conditions

  IF NOT FOUND THEN
    RAISE EXCEPTION 'Portfolio not found';
  END IF;

  -- Security check: ensure caller owns the portfolio
  IF v_user_id != auth.uid() THEN
    RAISE EXCEPTION 'Unauthorized';
  END IF;

  v_total_cost := p_quantity * p_price;

  -- 3. Execute Buy or Sell logic
  IF p_side = 'buy' THEN
    -- Check balance
    IF v_virtual_balance < v_total_cost THEN
      RAISE EXCEPTION 'Insufficient virtual balance';
    END IF;

    -- Deduct balance
    UPDATE public.portfolios
    SET virtual_balance = virtual_balance - v_total_cost,
        updated_at = now()
    WHERE id = p_portfolio_id;

    -- Upsert Position
    SELECT * INTO v_existing_position
    FROM public.positions
    WHERE portfolio_id = p_portfolio_id AND symbol = p_symbol AND is_open = true
    FOR UPDATE;

    IF FOUND THEN
      -- Calculate new average entry price
      -- (old_quantity * old_price + new_quantity * new_price) / total_quantity
      v_new_quantity := v_existing_position.quantity + p_quantity;
      v_new_avg_price := ((v_existing_position.quantity * v_existing_position.avg_entry_price) + v_total_cost) / v_new_quantity;

      UPDATE public.positions
      SET quantity = v_new_quantity,
          avg_entry_price = v_new_avg_price,
          current_price = p_price,
          market_value = v_new_quantity * p_price,
          updated_at = now()
      WHERE id = v_existing_position.id;
    ELSE
      -- Create new position
      INSERT INTO public.positions (
        user_id, portfolio_id, symbol, asset_name, quantity, avg_entry_price, current_price, market_value, is_open
      ) VALUES (
        v_user_id, p_portfolio_id, p_symbol, p_asset_name, p_quantity, p_price, p_price, v_total_cost, true
      );
    END IF;

  ELSE
    -- SELL LOGIC
    SELECT * INTO v_existing_position
    FROM public.positions
    WHERE portfolio_id = p_portfolio_id AND symbol = p_symbol AND is_open = true
    FOR UPDATE;

    IF NOT FOUND THEN
      RAISE EXCEPTION 'No open position found for %', p_symbol;
    END IF;

    IF v_existing_position.quantity < p_quantity THEN
      RAISE EXCEPTION 'Insufficient position quantity. You only have %', v_existing_position.quantity;
    END IF;

    -- Calculate realized PnL for this chunk
    -- PnL = (Exit Price - Entry Price) * Quantity
    v_realized_pnl := (p_price - v_existing_position.avg_entry_price) * p_quantity;

    -- Add to portfolio balance
    UPDATE public.portfolios
    SET virtual_balance = virtual_balance + v_total_cost,
        total_pnl = total_pnl + v_realized_pnl,
        updated_at = now()
    WHERE id = p_portfolio_id;

    -- Update Position
    v_new_quantity := v_existing_position.quantity - p_quantity;

    IF v_new_quantity <= 0.00000001 THEN -- Account for floating point drift
      -- Close position completely
      UPDATE public.positions
      SET quantity = 0,
          current_price = p_price,
          market_value = 0,
          is_open = false,
          closed_at = now(),
          updated_at = now()
      WHERE id = v_existing_position.id;
    ELSE
      -- Partial close
      UPDATE public.positions
      SET quantity = v_new_quantity,
          current_price = p_price,
          market_value = v_new_quantity * p_price,
          updated_at = now()
      WHERE id = v_existing_position.id;
    END IF;
  END IF;

  -- 4. Record the Trade
  INSERT INTO public.trades (
    user_id, portfolio_id, symbol, asset_name, side, order_type, quantity, price, total_value, status, executed_at
  ) VALUES (
    v_user_id, p_portfolio_id, p_symbol, p_asset_name, p_side, 'market', p_quantity, p_price, v_total_cost, 'executed', now()
  ) RETURNING id INTO v_trade_id;

  -- 5. Record the Transaction
  INSERT INTO public.transactions (
    user_id, portfolio_id, trade_id, type, amount, balance_after, description
  ) VALUES (
    v_user_id, 
    p_portfolio_id, 
    v_trade_id, 
    p_side, 
    CASE WHEN p_side = 'buy' THEN -v_total_cost ELSE v_total_cost END,
    (SELECT virtual_balance FROM public.portfolios WHERE id = p_portfolio_id),
    UPPER(p_side) || ' ' || p_quantity || ' ' || p_symbol || ' @ $' || p_price
  ) RETURNING id INTO v_transaction_id;

  -- 6. Return Success
  v_result := jsonb_build_object(
    'success', true,
    'trade_id', v_trade_id,
    'transaction_id', v_transaction_id,
    'realized_pnl', v_realized_pnl
  );

  RETURN v_result;
END;
$$;

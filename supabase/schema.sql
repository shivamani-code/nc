-- ============================================================
-- NexTrade — Supabase Database Schema
-- ============================================================
-- HOW TO USE:
--   1. Open Supabase Dashboard → SQL Editor
--   2. Paste this entire file and click "Run"
--   3. All tables, indexes, RLS policies, and triggers will be created
-- ============================================================

-- Enable UUID extension (usually already enabled on Supabase)
create extension if not exists "uuid-ossp";

-- ============================================================
-- TABLE: profiles
-- Extends auth.users with app-specific user data.
-- Created automatically on user signup via trigger.
-- ============================================================
create table if not exists public.profiles (
  id            uuid references auth.users(id) on delete cascade primary key,
  full_name     text,
  avatar_url    text,
  username      text unique,
  bio           text,
  experience_level text check (experience_level in ('beginner', 'intermediate', 'advanced')),
  created_at    timestamptz default now() not null,
  updated_at    timestamptz default now() not null
);

-- RLS
alter table public.profiles enable row level security;

create policy "Users can view their own profile"
  on public.profiles for select
  using (auth.uid() = id);

create policy "Users can update their own profile"
  on public.profiles for update
  using (auth.uid() = id);

-- ============================================================
-- TABLE: portfolios
-- Virtual trading portfolio — each user gets one default on signup.
-- ============================================================
create table if not exists public.portfolios (
  id                   uuid default uuid_generate_v4() primary key,
  user_id              uuid references auth.users(id) on delete cascade not null,
  name                 text default 'My Portfolio' not null,
  virtual_balance      numeric(20, 8) default 100000.00 not null, -- starts with $100k
  total_value          numeric(20, 8) default 100000.00 not null,
  total_pnl            numeric(20, 8) default 0.00 not null,
  total_pnl_percent    numeric(10, 4) default 0.00 not null,
  currency             text default 'USD' not null,
  is_default           boolean default true not null,
  created_at           timestamptz default now() not null,
  updated_at           timestamptz default now() not null
);

create index if not exists portfolios_user_id_idx on public.portfolios(user_id);

-- RLS
alter table public.portfolios enable row level security;

create policy "Users can view their own portfolios"
  on public.portfolios for select
  using (auth.uid() = user_id);

create policy "Users can insert their own portfolios"
  on public.portfolios for insert
  with check (auth.uid() = user_id);

create policy "Users can update their own portfolios"
  on public.portfolios for update
  using (auth.uid() = user_id);

-- ============================================================
-- TABLE: trades
-- Individual buy/sell orders placed by users.
-- ============================================================
create table if not exists public.trades (
  id             uuid default uuid_generate_v4() primary key,
  user_id        uuid references auth.users(id) on delete cascade not null,
  portfolio_id   uuid references public.portfolios(id) on delete cascade not null,
  symbol         text not null,           -- e.g. 'BTC'
  asset_name     text,                    -- e.g. 'Bitcoin'
  side           text not null check (side in ('buy', 'sell')),
  order_type     text default 'market' not null check (order_type in ('market', 'limit', 'stop')),
  quantity       numeric(20, 8) not null,
  price          numeric(20, 8) not null, -- execution price in USD
  total_value    numeric(20, 8) not null, -- quantity * price
  fee            numeric(20, 8) default 0 not null,
  status         text default 'pending' not null check (status in ('pending', 'executed', 'cancelled', 'failed')),
  executed_at    timestamptz,
  created_at     timestamptz default now() not null
);

create index if not exists trades_user_id_idx on public.trades(user_id);
create index if not exists trades_portfolio_id_idx on public.trades(portfolio_id);
create index if not exists trades_symbol_idx on public.trades(symbol);
create index if not exists trades_created_at_idx on public.trades(created_at desc);

-- RLS
alter table public.trades enable row level security;

create policy "Users can view their own trades"
  on public.trades for select
  using (auth.uid() = user_id);

create policy "Users can insert their own trades"
  on public.trades for insert
  with check (auth.uid() = user_id);

create policy "Users can update their own trades"
  on public.trades for update
  using (auth.uid() = user_id);

-- ============================================================
-- TABLE: positions
-- Currently open asset holdings derived from trades.
-- ============================================================
create table if not exists public.positions (
  id                      uuid default uuid_generate_v4() primary key,
  user_id                 uuid references auth.users(id) on delete cascade not null,
  portfolio_id            uuid references public.portfolios(id) on delete cascade not null,
  symbol                  text not null,
  asset_name              text,
  quantity                numeric(20, 8) not null,
  avg_entry_price         numeric(20, 8) not null,
  current_price           numeric(20, 8) default 0 not null,
  market_value            numeric(20, 8) default 0 not null,
  unrealized_pnl          numeric(20, 8) default 0 not null,
  unrealized_pnl_percent  numeric(10, 4) default 0 not null,
  is_open                 boolean default true not null,
  opened_at               timestamptz default now() not null,
  closed_at               timestamptz,
  updated_at              timestamptz default now() not null,
  unique (portfolio_id, symbol, is_open) -- one open position per symbol per portfolio
);

create index if not exists positions_user_id_idx on public.positions(user_id);
create index if not exists positions_portfolio_id_idx on public.positions(portfolio_id);
create index if not exists positions_symbol_idx on public.positions(symbol);
create index if not exists positions_is_open_idx on public.positions(is_open);

-- RLS
alter table public.positions enable row level security;

create policy "Users can view their own positions"
  on public.positions for select
  using (auth.uid() = user_id);

create policy "Users can insert their own positions"
  on public.positions for insert
  with check (auth.uid() = user_id);

create policy "Users can update their own positions"
  on public.positions for update
  using (auth.uid() = user_id);

-- ============================================================
-- TABLE: watchlists
-- Saved lists of crypto symbols the user wants to track.
-- ============================================================
create table if not exists public.watchlists (
  id          uuid default uuid_generate_v4() primary key,
  user_id     uuid references auth.users(id) on delete cascade not null,
  name        text default 'My Watchlist' not null,
  symbols     text[] default '{}' not null, -- e.g. '{BTC,ETH,SOL}'
  is_default  boolean default true not null,
  created_at  timestamptz default now() not null,
  updated_at  timestamptz default now() not null
);

create index if not exists watchlists_user_id_idx on public.watchlists(user_id);

-- RLS
alter table public.watchlists enable row level security;

create policy "Users can view their own watchlists"
  on public.watchlists for select
  using (auth.uid() = user_id);

create policy "Users can insert their own watchlists"
  on public.watchlists for insert
  with check (auth.uid() = user_id);

create policy "Users can update their own watchlists"
  on public.watchlists for update
  using (auth.uid() = user_id);

create policy "Users can delete their own watchlists"
  on public.watchlists for delete
  using (auth.uid() = user_id);

-- ============================================================
-- TABLE: transactions
-- Full cash flow ledger — every balance change is recorded here.
-- ============================================================
create table if not exists public.transactions (
  id             uuid default uuid_generate_v4() primary key,
  user_id        uuid references auth.users(id) on delete cascade not null,
  portfolio_id   uuid references public.portfolios(id) on delete cascade not null,
  trade_id       uuid references public.trades(id) on delete set null,
  type           text not null check (type in ('deposit', 'withdrawal', 'buy', 'sell', 'fee')),
  amount         numeric(20, 8) not null,   -- positive = credit, negative = debit
  balance_after  numeric(20, 8) not null,   -- portfolio.virtual_balance after tx
  description    text,
  created_at     timestamptz default now() not null
);

create index if not exists transactions_user_id_idx on public.transactions(user_id);
create index if not exists transactions_portfolio_id_idx on public.transactions(portfolio_id);
create index if not exists transactions_created_at_idx on public.transactions(created_at desc);

-- RLS
alter table public.transactions enable row level security;

create policy "Users can view their own transactions"
  on public.transactions for select
  using (auth.uid() = user_id);

create policy "Users can insert their own transactions"
  on public.transactions for insert
  with check (auth.uid() = user_id);

-- ============================================================
-- TRIGGERS
-- ============================================================

-- Auto-update updated_at columns
create or replace function public.handle_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create or replace trigger profiles_updated_at
  before update on public.profiles
  for each row execute procedure public.handle_updated_at();

create or replace trigger portfolios_updated_at
  before update on public.portfolios
  for each row execute procedure public.handle_updated_at();

create or replace trigger positions_updated_at
  before update on public.positions
  for each row execute procedure public.handle_updated_at();

create or replace trigger watchlists_updated_at
  before update on public.watchlists
  for each row execute procedure public.handle_updated_at();

-- ============================================================
-- TRIGGER: Auto-create profile + portfolio on user signup
-- When a new user registers, this creates their profile row
-- and seeds them with a default $100,000 virtual portfolio.
-- ============================================================
create or replace function public.handle_new_user()
returns trigger as $$
declare
  new_portfolio_id uuid;
begin
  -- Create profile
  insert into public.profiles (id, full_name, avatar_url)
  values (
    new.id,
    new.raw_user_meta_data->>'full_name',
    new.raw_user_meta_data->>'avatar_url'
  );

  -- Create default portfolio
  insert into public.portfolios (user_id, name, virtual_balance, total_value, is_default)
  values (new.id, 'My Portfolio', 100000.00, 100000.00, true)
  returning id into new_portfolio_id;

  -- Create initial deposit transaction
  insert into public.transactions (user_id, portfolio_id, type, amount, balance_after, description)
  values (new.id, new_portfolio_id, 'deposit', 100000.00, 100000.00, 'Welcome bonus — virtual trading funds');

  -- Create default watchlist
  insert into public.watchlists (user_id, name, symbols, is_default)
  values (new.id, 'My Watchlist', '{BTC,ETH,SOL,BNB,XRP}', true);

  return new;
end;
$$ language plpgsql security definer;

-- Attach trigger to auth.users
create or replace trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

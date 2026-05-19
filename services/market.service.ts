/**
 * services/market.service.ts
 * 
 * Handles real-time API integrations for market data.
 * Designed to be modular so providers (Binance, CoinGecko) can be swapped easily.
 */

// Cache fallbacks for graceful degradation
let cachedPrices: Record<string, number> = {}
let cachedTrends: Record<string, number> = {}
let cachedOverview: MarketOverview | null = null

export interface MarketOverview {
  btcDominance: number
  totalMarketCap: number
  volume24h: number
  fearAndGreed?: number // Optional if we can't reliably source it free
}

export interface AssetData {
  symbol: string
  price: number
  change24h: number
  volume24h: number
  high24h: number
  low24h: number
}

// Ensure USDT suffix for Binance API
const formatBinanceSymbol = (symbol: string) => {
  return symbol.endsWith('USDT') ? symbol : `${symbol}USDT`
}

/**
 * Fetch live asset data from Binance Public API
 * Highly reliable, fast, and generous rate limits.
 */
export async function getLiveMarketPrices(symbols: string[]): Promise<Record<string, AssetData>> {
  try {
    // Format symbols for Binance (e.g. BTC -> BTCUSDT)
    const binanceSymbols = symbols.map(formatBinanceSymbol)
    const query = `["${binanceSymbols.join('","')}"]`
    
    const response = await fetch(`https://api.binance.com/api/v3/ticker/24hr?symbols=${query}`, {
      // Short cache to prevent rapid duplicate calls within the same second
      next: { revalidate: 5 } 
    })
    
    if (!response.ok) {
      throw new Error(`Binance API error: ${response.status}`)
    }
    
    const data = await response.json()
    const results: Record<string, AssetData> = {}
    
    data.forEach((ticker: any) => {
      // Strip USDT to return clean symbol to our app
      const cleanSymbol = ticker.symbol.replace('USDT', '')
      const price = parseFloat(ticker.lastPrice)
      
      results[cleanSymbol] = {
        symbol: cleanSymbol,
        price,
        change24h: parseFloat(ticker.priceChangePercent),
        volume24h: parseFloat(ticker.volume) * price, // approximate USD volume
        high24h: parseFloat(ticker.highPrice),
        low24h: parseFloat(ticker.lowPrice),
      }
      
      // Update cache
      cachedPrices[cleanSymbol] = price
      cachedTrends[cleanSymbol] = parseFloat(ticker.priceChangePercent)
    })
    
    return results
  } catch (error) {
    console.error("Failed to fetch live prices from Binance:", error)
    
    // Graceful degradation: return cached data if available
    const fallbackResults: Record<string, AssetData> = {}
    symbols.forEach(sym => {
      if (cachedPrices[sym]) {
        fallbackResults[sym] = {
          symbol: sym,
          price: cachedPrices[sym],
          change24h: cachedTrends[sym] || 0,
          volume24h: 0,
          high24h: cachedPrices[sym],
          low24h: cachedPrices[sym],
        }
      }
    })
    
    return fallbackResults
  }
}

/**
 * Fetch global market overview from CoinGecko Public API
 * Rate limits are strict, so poll infrequently (e.g. 60s+).
 */
export async function getGlobalMarketOverview(): Promise<MarketOverview | null> {
  try {
    const response = await fetch('https://api.coingecko.com/api/v3/global', {
      // Long cache to respect CoinGecko limits
      next: { revalidate: 60 } 
    })
    
    if (!response.ok) {
      if (response.status === 429) {
        console.warn("CoinGecko rate limit hit, using cached overview.")
        return cachedOverview
      }
      throw new Error(`CoinGecko API error: ${response.status}`)
    }
    
    const { data } = await response.json()
    
    const overview: MarketOverview = {
      btcDominance: data.market_cap_percentage.btc,
      totalMarketCap: data.total_market_cap.usd,
      volume24h: data.total_volume.usd,
      // Note: Fear & Greed API is separate, omitting for now to save requests
    }
    
    cachedOverview = overview
    return overview
  } catch (error) {
    console.error("Failed to fetch global market overview from CoinGecko:", error)
    return cachedOverview
  }
}

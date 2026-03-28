/**
 * Market Data Adapter — STUB
 *
 * STATUS: Placeholder. Requires real market data provider integration.
 *
 * For production, integrate one of:
 * - CoinGecko / CoinMarketCap (crypto prices)
 * - Polygon.io (stocks + crypto)
 * - Alpha Vantage (stocks)
 * - Tiingo (stocks)
 *
 * This adapter fetches official closing prices used for contest resolution.
 * The accuracy of resolution depends entirely on this integration.
 */

export interface PriceSnapshot {
  symbol: string;
  priceCents: number;         // price in cents (USD)
  timestamp: Date;
  source: string;             // e.g. "coinbase_api_v3"
  rawPayload: Record<string, unknown>;
}

export interface MarketDataAdapter {
  getCurrentPrice(symbol: string): Promise<PriceSnapshot>;
  getClosingPrice(symbol: string, date: Date, timeOfDay: string): Promise<PriceSnapshot>;
}

/** STUB implementation — returns fake prices for demo */
export const marketDataAdapter: MarketDataAdapter = {
  async getCurrentPrice(symbol) {
    console.warn("[MARKET DATA STUB] getCurrentPrice:", symbol);
    const stubPrices: Record<string, number> = {
      BTC_USD: 6742050,   // $67,420.50
      ETH_USD: 352140,    // $3,521.40
      AAPL: 18924,        // $189.24
      SOL_USD: 14280,     // $142.80
      SPY: 52450,         // $524.50
    };
    return {
      symbol,
      priceCents: stubPrices[symbol] ?? 10000,
      timestamp: new Date(),
      source: "stub",
      rawPayload: { stub: true },
    };
  },

  async getClosingPrice(symbol, date, timeOfDay) {
    console.warn("[MARKET DATA STUB] getClosingPrice:", symbol, date, timeOfDay);
    return this.getCurrentPrice(symbol);
  },
};

/** STUB: Get price change percent for display */
export function getStubPriceChange(symbol: string): number {
  const changes: Record<string, number> = {
    BTC_USD: 1.4,
    ETH_USD: -0.8,
    AAPL: 0.3,
    SOL_USD: 2.1,
    SPY: 0.5,
  };
  return changes[symbol] ?? 0;
}

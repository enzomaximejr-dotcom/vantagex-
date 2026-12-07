// Contract every market-data provider adapter implements (filled in during Phase 2).
export type Timeframe = "1m" | "3m" | "5m" | "15m" | "30m" | "1h" | "2h" | "4h" | "1d" | "1w" | "1M";

export interface Candle { time: number; open: number; high: number; low: number; close: number; volume?: number }

export interface Quote {
  symbol: string;
  price: number;
  /** Provider timestamp, ms since epoch. */
  asOf: number;
  source: string;
  /** "live" only when the provider guarantees real-time data; otherwise "delayed". */
  freshness: "live" | "delayed";
}

export interface MarketDataProvider {
  id: string;
  name: string;
  /** Asset classes and timeframes this provider can honestly serve. */
  supports: { categories: string[]; timeframes: Timeframe[] };
  isConfigured(): boolean;
  getQuote(symbol: string): Promise<Quote>;
  getCandles(symbol: string, tf: Timeframe, from: number, to: number): Promise<Candle[]>;
}

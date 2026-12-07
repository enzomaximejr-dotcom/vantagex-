export type CategoryId = "forex" | "crypto" | "stocks" | "indices" | "commodities";

export interface Instrument {
  label: string;
  /** TradingView symbol used only by the embedded chart widget. */
  tv: string;
}

export interface Category {
  id: CategoryId;
  name: string;
  blurb: string;
  instruments: Instrument[];
}

// Symbol mapping lives in one place so chart links and later data providers stay consistent.
export const CATEGORIES: Category[] = [
  {
    id: "forex", name: "Forex", blurb: "Majors, minors, exotics and currency strength.",
    instruments: [
      { label: "EUR/USD", tv: "FX:EURUSD" }, { label: "GBP/USD", tv: "FX:GBPUSD" },
      { label: "USD/JPY", tv: "FX:USDJPY" }, { label: "USD/CHF", tv: "FX:USDCHF" },
      { label: "AUD/USD", tv: "FX:AUDUSD" }, { label: "USD/CAD", tv: "FX:USDCAD" },
      { label: "NZD/USD", tv: "FX:NZDUSD" },
    ],
  },
  {
    id: "crypto", name: "Crypto", blurb: "Bitcoin, Ethereum and major altcoins.",
    instruments: [
      { label: "BTC/USD", tv: "COINBASE:BTCUSD" }, { label: "ETH/USD", tv: "COINBASE:ETHUSD" },
      { label: "SOL/USD", tv: "COINBASE:SOLUSD" }, { label: "XRP/USD", tv: "BITSTAMP:XRPUSD" },
    ],
  },
  {
    id: "stocks", name: "Stocks", blurb: "US, European and Asian equities by sector.",
    instruments: [
      { label: "AAPL", tv: "NASDAQ:AAPL" }, { label: "MSFT", tv: "NASDAQ:MSFT" },
      { label: "NVDA", tv: "NASDAQ:NVDA" }, { label: "JPM", tv: "NYSE:JPM" }, { label: "XOM", tv: "NYSE:XOM" },
    ],
  },
  {
    id: "indices", name: "Indices", blurb: "S&P 500, NASDAQ 100, Dow, DAX, FTSE, Nikkei.",
    instruments: [
      { label: "S&P 500", tv: "SP:SPX" }, { label: "NASDAQ 100", tv: "NASDAQ:NDX" },
      { label: "Dow Jones", tv: "DJ:DJI" }, { label: "DAX 40", tv: "XETR:DAX" },
      { label: "FTSE 100", tv: "FTSE:UKX" }, { label: "Nikkei 225", tv: "TVC:NI225" },
    ],
  },
  {
    id: "commodities", name: "Commodities", blurb: "Metals, energy and other commodities.",
    instruments: [
      { label: "Gold", tv: "TVC:GOLD" }, { label: "Silver", tv: "TVC:SILVER" },
      { label: "Crude oil (WTI)", tv: "TVC:USOIL" }, { label: "Natural gas", tv: "NYMEX:NG1!" },
    ],
  },
];

export interface Section { slug: string; name: string; phase: number; summary: string }

// Pages that exist as routes now but are built in later phases.
export const FUTURE_SECTIONS: Section[] = [
  { slug: "scanner", name: "Trend Scanner", phase: 3, summary: "Ranks the clearest trends once historical candles and a defined trend-strength method are in place." },
  { slug: "opportunities", name: "Market Opportunities", phase: 3, summary: "Groups assets by the five signal levels, with supporting and conflicting evidence." },
  { slug: "analyst", name: "AI Analyst", phase: 4, summary: "Answers market questions using retrieved data, and labels what is verified, calculated or interpreted." },
  { slug: "calendar", name: "Economic Calendar", phase: 4, summary: "Needs a licensed calendar provider. Times default to Africa/Kigali." },
  { slug: "strategies", name: "Strategy Library", phase: 4, summary: "Setup detection and chart overlays for price action, SMC, trend, momentum and breakout strategies." },
  { slug: "backtesting", name: "Backtesting", phase: 6, summary: "Historical simulations with costs. Results are never a forecast." },
  { slug: "risk", name: "Risk Calculator", phase: 6, summary: "Position sizing that accounts for contract size and account currency." },
  { slug: "journal", name: "Trading Journal", phase: 5, summary: "Record trades, reasons, outcomes and screenshots." },
  { slug: "watchlists", name: "Watchlists", phase: 5, summary: "Saved assets and layouts per account." },
  { slug: "settings", name: "Settings", phase: 5, summary: "Timezone, mode, theme and alert preferences." },
];

export const tvUrl = (tv: string) => `https://www.tradingview.com/chart/?symbol=${encodeURIComponent(tv)}`;

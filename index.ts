import type { MarketDataProvider } from "./types";

// Phase 2 registers real adapters here. Until then nothing is configured, and the UI says so.
export const providers: MarketDataProvider[] = [];

export const providerStatus = () => [
  { id: "twelvedata", env: "TWELVEDATA_API_KEY" },
  { id: "finnhub", env: "FINNHUB_API_KEY" },
  { id: "polygon", env: "POLYGON_API_KEY" },
  { id: "coingecko", env: "COINGECKO_API_KEY" },
  { id: "fmp", env: "FMP_API_KEY" },
].map((p) => ({ id: p.id, keyPresent: Boolean(process.env[p.env]), adapterImplemented: providers.some((x) => x.id === p.id) }));

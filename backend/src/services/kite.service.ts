import { KiteConnect } from "kiteconnect";
import type { PortfolioHolding } from "kiteconnect";
import type { Holding, HoldingsResponse } from "../types/index.js";

const kite = new KiteConnect({
  api_key: process.env.KITE_API_KEY ?? "",
});
kite.setAccessToken(process.env.KITE_ACCESS_TOKEN ?? "");

// 60-second in-process cache
let cachedHoldings: HoldingsResponse | null = null;
let cacheExpiresAt = 0;
const CACHE_TTL_MS = 60_000;

export async function fetchHoldings(): Promise<HoldingsResponse> {
  if (cachedHoldings && Date.now() < cacheExpiresAt) {
    return cachedHoldings;
  }

  const raw: PortfolioHolding[] = await kite.getHoldings();

  const holdings: Holding[] = raw.map((h: PortfolioHolding) => ({
    symbol: h.tradingsymbol,
    exchange: h.exchange,
    isin: h.isin,
    quantity: h.quantity,
    averagePrice: h.average_price,
    lastPrice: h.last_price,
    closePrice: h.close_price,
    pnl: h.pnl,
    dayChange: h.day_change,
    dayChangePercent: h.day_change_percentage,
  }));

  const totalInvested = holdings.reduce((acc, h) => acc + h.averagePrice * h.quantity, 0);
  const totalCurrent = holdings.reduce((acc, h) => acc + h.lastPrice * h.quantity, 0);

  cachedHoldings = {
    holdings,
    totalPnl: totalCurrent - totalInvested,
    totalInvested,
    totalCurrent,
    fetchedAt: new Date().toISOString(),
  };
  cacheExpiresAt = Date.now() + CACHE_TTL_MS;

  return cachedHoldings;
}

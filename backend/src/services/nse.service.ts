import { searchBySymbol } from "nse-mcp/dist/tools/searchBySymbol.js";
import { getStockQuote } from "nse-mcp/dist/tools/quote.js";
import { getCorporateActions } from "nse-mcp/dist/tools/corporateActions.js";
import type { BulkDeal as NseBulkDeal, BlockDeal as NseBlockDeal, InsiderTrade as NseInsiderTrade, CorporateAction as NseCorporateAction } from "nse-mcp/dist/types.js";
import type {
  SymbolUpdate,
  Announcement,
  BulkDeal,
  BlockDeal,
  InsiderTrade,
  CorporateAction,
  StockQuote,
} from "../types/index.js";

function yesterdayISO(): string {
  return new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString().slice(0, 10);
}

function todayISO(): string {
  return new Date().toISOString().slice(0, 10);
}

export async function fetchSymbolUpdate(symbol: string): Promise<SymbolUpdate> {
  const [summaryResult, quoteResult, corpResult] = await Promise.allSettled([
    searchBySymbol({ symbol, daysBack: 1 }),
    getStockQuote({ symbol }),
    getCorporateActions({ symbol, fromDate: yesterdayISO(), toDate: todayISO() }),
  ]);

  let quote: StockQuote | null = null;
  if (quoteResult.status === "fulfilled") {
    const q = quoteResult.value;
    const changePercent =
      q.previousClose > 0 ? ((q.price - q.previousClose) / q.previousClose) * 100 : 0;
    quote = {
      price: q.price,
      previousClose: q.previousClose,
      changePercent,
      volume: q.volume,
      fiftyTwoWeekHigh: q.fiftyTwoWeekHigh,
      fiftyTwoWeekLow: q.fiftyTwoWeekLow,
    };
  }

  const summary = summaryResult.status === "fulfilled" ? summaryResult.value : null;

  const announcements: Announcement[] = (summary?.announcements ?? []).map((a) => ({
    symbol: a.symbol,
    company: a.company,
    description: a.description,
    broadcastDateTime: a.broadcastDateTime,
    pdfLink: a.pdfLink,
  }));

  const bulkDeals: BulkDeal[] = (summary?.bulkDeals ?? []).map((d: NseBulkDeal) => ({
    date: d.date,
    symbol: d.symbol,
    name: d.name,
    clientName: d.clientName,
    dealType: d.dealType,
    quantity: d.quantity,
    price: d.price,
  }));

  const blockDeals: BlockDeal[] = (summary?.blockDeals ?? []).map((d: NseBlockDeal) => ({
    date: d.date,
    symbol: d.symbol,
    name: d.name,
    clientName: d.clientName,
    dealType: d.dealType,
    quantity: d.quantity,
    price: d.price,
  }));

  const insiderTrades: InsiderTrade[] = (summary?.insiderTrades ?? []).map(
    (t: NseInsiderTrade) => ({
      symbol: t.symbol,
      company: t.company,
      acquirerName: t.acquirerName,
      personCategory: t.personCategory,
      sharesAcquired: t.sharesAcquired,
      modeOfAcquisition: t.modeOfAcquisition,
      percentBefore: t.percentBefore,
      percentAfter: t.percentAfter,
      intimationDate: t.intimationDate,
    })
  );

  const corporateActions: CorporateAction[] =
    corpResult.status === "fulfilled"
      ? corpResult.value.map((c: NseCorporateAction) => ({
          symbol: c.symbol,
          company: c.company,
          purpose: c.purpose,
          exDate: c.exDate,
          recordDate: c.recordDate,
          paymentDate: c.paymentDate,
        }))
      : [];

  return {
    symbol,
    quote,
    announcements,
    bulkDeals,
    blockDeals,
    insiderTrades,
    corporateActions,
  };
}

// Process symbols in chunks of 5 to avoid NSE rate limits
const CHUNK_SIZE = 5;

export async function fetchAllUpdates(symbols: string[]): Promise<SymbolUpdate[]> {
  const results: SymbolUpdate[] = [];
  for (let i = 0; i < symbols.length; i += CHUNK_SIZE) {
    const chunk = symbols.slice(i, i + CHUNK_SIZE);
    const batch = await Promise.all(chunk.map(fetchSymbolUpdate));
    results.push(...batch);
  }
  return results;
}

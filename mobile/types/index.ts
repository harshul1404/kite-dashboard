export interface Holding {
  symbol: string;
  exchange: string;
  isin: string;
  quantity: number;
  averagePrice: number;
  lastPrice: number;
  closePrice: number;
  pnl: number;
  dayChange: number;
  dayChangePercent: number;
}

export interface Announcement {
  symbol: string;
  company: string;
  description: string;
  broadcastDateTime: string;
  pdfLink?: string;
}

export interface BulkDeal {
  date: string;
  symbol: string;
  name: string;
  clientName: string;
  dealType: "BUY" | "SELL";
  quantity: number;
  price: number;
}

export interface BlockDeal {
  date: string;
  symbol: string;
  name: string;
  clientName: string;
  dealType: "BUY" | "SELL";
  quantity: number;
  price: number;
}

export interface InsiderTrade {
  symbol: string;
  company: string;
  acquirerName: string;
  personCategory: string;
  sharesAcquired: number;
  modeOfAcquisition: string;
  percentBefore: number;
  percentAfter: number;
  intimationDate: string;
}

export interface CorporateAction {
  symbol: string;
  company: string;
  purpose: string;
  exDate: string;
  recordDate: string;
  paymentDate: string;
}

export interface StockQuote {
  price: number;
  previousClose: number;
  changePercent: number;
  volume: number;
  fiftyTwoWeekHigh: number;
  fiftyTwoWeekLow: number;
}

export interface SymbolUpdate {
  symbol: string;
  quote: StockQuote | null;
  announcements: Announcement[];
  bulkDeals: BulkDeal[];
  blockDeals: BlockDeal[];
  insiderTrades: InsiderTrade[];
  corporateActions: CorporateAction[];
}

export interface HoldingsResponse {
  holdings: Holding[];
  totalPnl: number;
  totalInvested: number;
  totalCurrent: number;
  fetchedAt: string;
}

export interface UpdatesResponse {
  updates: SymbolUpdate[];
  fetchedAt: string;
}

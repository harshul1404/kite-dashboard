import axios from "axios";
import { BASE_URL } from "../constants/config";
import type { HoldingsResponse, UpdatesResponse, SymbolUpdate } from "../types";

const client = axios.create({ baseURL: BASE_URL, timeout: 20000 });

export const api = {
  getHoldings: (): Promise<HoldingsResponse> =>
    client.get<HoldingsResponse>("/holdings").then((r) => r.data),

  getUpdates: (): Promise<UpdatesResponse> =>
    client.get<UpdatesResponse>("/updates").then((r) => r.data),

  getSymbol: (symbol: string): Promise<SymbolUpdate> =>
    client.get<SymbolUpdate>(`/holdings/${symbol}`).then((r) => r.data),
};

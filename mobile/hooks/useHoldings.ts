import { useState, useEffect, useCallback } from "react";
import { api } from "../services/api";
import type { HoldingsResponse } from "../types";

const POLL_INTERVAL_MS = 60_000;

export function useHoldings() {
  const [data, setData] = useState<HoldingsResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    try {
      setError(null);
      const result = await api.getHoldings();
      setData(result);
    } catch (e: unknown) {
      const msg = e instanceof Error ? e.message : "Failed to fetch holdings";
      setError(msg);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refresh();
    const interval = setInterval(refresh, POLL_INTERVAL_MS);
    return () => clearInterval(interval);
  }, [refresh]);

  return { data, loading, error, refresh };
}

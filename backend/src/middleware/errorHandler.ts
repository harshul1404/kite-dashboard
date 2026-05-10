import type { Request, Response, NextFunction } from "express";

export function errorHandler(err: Error, req: Request, res: Response, _next: NextFunction): void {
  console.error(`[${new Date().toISOString()}] ${req.method} ${req.path} —`, err.message);

  if (err.message?.includes("Invalid token") || err.message?.includes("TokenException")) {
    res.status(401).json({
      error: "Kite access token expired. Update KITE_ACCESS_TOKEN in backend/.env and restart.",
    });
    return;
  }

  res.status(500).json({ error: err.message ?? "Internal server error" });
}

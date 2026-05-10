import { Router } from "express";
import { fetchHoldings } from "../services/kite.service.js";
import { fetchAllUpdates } from "../services/nse.service.js";

const router = Router();

router.get("/", async (_req, res, next) => {
  try {
    const { holdings } = await fetchHoldings();
    const symbols = holdings.map((h) => h.symbol);
    const updates = await fetchAllUpdates(symbols);
    res.json({ updates, fetchedAt: new Date().toISOString() });
  } catch (err) {
    next(err);
  }
});

export default router;

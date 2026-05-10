import { Router } from "express";
import { fetchSymbolUpdate } from "../services/nse.service.js";

const router = Router();

router.get("/:symbol", async (req, res, next) => {
  try {
    const symbol = req.params.symbol.toUpperCase();
    const update = await fetchSymbolUpdate(symbol);
    res.json(update);
  } catch (err) {
    next(err);
  }
});

export default router;

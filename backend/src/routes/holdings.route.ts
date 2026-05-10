import { Router } from "express";
import { fetchHoldings } from "../services/kite.service.js";

const router = Router();

router.get("/", async (_req, res, next) => {
  try {
    const data = await fetchHoldings();
    res.json(data);
  } catch (err) {
    next(err);
  }
});

export default router;

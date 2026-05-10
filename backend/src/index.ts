import "dotenv/config";
import express from "express";
import cors from "cors";
import holdingsRouter from "./routes/holdings.route.js";
import updatesRouter from "./routes/updates.route.js";
import symbolRouter from "./routes/symbol.route.js";
import { errorHandler } from "./middleware/errorHandler.js";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/health", (_req, res) => {
  res.json({ ok: true, timestamp: new Date().toISOString() });
});

app.use("/api/holdings", holdingsRouter);
app.use("/api/updates", updatesRouter);
app.use("/api/holdings", symbolRouter);

app.use(errorHandler);

const PORT = process.env.PORT ?? 3001;
app.listen(PORT, () => {
  console.log(`Backend running at http://localhost:${PORT}`);
});

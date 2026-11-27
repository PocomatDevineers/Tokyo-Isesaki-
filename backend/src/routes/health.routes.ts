import { Router } from "express";

export const healthRouter = Router();

/** GET /api/health — used to confirm the API is up (and later by hosting/monitoring). */
healthRouter.get("/", (_req, res) => {
  res.json({ status: "ok", uptime: Math.round(process.uptime()) });
});

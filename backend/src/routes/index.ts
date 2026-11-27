import { Router } from "express";
import { healthRouter } from "./health.routes.js";

/**
 * Main API router, mounted at /api in app.ts.
 * Each new resource gets its own file and one line here, e.g.
 *   apiRouter.use("/products", productRouter);
 */
export const apiRouter = Router();

apiRouter.use("/health", healthRouter);

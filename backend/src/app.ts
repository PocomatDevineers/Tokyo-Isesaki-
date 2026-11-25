import express from "express";
import cors from "cors";
import helmet from "helmet";
import { config } from "./config/env.js";
import { apiRouter } from "./routes/index.js";
import { notFound } from "./middleware/not-found.js";
import { errorHandler } from "./middleware/error-handler.js";

/**
 * Builds the Express app without starting it.
 * Keeping this separate from server.ts lets tests use the app directly.
 */
export function createApp() {
  const app = express();

  // Order matters: Express runs middleware top to bottom.
  app.use(helmet()); // security headers
  app.use(cors({ origin: config.corsOrigin })); // only our frontend may call the API
  app.use(express.json({ limit: "100kb" })); // parse JSON bodies, reject huge ones

  app.use("/api", apiRouter); // all routes

  app.use(notFound); // nothing matched → 404
  app.use(errorHandler); // must be last

  return app;
}

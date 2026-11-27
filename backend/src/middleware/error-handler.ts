import type { ErrorRequestHandler } from "express";
import { AppError } from "../utils/app-error.js";
import { config } from "../config/env.js";

/**
 * Express errors with a 4xx status that are safe to show the client,
 * e.g. malformed JSON (400) or a body that is too large (413).
 */
function isClientHttpError(err: unknown): err is { status: number; message: string } {
  if (typeof err !== "object" || err === null) return false;
  const e = err as { status?: unknown; expose?: unknown };
  return typeof e.status === "number" && e.status >= 400 && e.status < 500 && e.expose === true;
}

/**
 * Central error handler: the single place that turns errors into responses.
 * Every error response has the same shape: { message: string }.
 * Express recognises this as an error handler because it has 4 parameters.
 */
export const errorHandler: ErrorRequestHandler = (err, _req, res, next) => {
  // If a response was already partly sent, let Express close the connection.
  if (res.headersSent) {
    next(err);
    return;
  }

  if (err instanceof AppError) {
    res.status(err.statusCode).json({ message: err.message });
    return;
  }

  if (isClientHttpError(err)) {
    res.status(err.status).json({ message: err.message });
    return;
  }

  // Unexpected error: log full details on the server, hide them from clients in production.
  console.error(err);
  res.status(500).json({
    message: "Internal server error",
    ...(config.isProduction ? {} : { detail: err instanceof Error ? err.message : String(err) }),
  });
};

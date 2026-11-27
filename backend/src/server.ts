import { createApp } from "./app.js";
import { config } from "./config/env.js";

const app = createApp();

const server = app.listen(config.port, (error?: Error) => {
  if (error) {
    console.error(`Failed to start server on port ${config.port}:`, error.message);
    process.exit(1);
  }
  console.log(`API listening on http://localhost:${config.port} (${config.nodeEnv})`);
});

/**
 * Graceful shutdown: stop accepting new requests, let in-flight ones finish,
 * then exit. Hosting platforms send SIGTERM when redeploying; Ctrl+C sends SIGINT.
 */
function shutdown(signal: string): void {
  console.log(`${signal} received, shutting down...`);
  server.close(() => process.exit(0));
  setTimeout(() => process.exit(1), 10_000).unref(); // force exit if stuck
}

process.on("SIGINT", () => shutdown("SIGINT"));
process.on("SIGTERM", () => shutdown("SIGTERM"));

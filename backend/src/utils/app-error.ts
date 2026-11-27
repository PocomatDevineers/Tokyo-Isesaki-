/**
 * An error that knows which HTTP status it should produce.
 * Throw it from controllers/services: `throw new AppError(404, "Product not found")`.
 * The error handler turns it into a JSON response.
 */
export class AppError extends Error {
  constructor(
    public readonly statusCode: number,
    message: string,
  ) {
    super(message);
    this.name = "AppError";
  }
}

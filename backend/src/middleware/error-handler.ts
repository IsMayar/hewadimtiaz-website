import type { ErrorRequestHandler } from "express";

export const errorHandler: ErrorRequestHandler = (error: unknown, _req, res, next) => {
  if (res.headersSent) {
    next(error);
    return;
  }

  const status =
    typeof error === "object" && error !== null && "status" in error
      ? error.status
      : undefined;

  if (status === 400 || status === 413) {
    res.status(status).json({ error: status === 400 ? "Invalid request" : "Request too large" });
    return;
  }

  res.status(500).json({ error: "Internal server error" });
};

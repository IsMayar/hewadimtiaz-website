import express from "express";
import cors from "cors";
import helmet from "helmet";
import { env } from "./config/env.js";
import { createApiRouter } from "./routes/index.js";
import { notFound } from "./middleware/not-found.js";
import { errorHandler } from "./middleware/error-handler.js";
import type { InquirySender } from "./modules/contact/contact.service.js";

export function createApp(send?: InquirySender) {
  const app = express();
  app.disable("x-powered-by");
  if (env.TRUST_PROXY_HOPS) app.set("trust proxy", env.TRUST_PROXY_HOPS);
  app.use(helmet());
  app.use(cors({ origin: env.FRONTEND_URL }));
  app.use(express.json({ limit: "100kb" }));
  app.use("/api", createApiRouter(send));
  app.use(notFound);
  app.use(errorHandler);
  return app;
}

export default createApp();

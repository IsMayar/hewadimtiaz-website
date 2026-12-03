import { Router } from "express";
import { healthRouter } from "../modules/health/health.routes.js";
import { createContactRouter } from "../modules/contact/contact.routes.js";
import type { InquirySender } from "../modules/contact/contact.service.js";

export function createApiRouter(send?: InquirySender) {
  const router = Router();
  router.use("/health", healthRouter);
  router.use("/contact", createContactRouter(send));
  return router;
}

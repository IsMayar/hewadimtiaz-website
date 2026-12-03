import { Router } from "express";
import rateLimit from "express-rate-limit";
import { contactController } from "./contact.controller.js";
import { deliverContact, type InquirySender } from "./contact.service.js";

export function createContactRouter(send: InquirySender = deliverContact) {
  const router = Router();
  router.post(
    "/",
    rateLimit({
      windowMs: 15 * 60 * 1000,
      limit: 5,
      standardHeaders: "draft-8",
      legacyHeaders: false,
      message: { error: "Too many inquiries. Please try again later." },
    }),
    contactController(send),
  );
  return router;
}

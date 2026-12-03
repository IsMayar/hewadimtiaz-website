import type { RequestHandler } from "express";
import { contactSchema } from "./contact.schema.js";
import type { InquirySender } from "./contact.service.js";

export function contactController(send: InquirySender): RequestHandler {
  return async (req, res) => {
    if (!req.is("application/json")) {
      res.status(415).json({ error: "JSON request required" });
      return;
    }
    const parsed = contactSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: "Please check your inquiry fields" });
      return;
    }
    if (parsed.data.website) {
      res.status(400).json({ error: "Unable to submit inquiry" });
      return;
    }
    try {
      await send(parsed.data);
      res.status(200).json({ success: true });
    } catch {
      // Do not log inquiry contents, SMTP credentials or raw provider errors.
      console.error("Contact email delivery failed");
      res.status(503).json({ error: "Email service is temporarily unavailable. Please contact us directly." });
    }
  };
}

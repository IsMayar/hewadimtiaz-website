import nodemailer from "nodemailer";
import { env } from "../config/env.js";
import type { ContactInput } from "../modules/contact/contact.schema.js";

export class MailUnavailableError extends Error {}

export async function sendInquiry(input: ContactInput): Promise<void> {
  if (!env.SMTP_HOST || !env.SMTP_USER || !env.SMTP_PASS) {
    throw new MailUnavailableError("SMTP is not configured");
  }

  const transport = nodemailer.createTransport({
    host: env.SMTP_HOST,
    port: env.SMTP_PORT,
    secure: env.SMTP_SECURE,
    requireTLS: !env.SMTP_SECURE,
    auth: { user: env.SMTP_USER, pass: env.SMTP_PASS },
    connectionTimeout: 8000,
    greetingTimeout: 8000,
    socketTimeout: 15000,
  });

  try {
    const result = await transport.sendMail({
      from: { name: "Hewad Imtiaz Website", address: env.SMTP_USER },
      to: env.CONTACT_EMAIL,
      replyTo: input.email,
      subject: "New website project inquiry",
      text: [
        "New inquiry from the Hewad Imtiaz website",
        "",
        "Name: " + input.name,
        "Email: " + input.email,
        "Service: " + (input.service || "General inquiry"),
        "",
        "Project details:",
        input.message,
      ].join("\n"),
      disableFileAccess: true,
      disableUrlAccess: true,
    });
    if (!result.accepted.length) throw new Error("SMTP did not accept the message");
  } finally {
    transport.close();
  }
}

import { z } from "zod";

const schema = z.object({
  NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
  PORT: z.coerce.number().int().min(1).max(65535).default(5000),
  FRONTEND_URL: z.url({ protocol: /^https?$/ }).default("http://localhost:5173"),
  SMTP_HOST: z.string().trim().default(""),
  SMTP_PORT: z.coerce.number().int().min(1).max(65535).default(465),
  SMTP_SECURE: z.enum(["true", "false"]).default("true").transform(value => value === "true"),
  SMTP_USER: z.string().trim().default(""),
  SMTP_PASS: z.string().default(""),
  CONTACT_EMAIL: z.email().default("info@hewadimtiaz.com"),
  TRUST_PROXY_HOPS: z.coerce.number().int().min(0).max(5).default(0),
});

export const env = schema.parse(process.env);

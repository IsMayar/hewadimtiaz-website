import { z } from "zod";

const schema = z.object({
  NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
  PORT: z.coerce.number().int().min(1).max(65535).default(5000),
  FRONTEND_URL: z.url({ protocol: /^https?$/ }).default("http://localhost:5173"),
});

export const env = schema.parse(process.env);

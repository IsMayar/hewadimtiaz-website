import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Enter your full name").max(100),
  email: z.string().trim().max(200).email("Enter a valid email address"),
  service: z.enum(["", "Road Construction", "Infrastructure Development", "Building Construction", "Civil Engineering Projects", "Government & NGO Contracting", "Heavy Equipment Operations"]),
  message: z.string().trim().min(10, "Enter at least 10 characters").max(1500),
  website: z.string().max(200),
}).strict();

export type ContactInput = z.infer<typeof contactSchema>;

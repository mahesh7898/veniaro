import { z } from "zod";

/** Shared contact schema — used by both the client form and the API route. */
export const contactSchema = z.object({
  name: z.string().min(2, "Please enter your name."),
  email: z.string().email("Please enter a valid email."),
  phone: z.string().optional().or(z.literal("")),
  message: z.string().min(10, "Tell us a little more (10+ characters)."),
  // Honeypot — must stay empty. Bots fill it; humans never see it.
  company: z.string().max(0).optional(),
  // Cloudflare Turnstile token. Empty when widget disabled (dev) or skipped.
  "cf-turnstile-response": z.string().optional(),
});

export type ContactInput = z.infer<typeof contactSchema>;
import { z } from "zod";

/** What the enquiry is about. Drives routing/triage, not validation. */
export const PROJECT_INTERESTS = [
  "Website",
  "Application",
  "AI Automation",
  "Not sure yet",
] as const;

/**
 * Shared contact schema — used by both the client form and the API route.
 *
 * Every string is bounded. Route handlers have no body-size limit of their own,
 * so without a `max` a single request could push megabytes of `message` through
 * the email provider, and `name` is interpolated into the mail subject where an
 * unbounded value is both a delivery problem and a header-injection surface.
 */
export const contactSchema = z.object({
  name: z.string().min(2, "Please enter your name.").max(100, "That name is too long."),
  email: z.string().email("Please enter a valid email.").max(254),
  phone: z.string().max(32, "That number is too long.").optional().or(z.literal("")),
  /** Optional so the legacy contact form, which has no such field, still validates. */
  interest: z.enum(PROJECT_INTERESTS).optional(),
  message: z
    .string()
    .min(10, "Tell us a little more (10+ characters).")
    .max(5000, "Please keep it under 5000 characters."),
  // Honeypot — must stay empty. Bots fill it; humans never see it.
  company: z.string().max(0).optional(),
  // Cloudflare Turnstile token. Empty when widget disabled (dev) or skipped.
  "cf-turnstile-response": z.string().optional(),
});

export type ContactInput = z.infer<typeof contactSchema>;
export type ProjectInterest = (typeof PROJECT_INTERESTS)[number];
import { z } from "zod";
import { SERVICES, type ServiceId } from "@/constants/services";

export const serviceSchema = z.enum(SERVICES.map(({ id }) => id) as [ServiceId, ...ServiceId[]]);

function singleLine(max: number) {
  return z.string().trim().max(max).regex(/^[^\r\n]*$/, "Please use a single line.");
}

function isContact(value: string) {
  if (z.string().email().safeParse(value).success) return true;
  return /^\+?[\d ()-]{7,30}$/.test(value) && /^\d{7,15}$/.test(value.replace(/\D/g, ""));
}

export const leadSchema = z.object({
  service: z.union([serviceSchema, z.literal("general")]),
  requirements: z.string().trim().min(1, "Tell us about your project.").max(1200),
  budget: singleLine(100).optional(),
  timeline: singleLine(100).optional(),
  name: singleLine(80).min(1, "Enter your name."),
  company: singleLine(120).optional(),
  contact: singleLine(254).refine(isContact, "Enter an email or WhatsApp number with 7 to 15 digits."),
}).strict();

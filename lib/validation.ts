import { z } from "zod";
import { SERVICES } from "@/constants/services";

/** Shared contact schema. Optional service keeps older clients compatible. */
export const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name.").max(100).regex(/^[^\r\n]+$/, "Please enter your name on one line."),
  email: z.string().trim().max(254).email("Please enter a valid email."),
  phone: z.string().trim().max(40).optional(),
  service: z.string().refine(
    (value) => !value || SERVICES.some(({ id }) => id === value),
    "Choose a service from the list.",
  ).optional(),
  message: z.string().trim().min(10, "Tell us a little more (10+ characters).").max(5000),
  company: z.string().optional(),
  "cf-turnstile-response": z.string().optional(),
});

export type ContactInput = z.infer<typeof contactSchema>;

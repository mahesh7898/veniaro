import { SITE } from "@/constants/site";
import type { z } from "zod";
import type { ServiceId } from "@/constants/services";
import type { leadSchema } from "./lead";

export type Lead = z.infer<typeof leadSchema>;
export type ChatMode = "configured" | "mock" | "unavailable";
export const CHAT_ACTIONS = ["quote", "team", "whatsapp", "email", "contact", "services"] as const;
export type ChatAction = (typeof CHAT_ACTIONS)[number];

export const ASSISTANT_EMAIL = SITE.email;
export const MESSAGE_LIMIT = 1200;
export const CONTEXT_LIMIT = 6;

export interface ChatReply {
  message: string;
  suggestedReplies?: string[];
  recommendedServices?: ServiceId[];
  robotState?: "speaking" | "happy";
  leadStatus?: "none" | "interested" | "qualifying";
  actions?: ChatAction[];
}

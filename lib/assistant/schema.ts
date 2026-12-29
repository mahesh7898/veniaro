import { z } from "zod";
import { leadSchema, serviceSchema } from "./lead";
import { CHAT_ACTIONS, CONTEXT_LIMIT, MESSAGE_LIMIT, type ChatReply } from "./types";

const common = {
  sessionId: z.string().uuid(),
  page: z.string().max(150).regex(/^\/(?!\/)[\w/-]*(?:#[\w-]+)?$/),
  language: z.string().max(35).regex(/^[a-z]{2,8}(?:-[a-z0-9]{1,8})*$/i).default("en"),
};

// Chat history is untrusted context. Keep it out of the lead path and prevent
// chat requests from setting consent, tools, system prompts or callback URLs.
const chatText = z.string().trim().min(1).max(MESSAGE_LIMIT);
export const requestSchema = z.discriminatedUnion("kind", [
  z.object({
    ...common,
    kind: z.literal("chat"),
    message: chatText,
    context: z.array(z.object({
      role: z.enum(["user", "assistant"]),
      content: chatText,
    }).strict()).max(CONTEXT_LIMIT).default([]),
  }).strict(),
  z.object({
    ...common,
    kind: z.literal("lead"),
    consent: z.literal(true),
    requestId: z.string().uuid(),
    lead: leadSchema,
  }).strict(),
]);

// Only the separate lead branch may acknowledge delivery. Reject common
// confirmation phrases as an additional check on untrusted model output.
const plainText = z.string().trim().min(1).refine((value) =>
  !/(?:https?:\/\/|www\.|<\/?[a-z][^>]*>|javascript:|data:text\/html)/i.test(value),
);
const confirmation = /\b(?:booked|scheduled|submitted|sent|forwarded|confirmed|received)\b/i;
const subject = /\b(?:your|consultation|booking|appointment|meeting|request|enquiry|inquiry|brief|lead|details)\b/i;
const message = plainText.refine((value) => {
  if (value.length > 1800) return false;
  return !value.split(/[.!?\n]/).some((sentence) => confirmation.test(sentence) && subject.test(sentence));
});

export const replySchema: z.ZodType<ChatReply> = z.object({
  message,
  suggestedReplies: z.array(plainText.refine((value) => value.length <= 80)).max(3).optional(),
  recommendedServices: z.array(serviceSchema).max(3).optional(),
  robotState: z.enum(["speaking", "happy"]).optional(),
  leadStatus: z.enum(["none", "interested", "qualifying"]).optional(),
  actions: z.array(z.enum(CHAT_ACTIONS)).max(3).optional(),
}).strict();

export const receiptSchema = z.object({ submitted: z.literal(true), requestId: z.string().uuid() }).strict();

import { SERVICES, type ServiceId } from "@/constants/services";
import type { ChatReply } from "@/lib/assistant/types";

const topics: Record<ServiceId, RegExp> = {
  websites: /\b(websites?|sites?|web|online store|e-?commerce|landing page|seo)\b/i,
  apps: /\b(applications?|apps?|ios|android|mobile|push notifications?)\b/i,
  voice: /\b(calls?|calling|voice|phone|receptionist|sales)\b/i,
  whatsapp: /\b(whats\s?app|chatbot|messages?)\b/i,
  automation: /\b(workflows?|automation|automate|crm|repetitive|spreadsheets?)\b/i,
  marketing: /\b(marketing|ads?|advertising|campaigns?|videos?)\b/i,
};

export const team: ChatReply = {
  message: "Tell the team what you’re building and who will use it. You can reach Veniaro directly or request a consultation.",
  actions: ["whatsapp", "email", "contact"],
};

export const catalogue: ChatReply = {
  message: "Choose a service to see examples and features on this page.",
  recommendedServices: SERVICES.map(({ id }) => id),
  actions: ["quote", "team"],
};

// A local catalog search for sites without n8n credentials. No chat requests
// or invented model responses are used in this mode.
export function searchServices(text: string): ChatReply {
  if (/\b(quote|price|pricing|budget|cost|estimate|how much|timeline)\b/i.test(text)) {
    return {
      message: "The team estimates cost and timing from your requirements. Prepare a brief with the features you need, who will use them and any tools you already use.",
      actions: ["quote", "team"],
    };
  }
  if (/\b(team|contact|human|consultation|email)\b/i.test(text)) return team;
  if (/\b(explore|all services|what do you do)\b/i.test(text)) return catalogue;
  const matches = SERVICES.filter(({ id }) => topics[id].test(text));
  if (!matches.length) return {
    message: "The service guide couldn’t find a match. Browse all six services or ask the team about your project.",
    actions: ["services", "team", "quote"],
  };
  return {
    message: matches.map(({ name, description }) => name + "\n" + description).join("\n\n"),
    recommendedServices: matches.map(({ id }) => id),
    actions: ["quote", "services", "team"],
  };
}

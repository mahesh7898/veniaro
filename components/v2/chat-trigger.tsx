"use client";

import Link from "next/link";
import { Button, type ButtonProps } from "@/components/v2/button";
import { CHAT_ENABLED } from "@/constants/chat";
import { openChat } from "@/lib/chat-events";

/**
 * A button that opens Veniaro AI.
 *
 * Exists so a server-rendered page can offer "Talk to Veniaro AI" without
 * becoming a client component or knowing anything about the chat panel: the
 * click dispatches a window event that the single mounted panel listens for.
 *
 * When the assistant is switched off (`NEXT_PUBLIC_CHAT_ENABLED=false`) this
 * renders a link to `fallbackHref` instead of a button that would do nothing.
 */
export function ChatTrigger({
  label,
  prompt,
  fallbackHref = "/contact",
  variant = "quiet",
  size = "lg",
  arrow = true,
  className,
}: {
  label: string;
  /** Optional opener sent as the first message — e.g. a quick action. */
  prompt?: string;
  fallbackHref?: string;
  variant?: ButtonProps["variant"];
  size?: ButtonProps["size"];
  arrow?: boolean;
  className?: string;
}) {
  if (!CHAT_ENABLED) {
    return (
      <Button asChild variant={variant} size={size} arrow={arrow} className={className}>
        <Link href={fallbackHref}>{label}</Link>
      </Button>
    );
  }

  return (
    <Button
      type="button"
      variant={variant}
      size={size}
      arrow={arrow}
      className={className}
      onClick={() => openChat(prompt ? { prompt } : {})}
    >
      {label}
    </Button>
  );
}

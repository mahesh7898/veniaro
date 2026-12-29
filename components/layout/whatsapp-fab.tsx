import { MessageCircle, Phone } from "lucide-react";
import { cn } from "@/lib/utils";
import { SITE } from "@/constants/site";

export function WhatsAppFab({ compact = false }: { compact?: boolean }) {
  return (
    <a
      className={cn(
        "group place-items-center rounded-full border border-white/25 bg-linear-to-br from-[#25d366] to-[#128c7e] text-white shadow-[0_6px_28px_-6px_#25d36666] transition-transform hover:-translate-y-1",
        compact ? "relative grid size-10" : "fixed right-5 bottom-6 z-30 hidden size-13 lg:grid 2xl:size-14",
      )}
      href={SITE.whatsapp}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with us on WhatsApp"
    >
      <MessageCircle aria-hidden className="size-[60%]" strokeWidth={1.8} />
      <Phone aria-hidden className="absolute size-[26%]" fill="currentColor" />
      {!compact && <span aria-hidden className="pointer-events-none absolute right-[115%] rounded-full border border-white/15 bg-background px-4 py-2 text-sm whitespace-nowrap opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
        Chat with us on WhatsApp
      </span>}
    </a>
  );
}

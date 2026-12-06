import { WhatsappIcon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { siteConfig } from "@/config/site";

const { number, message } = siteConfig.whatsapp;
const href = `https://wa.me/${number}?text=${encodeURIComponent(message)}`;

/** Floating "Chat on WhatsApp" button, fixed to the bottom-right of every page. */
export function WhatsAppButton() {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="group fixed right-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-40 flex items-center gap-3 sm:right-6 sm:bottom-6"
    >
      <span className="pointer-events-none hidden translate-x-2 rounded-full bg-surface px-4 py-2 text-sm font-medium whitespace-nowrap text-foreground opacity-0 shadow-lg ring-1 ring-border transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100 sm:block">
        Chat with us
      </span>
      <span className="relative flex size-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-black/25 transition-transform duration-200 group-hover:scale-105 group-focus-visible:ring-4 group-focus-visible:ring-[#25D366]/40 group-active:scale-95">
        <span aria-hidden className="absolute inset-0 animate-ping-slow rounded-full bg-[#25D366] opacity-40 motion-reduce:hidden" />
        <HugeiconsIcon icon={WhatsappIcon} size={28} strokeWidth={1.8} className="relative" />
      </span>
    </a>
  );
}

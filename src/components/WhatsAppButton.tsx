import { MessageCircle } from "lucide-react";
import { waLink } from "@/lib/site";

export function WhatsAppButton() {
  return (
    <a
      href={waLink("Assalamualaikum, I would like information about your Umrah packages.")}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="fixed right-5 bottom-5 z-40 flex items-center gap-2 bg-emerald-royal px-4 py-3 text-sm font-bold text-white shadow-panel transition-transform hover:-translate-y-0.5"
    >
      <MessageCircle className="size-5" aria-hidden />
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  );
}

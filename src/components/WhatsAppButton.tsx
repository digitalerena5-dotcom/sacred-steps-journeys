import { MessageCircle } from "lucide-react";
import { getWhatsAppUrl, companyInfo } from "@/data/agencyData";

export function WhatsAppButton() {
  return (
    <a
      href={getWhatsAppUrl()}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="fixed right-4 bottom-[max(1.25rem,env(safe-area-inset-bottom))] z-40 flex items-center gap-2.5 rounded-full bg-[#25D366] px-4 py-3 text-sm font-bold text-white shadow-xl transition-all duration-200 hover:scale-105 hover:bg-[#20ba59] active:scale-95 sm:right-6 sm:bottom-6"
    >
      <MessageCircle className="size-5 fill-white text-[#25D366]" aria-hidden />
      <span className="font-medium tracking-wide">WhatsApp</span>
    </a>
  );
}

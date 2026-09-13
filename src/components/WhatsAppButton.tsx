import { MessageCircle } from "lucide-react";
import { getWhatsAppUrl, companyInfo } from "@/data/agencyData";

export function WhatsAppButton() {
  return (
    <a
      href={getWhatsAppUrl()}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="fixed right-3.5 bottom-[max(1rem,env(safe-area-inset-bottom))] z-40 flex items-center gap-2 rounded-full bg-[#25D366] px-3.5 py-2.5 sm:px-4 sm:py-3 text-xs sm:text-sm font-bold text-white shadow-xl transition-all duration-200 hover:scale-105 hover:bg-[#20ba59] active:scale-95 sm:right-6 sm:bottom-6"
    >
      <MessageCircle className="size-4 sm:size-5 fill-white text-[#25D366]" aria-hidden />
      <span className="font-semibold tracking-wide">WhatsApp</span>
    </a>
  );
}

import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Menu, Phone, X } from "lucide-react";
import { companyInfo } from "@/data/agencyData";
import { cn } from "@/lib/utils";

import navaflyLogo from "@/assets/navafly-logo-transparent.png";

const navItems = [
  { label: "Home", href: "/#top" },
  { label: "Hajj & Umrah", href: "/#hajj-umrah" },
  { label: "Packages", href: "/#packages" },
  { label: "Airlines", href: "/#airlines" },
  { label: "Why Us", href: "/#why-us" },
  { label: "FAQs", href: "/#faq" },
  { label: "Contact", href: "/contact" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 bg-white transition-all duration-300 border-b",
        scrolled ? "shadow-md border-emerald-950/10" : "border-slate-200",
      )}
    >
      {/* Top Bar */}
      <div className="hidden border-b border-slate-100 bg-[#0c2340] text-slate-100 text-xs py-1.5 px-4 sm:px-8 md:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-2">
              <span className="inline-block size-2 rounded-full bg-sky-400" />
              Pakistan-based Hajj &amp; Umrah Pilgrimage Specialists
            </span>
            <span className="hidden lg:inline text-slate-300">Office: {companyInfo.address}</span>
          </div>
          <div className="flex items-center gap-4">
            <a
              href={`tel:${companyInfo.phoneRaw}`}
              className="hover:text-sky-300 transition-colors flex items-center gap-1.5"
            >
              <Phone className="size-3.5 text-sky-400" />
              {companyInfo.phone}
            </a>
            <span className="text-slate-400">|</span>
            <span className="text-slate-300">{companyInfo.officeHours}</span>
          </div>
        </div>
      </div>

      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2.5 sm:px-6 lg:px-8">
        {/* Company Logo */}
        <a href="/#top" className="flex items-center gap-3 group">
          <img
            src={navaflyLogo}
            alt="Navafly Travels"
            className="h-11 sm:h-12 w-auto object-contain transition-transform duration-200 group-hover:scale-102"
          />
        </a>

        {/* Desktop Single-Page Navigation */}
        <nav className="hidden items-center gap-6 lg:flex">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="py-2 text-sm font-medium text-slate-800 hover:text-[#0c2340] transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Desktop Quote Button */}
        <div className="hidden items-center gap-3 sm:flex">
          <a
            href="/#quote"
            className="inline-flex items-center justify-center rounded-sm bg-[#0c2340] px-5 py-2.5 text-sm font-semibold text-white shadow-xs hover:bg-[#07182d] transition-all"
          >
            Get a Quote
          </a>
        </div>

        {/* Mobile Menu Button */}
        <div className="flex items-center gap-2 lg:hidden">
          <a
            href="/#quote"
            className="inline-flex items-center justify-center rounded-sm bg-[#0c2340] px-3 py-2 text-xs font-bold text-white active:scale-95 transition-transform"
          >
            Quote
          </a>
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="flex size-10 items-center justify-center rounded-sm border border-slate-300 text-slate-700 active:bg-slate-100 touch-manipulation"
          >
            {mobileOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileOpen && (
        <div className="fixed inset-x-0 top-full z-50 flex h-[calc(100dvh-100%)] flex-col justify-between bg-white/98 backdrop-blur-md px-5 py-6 overflow-y-auto pb-[calc(2rem+env(safe-area-inset-bottom))] border-t border-slate-200 shadow-2xl lg:hidden animate-in fade-in slide-in-from-top-2 duration-200">
          <nav className="flex flex-col space-y-1">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-between rounded-sm px-3 py-3 text-base font-semibold text-[#0c2340] hover:bg-slate-50 active:bg-slate-100 transition-colors"
              >
                <span>{item.label}</span>
                <span className="text-xs text-slate-400 font-normal">→</span>
              </a>
            ))}
          </nav>

          <div className="mt-6 flex flex-col gap-3 pt-5 border-t border-slate-200">
            <a
              href="/#quote"
              onClick={() => setMobileOpen(false)}
              className="flex w-full items-center justify-center rounded-sm bg-[#0c2340] py-3.5 text-center text-sm font-bold text-white shadow-sm active:bg-[#07182d] transition-colors"
            >
              Get a Free Quote
            </a>
            <div className="grid grid-cols-2 gap-2.5">
              <a
                href={`tel:${companyInfo.phoneRaw}`}
                className="flex items-center justify-center gap-2 rounded-sm border border-slate-300 py-3 text-xs font-bold text-slate-800 active:bg-slate-100"
              >
                <Phone className="size-3.5 text-blue-600 shrink-0" />
                <span>Call Now</span>
              </a>
              <a
                href={`https://wa.me/${companyInfo.whatsapp}?text=${encodeURIComponent(companyInfo.whatsappMessage)}`}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-2 rounded-sm bg-[#25D366] py-3 text-xs font-bold text-white active:bg-[#20ba59]"
              >
                <span className="shrink-0 font-black">WA</span>
                <span>WhatsApp</span>
              </a>
            </div>

            <p className="mt-2 text-center text-[11px] text-slate-500">
              Office: {companyInfo.city}, Pakistan • {companyInfo.officeHours}
            </p>
          </div>
        </div>
      )}
    </header>
  );
}

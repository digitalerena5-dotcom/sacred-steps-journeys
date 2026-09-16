import { useEffect, useState } from "react";
import { Menu, Phone, X, ShieldCheck } from "lucide-react";
import { companyInfo } from "@/data/agencyData";
import { cn } from "@/lib/utils";
import navaflyLogo from "@/assets/navafly-logo-transparent.png";

const navItems = [
  { label: "Home", href: "/#top" },
  { label: "Hajj", href: "/#hajj" },
  { label: "Umrah", href: "/#packages" },
  { label: "Holiday Tours", href: "/#international-tours" },
  { label: "Flights", href: "/#flights" },
  { label: "Hotels", href: "/#services" },
  { label: "Visa", href: "/#services" },
  { label: "About Us", href: "/#about" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 15);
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
        "fixed inset-x-0 top-0 z-50 transition-all duration-200",
        scrolled
          ? "bg-white/95 backdrop-blur-md shadow-xs border-b border-slate-200/80"
          : "bg-white border-b border-slate-100"
      )}
    >
      {/* Top Bar - Deep Navy */}
      <div className="hidden border-b border-slate-800/20 bg-[#071B36] text-slate-100 text-xs py-1.5 px-4 sm:px-8 md:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1.5 text-slate-200">
              <ShieldCheck className="size-3.5 text-[#C9A227]" />
              Official Hajj, Umrah &amp; Air Ticketing Partner • Pakistan
            </span>
            <span className="hidden lg:inline text-slate-400">Office: {companyInfo.address}</span>
          </div>
          <div className="flex items-center gap-4">
            <a
              href={`tel:${companyInfo.phoneRaw}`}
              className="hover:text-sky-300 transition-colors flex items-center gap-1.5 text-slate-200 font-medium"
            >
              <Phone className="size-3 text-[#C9A227]" />
              {companyInfo.phone}
            </a>
            <span className="text-slate-500">|</span>
            <span className="text-slate-400">{companyInfo.officeHours}</span>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        {/* Company Logo */}
        <a href="/#top" className="flex items-center gap-2 group shrink-0">
          <img
            src={navaflyLogo}
            alt="Navafly Travels"
            className="h-10 sm:h-11 w-auto object-contain transition-transform duration-200 group-hover:scale-[1.02]"
          />
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden items-center gap-5 xl:gap-7 lg:flex">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="py-1 text-xs font-semibold text-slate-700 hover:text-[#1455A0] tracking-wide transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right Action Side: Phone + Contact Us Button */}
        <div className="hidden items-center gap-4 lg:flex">
          <a
            href={`tel:${companyInfo.phoneRaw}`}
            className="flex items-center gap-1.5 text-xs font-bold text-[#071B36] hover:text-[#1455A0] transition-colors"
          >
            <Phone className="size-3.5 text-[#1455A0]" />
            <span>{companyInfo.phone}</span>
          </a>

          <a
            href="/#quote"
            className="inline-flex items-center justify-center rounded-md bg-[#071B36] px-4 py-2.5 text-xs font-bold text-white shadow-xs hover:bg-[#1455A0] transition-all"
          >
            Contact Us
          </a>
        </div>

        {/* Mobile Header Buttons */}
        <div className="flex items-center gap-2 lg:hidden">
          <a
            href="/#quote"
            className="rounded-md bg-[#071B36] px-3 py-1.5 text-xs font-bold text-white shadow-xs active:bg-[#1455A0]"
          >
            Contact
          </a>
          <button
            type="button"
            onClick={() => setMobileOpen((o) => !o)}
            aria-label="Toggle navigation menu"
            className="flex size-9 items-center justify-center rounded-md border border-slate-200 text-slate-800 hover:bg-slate-100 transition-colors"
          >
            {mobileOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileOpen && (
        <div className="fixed inset-x-0 top-[60px] sm:top-[64px] bottom-0 z-40 bg-white/98 backdrop-blur-xl border-t border-slate-200 flex flex-col justify-between overflow-y-auto p-6 lg:hidden animate-in fade-in slide-in-from-top-2 duration-200">
          <nav className="flex flex-col space-y-1">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-md px-3 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-100 hover:text-[#1455A0] transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="border-t border-slate-200 pt-5 mt-4 space-y-3">
            <a
              href={`tel:${companyInfo.phoneRaw}`}
              className="flex items-center justify-center gap-2 rounded-md border border-slate-300 bg-white px-4 py-3 text-xs font-bold text-[#071B36] shadow-xs active:bg-slate-50"
            >
              <Phone className="size-4 text-[#1455A0]" />
              <span>Call: {companyInfo.phone}</span>
            </a>

            <a
              href="/#quote"
              onClick={() => setMobileOpen(false)}
              className="flex items-center justify-center rounded-md bg-[#071B36] px-4 py-3 text-xs font-bold text-white shadow-sm active:bg-[#1455A0]"
            >
              Contact Us &amp; Request Quote
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

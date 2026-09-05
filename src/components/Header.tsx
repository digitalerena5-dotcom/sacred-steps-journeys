import { useEffect, useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

const nav = [
  { label: "Home", href: "#top" },
  { label: "Umrah Packages", href: "#packages" },
  { label: "Services", href: "#services" },
  { label: "Hotels", href: "#hotels" },
  { label: "Journey", href: "#journey" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 bg-ivory transition-all duration-300",
        scrolled ? "shadow-header" : "border-b border-border/60",
      )}
    >
      <div
        className={cn(
          "mx-auto flex max-w-[88rem] items-center gap-6 px-5 transition-all duration-300 sm:px-8",
          scrolled ? "h-16" : "h-20",
        )}
      >
        <a href="#top" className="flex min-w-0 items-center gap-3">
          <span className="grid size-9 shrink-0 place-items-center bg-emerald-deep">
            <span className="font-serif text-lg leading-none text-white">F</span>
          </span>
          <span className="min-w-0">
            <span className="block truncate font-serif text-lg leading-tight text-emerald-deep">
              Full Umrah Package
            </span>
            <span className="hidden text-[0.62rem] font-semibold tracking-[0.18em] text-ink-soft uppercase sm:block">
              Makkah &middot; Madinah &middot; Since 2014
            </span>
          </span>
        </a>

        <nav className="ml-auto hidden items-center gap-7 lg:flex">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative py-1 text-sm font-semibold text-ink transition-colors hover:text-emerald-royal"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-3 lg:ml-0">
          <a
            href={`tel:${site.phone.replace(/\s/g, "")}`}
            className="hidden items-center gap-2 text-sm font-semibold text-emerald-deep xl:flex"
          >
            <Phone className="size-4 text-gold" aria-hidden />
            {site.phone}
          </a>
          <a
            href="#packages"
            className="inline-flex bg-emerald-deep px-4 py-2.5 text-xs font-bold text-white transition-transform hover:-translate-y-0.5 sm:px-5 sm:text-sm"
          >
            <span className="sm:hidden">Book Now</span>
            <span className="hidden sm:inline">Book Your Umrah</span>
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className="grid size-10 shrink-0 place-items-center border border-border text-emerald-deep lg:hidden"
          >
            {open ? <Menu className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="fixed inset-0 top-0 z-50 flex flex-col bg-ivory lg:hidden">
          <div className="flex h-16 items-center justify-between px-5">
            <span className="font-serif text-lg text-emerald-deep">Menu</span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close menu"
              className="grid size-10 place-items-center border border-border text-emerald-deep"
            >
              <X className="size-5" />
            </button>
          </div>
          <nav className="flex flex-col px-5">
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="border-b border-border/70 py-4 font-serif text-2xl text-emerald-deep"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="mt-auto space-y-3 p-5">
            <a
              href="#packages"
              onClick={() => setOpen(false)}
              className="block bg-emerald-deep py-3.5 text-center text-sm font-bold text-white"
            >
              Book Your Umrah
            </a>
            <a
              href={`tel:${site.phone.replace(/\s/g, "")}`}
              className="block border border-emerald-deep py-3.5 text-center text-sm font-bold text-emerald-deep"
            >
              Call {site.phone}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

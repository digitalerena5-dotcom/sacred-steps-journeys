import { Link } from "@tanstack/react-router";
import { Phone, MessageSquare, Mail, MapPin, ShieldAlert } from "lucide-react";
import { companyInfo, visaDisclaimerText, getWhatsAppUrl } from "@/data/agencyData";
import navaflyLogoWhite from "@/assets/navafly-logo-white.png";

export function Footer() {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { label: "Home", href: "/#top" },
    { label: "Hajj & Umrah", href: "/#hajj-umrah" },
    { label: "Packages", href: "/#packages" },
    { label: "Airline Partners", href: "/#airlines" },
    { label: "Why Choose Us", href: "/#why-us" },
    { label: "FAQs", href: "/#faq" },
    { label: "Contact Us", href: "/contact" },
  ];

  const serviceLinks = [
    { label: "Hajj Packages 2026/2027", href: "/#packages" },
    { label: "14-Day Economy Umrah", href: "/#packages" },
    { label: "15-Day Premium Umrah", href: "/#packages" },
    { label: "21-Day Executive VIP Umrah", href: "/#packages" },
    { label: "Makkah & Madinah Hotels", href: "/#quote" },
    { label: "Direct Airline Flight Ticketing", href: "/#airlines" },
    { label: "Haramain Train & GMC Transfers", href: "/#quote" },
    { label: "Guided Holy Ziyarat", href: "/#quote" },
  ];

  return (
    <footer className="bg-[#0c2340] text-slate-200 border-t border-slate-800">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        {/* 4 Columns */}
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Column 1: Logo & description */}
          <div>
            <a href="/#top" className="inline-block transition-transform duration-200 hover:scale-102">
              <img
                src={navaflyLogoWhite}
                alt="Navafly Travels"
                className="h-11 w-auto object-contain"
              />
            </a>

            <p className="mt-4 text-xs leading-relaxed text-slate-300">
              {companyInfo.description}
            </p>

            <div className="mt-5 rounded-sm bg-white/5 p-3 border border-white/10 text-[11px] text-slate-300">
              <span className="block font-semibold text-sky-400">Office Hours:</span>
              <span>{companyInfo.officeHours}</span>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="font-serif text-sm font-bold uppercase tracking-wider text-sky-400">
              Quick Links
            </h4>
            <ul className="mt-4 space-y-2.5 text-xs">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="hover:text-white hover:underline transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Services */}
          <div>
            <h4 className="font-serif text-sm font-bold uppercase tracking-wider text-sky-400">
              Pilgrimage Services
            </h4>
            <ul className="mt-4 space-y-2.5 text-xs">
              {serviceLinks.map((service) => (
                <li key={service.label}>
                  <a
                    href={service.href}
                    className="hover:text-white hover:underline transition-colors"
                  >
                    {service.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact */}
          <div>
            <h4 className="font-serif text-sm font-bold uppercase tracking-wider text-sky-400">
              Contact Us
            </h4>
            <div className="mt-4 space-y-3 text-xs">
              <a
                href={`tel:${companyInfo.phoneRaw}`}
                className="flex items-center gap-2.5 text-slate-300 hover:text-white"
              >
                <Phone className="size-4 text-sky-400 shrink-0" />
                <span>{companyInfo.phone}</span>
              </a>

              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2.5 text-slate-300 hover:text-white"
              >
                <MessageSquare className="size-4 text-[#25D366] shrink-0" />
                <span>WhatsApp: {companyInfo.phone}</span>
              </a>

              <a
                href={`mailto:${companyInfo.email}`}
                className="flex items-center gap-2.5 text-slate-300 hover:text-white"
              >
                <Mail className="size-4 text-sky-400 shrink-0" />
                <span>{companyInfo.email}</span>
              </a>

              <div className="flex items-start gap-2.5 text-slate-300">
                <MapPin className="size-4 text-sky-400 shrink-0 mt-0.5" />
                <span>{companyInfo.address}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Visa Disclaimer Section in Footer */}
        <div className="mt-12 rounded-sm border border-white/10 bg-white/5 p-4">
          <div className="flex items-start gap-3">
            <ShieldAlert className="size-4 text-sky-400 shrink-0 mt-0.5" />
            <div>
              <p className="text-xs font-bold text-sky-400 uppercase tracking-wider">
                Official Disclaimer:
              </p>
              <p className="mt-1 text-xs text-slate-300 leading-relaxed">
                {visaDisclaimerText}
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-slate-400 sm:flex-row">
          <p>© {currentYear} {companyInfo.name}. All Rights Reserved.</p>
          <div className="flex flex-wrap items-center gap-4">
            <Link to="/contact" className="hover:text-white underline">
              Contact Us
            </Link>
            <span>•</span>
            <Link to="/privacy-policy" className="hover:text-white underline">
              Privacy Policy
            </Link>
            <span>•</span>
            <Link to="/terms" className="hover:text-white underline">
              Terms &amp; Conditions
            </Link>
            <span>•</span>
            <Link to="/visa-disclaimer" className="hover:text-white underline">
              Visa Disclaimer
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

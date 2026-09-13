import { Link } from "@tanstack/react-router";
import { Phone, MessageSquare, Mail, MapPin, ShieldAlert } from "lucide-react";
import { companyInfo, visaDisclaimerText, getWhatsAppUrl } from "@/data/agencyData";
import navaflyLogo from "@/assets/navafly-logo-transparent.png";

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
    { label: "15-Day Economy Umrah", href: "/#packages" },
    { label: "21-Day Executive VIP Umrah", href: "/#packages" },
    { label: "Customized Umrah Package", href: "/#quote" },
    { label: "Makkah & Madinah Hotels", href: "/#quote" },
    { label: "Direct Airline Flight Ticketing", href: "/#airlines" },
    { label: "Haramain Train & GMC Transfers", href: "/#quote" },
    { label: "Guided Holy Ziyarat", href: "/#quote" },
  ];

  return (
    <footer className="bg-slate-50 text-slate-700 border-t border-slate-200 pb-[calc(1.5rem+env(safe-area-inset-bottom))] font-sans">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:py-14 sm:px-6 lg:px-8">
        {/* 4 Columns */}
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {/* Column 1: Logo & description */}
          <div>
            <a href="/#top" className="inline-block transition-transform duration-200 hover:scale-102">
              <img
                src={navaflyLogo}
                alt="Navafly Travels"
                className="h-10 sm:h-11 w-auto object-contain"
              />
            </a>

            <p className="mt-4 text-xs leading-relaxed text-slate-600 font-sans">
              {companyInfo.description}
            </p>

            <div className="mt-5 rounded-sm bg-white p-3 border border-slate-200 shadow-xs text-[11px] text-slate-600">
              <span className="block font-bold text-[#0c2340]">Office Hours:</span>
              <span className="mt-0.5 block text-slate-500">{companyInfo.officeHours}</span>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="font-sans text-sm font-bold uppercase tracking-wider text-[#0c2340]">
              Quick Links
            </h4>
            <ul className="mt-3.5 space-y-2.5 text-xs">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-slate-600 hover:text-[#0c2340] hover:underline transition-colors py-0.5 inline-block"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Services */}
          <div>
            <h4 className="font-sans text-sm font-bold uppercase tracking-wider text-[#0c2340]">
              Pilgrimage Services
            </h4>
            <ul className="mt-3.5 space-y-2.5 text-xs">
              {serviceLinks.map((service) => (
                <li key={service.label}>
                  <a
                    href={service.href}
                    className="text-slate-600 hover:text-[#0c2340] hover:underline transition-colors py-0.5 inline-block"
                  >
                    {service.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact */}
          <div>
            <h4 className="font-sans text-sm font-bold uppercase tracking-wider text-[#0c2340]">
              Contact Us
            </h4>
            <div className="mt-3.5 space-y-3 text-xs">
              <a
                href={`tel:${companyInfo.phoneRaw}`}
                className="flex items-center gap-2.5 text-slate-600 hover:text-[#0c2340] py-0.5 transition-colors"
              >
                <Phone className="size-4 text-blue-600 shrink-0" />
                <span className="font-medium">{companyInfo.phone}</span>
              </a>

              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2.5 text-slate-600 hover:text-emerald-700 py-0.5 transition-colors"
              >
                <MessageSquare className="size-4 text-[#25D366] shrink-0" />
                <span className="font-medium">WhatsApp: {companyInfo.phone}</span>
              </a>

              <a
                href={`mailto:${companyInfo.email}`}
                className="flex items-center gap-2.5 text-slate-600 hover:text-[#0c2340] py-0.5 break-all transition-colors"
              >
                <Mail className="size-4 text-blue-600 shrink-0" />
                <span className="font-medium">{companyInfo.email}</span>
              </a>

              <div className="flex items-start gap-2.5 text-slate-600">
                <MapPin className="size-4 text-blue-600 shrink-0 mt-0.5" />
                <span>{companyInfo.address}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Visa Disclaimer Section in Footer */}
        <div className="mt-10 sm:mt-12 rounded-sm border border-blue-200 bg-blue-50/70 p-3.5 sm:p-4">
          <div className="flex items-start gap-3">
            <ShieldAlert className="size-4 text-blue-600 shrink-0 mt-0.5" />
            <div>
              <p className="text-xs font-bold text-[#0c2340] uppercase tracking-wider font-sans">
                Official Disclaimer:
              </p>
              <p className="mt-1 text-xs text-slate-600 leading-relaxed font-sans">
                {visaDisclaimerText}
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-slate-200 pt-6 text-xs text-slate-500 sm:flex-row text-center sm:text-left font-sans">
          <p>© {currentYear} {companyInfo.name}. All Rights Reserved.</p>
          <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1.5">
            <Link to="/contact" className="hover:text-[#0c2340] underline py-1 transition-colors">
              Contact Us
            </Link>
            <span>•</span>
            <Link to="/privacy-policy" className="hover:text-[#0c2340] underline py-1 transition-colors">
              Privacy Policy
            </Link>
            <span>•</span>
            <Link to="/terms" className="hover:text-[#0c2340] underline py-1 transition-colors">
              Terms &amp; Conditions
            </Link>
            <span>•</span>
            <Link to="/visa-disclaimer" className="hover:text-[#0c2340] underline py-1 transition-colors">
              Visa Disclaimer
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

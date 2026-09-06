import { Facebook, Instagram, Mail, MapPin, MessageCircle, Phone, Youtube } from "lucide-react";
import { site, waLink } from "@/lib/site";

const quickLinks = [
  { label: "Umrah Packages", href: "#packages" },
  { label: "Umrah Services", href: "#services" },
  { label: "Makkah & Madinah Hotels", href: "#hotels" },
  { label: "The Umrah Journey", href: "#journey" },
  { label: "FAQ", href: "#faq" },
];

const policies = ["Privacy Policy", "Terms & Conditions", "Refund & Cancellation Policy"];

export function Footer() {
  return (
    <footer className="bg-emerald-deep text-white/80">
      <div className="mx-auto max-w-[88rem] px-5 py-16 sm:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.3fr_0.9fr_0.8fr_1.4fr]">
          <div>
            <div className="flex items-center gap-3">
              <span className="grid size-9 place-items-center bg-gold">
                <span className="font-serif text-lg leading-none text-emerald-deep">F</span>
              </span>
              <span className="font-serif text-xl text-white">{site.name}</span>
            </div>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/80">
              A Pakistan-based Umrah travel company arranging group and family packages to Makkah
              and Madinah — visa, air tickets, hotels, transport and ziyarat under one booking.
            </p>
            <div className="mt-6 flex gap-3">
              {[Facebook, Instagram, Youtube].map((Icon, i) => (
                <a
                  key={i}
                  href="#top"
                  aria-label="Social profile"
                  className="grid size-10 place-items-center border border-white/25 transition-colors hover:border-gold hover:text-gold"
                >
                  <Icon className="size-4" aria-hidden />
                </a>
              ))}
            </div>
          </div>

          <div>
            <p className="eyebrow text-gold">Leadership</p>
            <ul className="mt-5 space-y-4 text-sm">
              {site.leadership.map((l) => (
                <li key={l.name} className="border-l-2 border-gold/60 pl-3">
                  <p className="font-semibold text-white">{l.name}</p>
                  <p className="text-xs text-white/70">{l.title}</p>
                </li>
              ))}
            </ul>
          </div>

          <nav aria-label="Quick links">
            <p className="eyebrow text-gold">Quick Links</p>
            <ul className="mt-5 space-y-3 text-sm">
              {quickLinks.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="transition-colors hover:text-gold">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="eyebrow text-gold">Office & Contact</p>
            <ul className="mt-5 space-y-3.5 text-sm">
              <li className="flex items-start gap-3">
                <Phone className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden />
                <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="font-medium text-white hover:text-gold">
                  {site.phone}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MessageCircle className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden />
                <a
                  href={waLink("Assalamualaikum, I would like information about your Umrah packages.")}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-gold"
                >
                  WhatsApp: {site.phone}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden />
                <a href={`mailto:${site.email}`} className="hover:text-gold">
                  {site.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden />
                <span className="leading-relaxed text-white/80">{site.address}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-gold/40 pt-6 text-xs sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {new Date().getFullYear()} {site.name}. All rights reserved.</p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {policies.map((p) => (
              <li key={p}>
                <a href="#top" className="transition-colors hover:text-gold">
                  {p}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}

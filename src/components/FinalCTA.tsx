import { MapPin, Phone, UserCheck, MessageCircle } from "lucide-react";
import { site, waLink } from "@/lib/site";
import { Reveal } from "./Reveal";

export function FinalCTA() {
  return (
    <section id="contact" className="scroll-mt-24 bg-emerald-deep py-20 lg:py-28">
      <div className="mx-auto max-w-[88rem] px-5 sm:px-8">
        <div className="grid items-start gap-12 lg:grid-cols-[1.2fr_1fr]">
          <Reveal className="max-w-2xl">
            <span className="rule-gold block w-16" aria-hidden />
            <p className="eyebrow mt-6 text-sand">Visit Our Office or Call Today</p>
            <h2 className="mt-4 text-[clamp(2.1rem,5vw,3.8rem)] leading-[1.03] text-white">
              Ready to Begin Your Umrah Journey?
            </h2>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg">
              Let our team help you plan a comfortable and memorable journey — from visa and tickets
              to verified hotels beside the Haram in Makkah and Madinah.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a
                href="#packages"
                className="bg-white px-7 py-4 text-center text-sm font-bold text-emerald-deep transition-transform hover:-translate-y-0.5"
              >
                Explore Packages
              </a>
              <a
                href={waLink("Assalamualaikum, I would like to speak with an Umrah expert about the 2026 packages.")}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 border border-gold px-7 py-4 text-center text-sm font-bold text-gold transition-colors hover:bg-gold hover:text-emerald-deep"
              >
                <MessageCircle className="size-4" aria-hidden />
                Speak on WhatsApp
              </a>
            </div>
          </Reveal>

          <Reveal delay={120} className="border border-gold/40 bg-emerald-deep/90 p-7 sm:p-9 shadow-panel">
            <h3 className="font-serif text-2xl text-white">Office & Leadership</h3>
            <p className="mt-2 text-sm text-white/70">
              Direct contact with our executive management and Lahore head office.
            </p>

            <div className="mt-6 space-y-5 border-t border-white/15 pt-6 text-sm">
              <div>
                <p className="text-xs font-semibold tracking-wider text-gold uppercase">
                  Executive Leadership
                </p>
                <div className="mt-3 grid gap-3 sm:grid-cols-2">
                  {site.leadership.map((leader) => (
                    <div
                      key={leader.name}
                      className="border border-white/10 bg-white/5 p-3.5 backdrop-blur-xs"
                    >
                      <div className="flex items-center gap-2 text-white">
                        <UserCheck className="size-4 text-gold shrink-0" aria-hidden />
                        <span className="font-bold">{leader.name}</span>
                      </div>
                      <p className="mt-1 text-xs text-white/70">{leader.title}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="border-t border-white/10 pt-4">
                <p className="text-xs font-semibold tracking-wider text-gold uppercase">
                  Office Address
                </p>
                <div className="mt-2 flex items-start gap-3 text-white/90">
                  <MapPin className="mt-0.5 size-5 shrink-0 text-gold" aria-hidden />
                  <p className="leading-relaxed">{site.address}</p>
                </div>
              </div>

              <div className="border-t border-white/10 pt-4">
                <p className="text-xs font-semibold tracking-wider text-gold uppercase">
                  Telephone & Support
                </p>
                <div className="mt-2 flex items-center justify-between gap-4">
                  <a
                    href={`tel:${site.phone.replace(/\s/g, "")}`}
                    className="flex items-center gap-3 font-serif text-lg text-white hover:text-gold"
                  >
                    <Phone className="size-4 text-gold shrink-0" aria-hidden />
                    {site.phone}
                  </a>
                  <a
                    href={`tel:${site.phone.replace(/\s/g, "")}`}
                    className="bg-gold px-4 py-2 text-xs font-bold text-emerald-deep hover:bg-white"
                  >
                    Call Now
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

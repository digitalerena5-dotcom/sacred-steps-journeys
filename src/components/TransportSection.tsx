import { Train, Car, Bus, ShieldCheck, Clock, MapPin } from "lucide-react";
import { Reveal } from "./Reveal";
import { site, waLink } from "@/lib/site";

const transportOptions = [
  {
    icon: Train,
    title: "Haramain High-Speed Express",
    route: "Makkah ↔ Madinah · 2h 20m",
    desc: "Experience 300 km/h high-speed rail comfort between the two holy sanctuaries with dedicated baggage assistance and business-class ticket options.",
    badge: "Fastest Transfer",
  },
  {
    icon: Car,
    title: "Private VIP Chauffeur Fleet",
    route: "Airport ↔ Hotels & Intercity",
    desc: "Executive GMC Yukon and luxury family SUVs with dedicated private drivers for door-to-door comfort, zero wait times, and maximum privacy.",
    badge: "VIP & Family",
  },
  {
    icon: Bus,
    title: "Luxury Air-Conditioned Coaches",
    route: "Group Departures & Ziyarat",
    desc: "Modern, climate-controlled luxury buses with reclining seating, ample luggage space, and experienced pilgrimage coordinators.",
    badge: "Group Comfort",
  },
];

const perks = [
  {
    icon: Clock,
    title: "24/7 Airport Meet & Assist",
    desc: "Dedicated representative waiting upon arrival at King Abdulaziz Airport (Jeddah) or Madinah Airport.",
  },
  {
    icon: MapPin,
    title: "Sacred Ziyarat Included",
    desc: "Guided historical tours of Jabal al-Nour, Cave Hira, Mount Uhud, Masjid Quba, and Taif.",
  },
  {
    icon: ShieldCheck,
    title: "Licensed Saudi Transport",
    desc: "100% compliant with Saudi Ministry of Hajj & Umrah transport regulations and insurance standards.",
  },
];

export function TransportSection() {
  return (
    <section id="transport" className="scroll-mt-24 bg-sand-soft py-16 sm:py-20 lg:py-28">
      <div className="mx-auto max-w-[88rem] px-4 sm:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <Reveal className="max-w-2xl">
            <p className="eyebrow text-emerald-royal">Ground Transportation</p>
            <h2 className="mt-3 text-[clamp(1.9rem,4.5vw,3.4rem)] leading-[1.06] text-emerald-deep sm:mt-4">
              Seamless Travel Between the Holy Cities.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-soft sm:mt-4 sm:text-base">
              From arrival at Jeddah airport to your hotel check-in and journeys between Makkah and
              Madinah, our transport arrangements prioritize safety, punctuality, and pilgrim comfort.
            </p>
          </Reveal>

          <Reveal delay={100} className="w-full sm:w-auto">
            <a
              href={waLink("Assalamualaikum, I would like to inquire about transport options (Haramain Train / GMC Private) for Umrah.")}
              target="_blank"
              rel="noreferrer"
              className="flex min-h-12 w-full items-center justify-center bg-emerald-deep px-6 py-3.5 text-xs font-bold text-white transition-transform hover:-translate-y-0.5 sm:inline-flex sm:w-auto sm:text-sm"
            >
              Inquire About Transport
            </a>
          </Reveal>
        </div>

        <div className="mt-10 grid gap-6 sm:mt-12 md:grid-cols-3">
          {transportOptions.map((opt, i) => (
            <Reveal
              key={opt.title}
              delay={i * 80}
              className="flex h-full flex-col justify-between border border-border bg-white p-5 sm:p-7 shadow-xs"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="grid size-12 place-items-center bg-sand-soft text-emerald-deep">
                    <opt.icon className="size-6 text-gold" strokeWidth={1.8} aria-hidden />
                  </span>
                  <span className="eyebrow border border-gold/50 bg-gold/10 px-2.5 py-1 text-[0.65rem] text-ink">
                    {opt.badge}
                  </span>
                </div>
                <h3 className="mt-5 font-serif text-xl sm:text-2xl text-emerald-deep">{opt.title}</h3>
                <p className="mt-1 text-xs font-bold tracking-wide text-emerald-royal uppercase">
                  {opt.route}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-ink-soft">{opt.desc}</p>
              </div>

              <div className="mt-6 border-t border-border pt-4">
                <p className="text-xs font-semibold text-emerald-deep">
                  Included in selected packages or customizable on request.
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-12 grid gap-6 border-t border-border/80 pt-10 md:grid-cols-3">
          {perks.map((perk, i) => (
            <Reveal key={perk.title} delay={160 + i * 60} className="flex items-start gap-4">
              <span className="grid size-10 shrink-0 place-items-center bg-emerald-deep text-white">
                <perk.icon className="size-5 text-gold" aria-hidden />
              </span>
              <div>
                <h4 className="font-serif text-lg text-emerald-deep">{perk.title}</h4>
                <p className="mt-1 text-xs leading-relaxed text-ink-soft">{perk.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

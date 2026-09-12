import { BedDouble, BusFront, FileCheck2, LifeBuoy, MapPinned, Plane, Users2 } from "lucide-react";
import hotelImg from "@/assets/hotel.jpg";
import { Reveal } from "./Reveal";
import { cn } from "@/lib/utils";

const services = [
  {
    icon: FileCheck2,
    title: "Umrah Visa Assistance",
    body: "Complete documentation, application and 24/7 visa support until your visa is issued.",
    span: "lg:col-span-2",
    tone: "emerald" as const,
  },
  {
    icon: BedDouble,
    title: "Hotel Booking",
    body: "Verified Makkah and Madinah hotels with confirmed distances.",
    span: "",
    tone: "white" as const,
  },
  {
    icon: Plane,
    title: "Group Air Tickets",
    body: "Confirmed group seats on Saudia, PIA, AirBlue and Fly Jinnah.",
    span: "",
    tone: "white" as const,
  },
  {
    icon: BusFront,
    title: "Airport & Intercity Transport",
    body: "Jeddah arrival transfers plus Makkah–Madinah road transport.",
    span: "",
    tone: "white" as const,
  },
  {
    icon: MapPinned,
    title: "Ziyarat Tours",
    body: "Complimentary Makkah, Madinah and Taif ziyarat on selected groups.",
    span: "lg:col-span-2",
    tone: "sand" as const,
  },
  {
    icon: Users2,
    title: "Family & Group Packages",
    body: "Room configurations for families, with infant pricing available.",
    span: "",
    tone: "white" as const,
  },
  {
    icon: LifeBuoy,
    title: "On-trip Travel Assistance",
    body: "A Pakistan-based team plus on-ground support in Saudi Arabia.",
    span: "",
    tone: "white" as const,
  },
];

export function ServicesBento() {
  return (
    <section id="services" className="scroll-mt-24 bg-sand-soft py-16 sm:py-20 lg:py-28">
      <div className="mx-auto max-w-[88rem] px-4 sm:px-8">
        <Reveal className="max-w-2xl">
          <p className="eyebrow text-emerald-royal">Umrah Services</p>
          <h2 className="mt-3 text-[clamp(1.9rem,4.5vw,3.4rem)] leading-[1.06] text-emerald-deep sm:mt-4">
            Everything handled, end to end.
          </h2>
        </Reveal>

        <div className="mt-8 grid gap-4 sm:mt-10 md:grid-cols-2 lg:mt-12 lg:grid-cols-4">
          {services.map((s, i) => (
            <Reveal
              key={s.title}
              delay={(i % 4) * 70}
              className={cn(
                "h-full border border-border p-5 sm:p-7",
                s.span,
                s.tone === "emerald" && "bg-emerald-deep",
                s.tone === "sand" && "bg-white",
                s.tone === "white" && "bg-white",
              )}
            >
              <s.icon
                className={cn("size-6", s.tone === "emerald" ? "text-sand" : "text-gold")}
                strokeWidth={1.5}
                aria-hidden
              />
              <h3
                className={cn(
                  "mt-5 text-xl leading-snug",
                  s.tone === "emerald" ? "text-white" : "text-emerald-deep",
                )}
              >
                {s.title}
              </h3>
              <p
                className={cn(
                  "mt-2 text-sm leading-relaxed",
                  s.tone === "emerald" ? "text-white/80" : "text-ink-soft",
                )}
              >
                {s.body}
              </p>
            </Reveal>
          ))}

          <Reveal delay={140} className="lg:col-span-2">
            <img
              src={hotelImg}
              alt="Premium hotel room in Makkah overlooking Masjid al-Haram"
              loading="lazy"
              width={1280}
              height={912}
              className="h-full min-h-[16rem] w-full border border-border object-cover"
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

import makkahImg from "@/assets/makkah.jpg";
import madinahImg from "@/assets/madinah.jpg";
import { Reveal } from "./Reveal";
import { cn } from "@/lib/utils";

const places = [
  {
    eyebrow: "The First House",
    title: "Makkah",
    img: makkahImg,
    alt: "Masjid al-Haram and the Makkah Clock Tower glowing at sunset",
    body: "Stay within walking distance of Masjid al-Haram, so every prayer is a short walk away. Our Makkah hotels are chosen for their distance from the Haram, cleanliness and reliable shuttle service along Ibrahim Khalil Road.",
    points: ["650m–1.2km from the Haram", "Shuttle service where needed", "Makkah & Taif ziyarat included"],
  },
  {
    eyebrow: "The City of the Prophet ﷺ",
    title: "Experience Madinah",
    img: madinahImg,
    alt: "Masjid an-Nabawi in Madinah at dusk with the green dome and open courtyard umbrellas",
    body: "Madinah moves at a gentler pace. Hotels on Shahrah Salam and King Fahad Road put you minutes from Masjid an-Nabawi, with guided ziyarat to the historic sites of the city.",
    points: ["350m–1.2km from the Prophet's Mosque", "Central Haram-side locations", "Madinah ziyarat included"],
  },
];

export function DestinationSection() {
  return (
    <section id="hotels" className="scroll-mt-24 bg-ivory py-16 sm:py-20 lg:py-28">
      <div className="mx-auto max-w-[88rem] space-y-16 px-4 sm:space-y-20 sm:px-8 lg:space-y-28">
        {places.map((p, i) => (
          <div
            key={p.title}
            className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16"
          >
            <Reveal className={cn("overflow-hidden", i === 1 && "lg:order-2")}>
              <img
                src={p.img}
                alt={p.alt}
                loading="lazy"
                width={1024}
                height={1280}
                className="h-64 w-full object-cover transition-transform duration-700 hover:scale-[1.03] sm:h-80 md:h-96 lg:h-[34rem]"
              />
            </Reveal>

            <Reveal delay={120} className={cn(i === 1 && "lg:order-1")}>
              <p className="eyebrow text-gold">{p.eyebrow}</p>
              <h2 className="mt-3 text-[clamp(1.9rem,5vw,4rem)] leading-[1.02] text-emerald-deep sm:mt-4">
                {p.title}
              </h2>
              <p className="mt-6 max-w-lg text-base leading-relaxed text-ink-soft sm:text-lg">
                {p.body}
              </p>
              <ul className="mt-8 space-y-3">
                {p.points.map((pt) => (
                  <li key={pt} className="flex items-start gap-3 border-t border-border pt-3 text-sm font-semibold text-ink">
                    <span className="mt-1.5 block size-1.5 shrink-0 bg-gold" aria-hidden />
                    {pt}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        ))}
      </div>
    </section>
  );
}

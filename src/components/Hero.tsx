import { Check } from "lucide-react";
import heroImg from "@/assets/hero-haram.jpg";
import { waLink } from "@/lib/site";

const trust = ["Verified Hotels", "Guided Support", "Flexible Packages"];

export function Hero() {
  return (
    <section id="top" className="relative isolate overflow-hidden bg-emerald-deep">
      <img
        src={heroImg}
        alt="Pilgrims in white ihram circling the Kaaba at Masjid al-Haram in Makkah at blue hour"
        width={1920}
        height={1280}
        fetchPriority="high"
        className="absolute inset-0 size-full object-cover"
      />
      <div className="absolute inset-0 bg-[oklch(0.2383_0.0263_178.85_/_0.62)]" aria-hidden />

      <div className="relative mx-auto flex min-h-[86vh] max-w-[88rem] flex-col justify-end px-5 pt-32 pb-16 sm:px-8 md:min-h-[92vh] md:pb-24">
        <div className="max-w-3xl">
          <p className="eyebrow animate-in fade-in slide-in-from-bottom-4 text-sand duration-700">
            Umrah 2026
          </p>
          <h1 className="animate-in fade-in slide-in-from-bottom-6 mt-5 text-[clamp(2.4rem,7.5vw,5.1rem)] leading-[1.02] text-white duration-700">
            Your Sacred Journey,
            <br />
            Beautifully Planned.
          </h1>
          <p className="animate-in fade-in slide-in-from-bottom-6 mt-6 max-w-xl text-base leading-relaxed text-white/85 duration-1000 sm:text-lg">
            Professional Umrah packages, carefully selected hotels near the Haram, reliable
            transport and complete travel assistance from Pakistan.
          </p>

          <div className="animate-in fade-in slide-in-from-bottom-8 mt-9 flex flex-col gap-3 duration-1000 sm:flex-row">
            <a
              href="#packages"
              className="bg-gold px-7 py-4 text-center text-sm font-bold text-emerald-deep transition-transform hover:-translate-y-0.5"
            >
              Explore Umrah Packages
            </a>
            <a
              href={waLink("Assalamualaikum, I would like to speak to an Umrah travel expert.")}
              target="_blank"
              rel="noreferrer"
              className="border border-white/70 px-7 py-4 text-center text-sm font-bold text-white transition-colors hover:bg-white hover:text-emerald-deep"
            >
              Talk to an Expert
            </a>
          </div>

          <ul className="mt-10 flex flex-wrap gap-x-7 gap-y-3">
            {trust.map((t) => (
              <li key={t} className="flex items-center gap-2 text-sm font-semibold text-white/90">
                <Check className="size-4 text-sand" aria-hidden />
                {t}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

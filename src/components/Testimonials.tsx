import { Star } from "lucide-react";
import { Reveal } from "./Reveal";

/**
 * PLACEHOLDER CONTENT — the current website does not publish written reviews.
 * Replace the entries below with real, verified customer feedback before launch.
 */
const testimonials = [
  { quote: "Replace this with a real customer review about the booking experience.", name: "Customer name", trip: "Package name · Departure month" },
  { quote: "Replace this with a real customer review about the hotels and transport.", name: "Customer name", trip: "Package name · Departure month" },
  { quote: "Replace this with a real customer review about the support received.", name: "Customer name", trip: "Package name · Departure month" },
];

export function Testimonials() {
  return (
    <section className="bg-sand-soft py-20 lg:py-28">
      <div className="mx-auto max-w-[88rem] px-5 sm:px-8">
        <Reveal className="max-w-2xl">
          <p className="eyebrow text-emerald-royal">Pilgrim Feedback</p>
          <h2 className="mt-4 text-[clamp(2rem,4.5vw,3.4rem)] leading-[1.06] text-emerald-deep">
            Trusted by families across Pakistan.
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal key={i} delay={i * 90} className="h-full border border-border bg-white p-7">
              <div className="flex gap-1" aria-label="5 out of 5 stars">
                {Array.from({ length: 5 }).map((_, s) => (
                  <Star key={s} className="size-4 fill-gold text-gold" aria-hidden />
                ))}
              </div>
              <p className="mt-5 font-serif text-lg leading-snug text-emerald-deep">
                &ldquo;{t.quote}&rdquo;
              </p>
              <p className="mt-6 text-sm font-bold text-ink">{t.name}</p>
              <p className="text-xs text-ink-soft">{t.trip}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

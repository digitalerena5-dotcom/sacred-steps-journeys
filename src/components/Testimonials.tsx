import { Star, CheckCircle2 } from "lucide-react";
import { testimonials } from "@/data/agencyData";

export function Testimonials() {
  return (
    <section className="bg-white py-16 sm:py-24 border-b border-slate-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-bold uppercase tracking-wider text-blue-600">
            Client Experiences
          </p>
          <h2 className="mt-2 font-serif text-3xl font-bold tracking-tight text-[#0c2340] sm:text-4xl">
            Customer Testimonials
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
            Hear from Pakistani travelers and pilgrims who trusted us with their spiritual journeys and international visa support.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
          {testimonials.map((t) => (
            <div
              key={t.id}
              className="flex flex-col justify-between rounded-sm border border-slate-200 bg-slate-50/50 p-6 sm:p-8"
            >
              <div>
                {/* 5-star rating */}
                <div className="flex items-center gap-1 text-amber-400">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="size-4 fill-current" />
                  ))}
                </div>

                <p className="mt-4 text-base font-medium leading-relaxed text-slate-800 italic">
                  &ldquo;{t.quote}&rdquo;
                </p>
              </div>

              <div className="mt-6 border-t border-slate-200 pt-4 flex items-center justify-between">
                <div>
                  <p className="text-sm font-bold text-[#0c2340]">{t.author}</p>
                  <p className="text-xs text-slate-500">{t.location} • {t.service}</p>
                </div>
                <CheckCircle2 className="size-4 text-blue-600" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

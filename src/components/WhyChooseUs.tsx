import { CheckCircle2 } from "lucide-react";
import { whyChooseUsPoints } from "@/data/agencyData";

export function WhyChooseUs() {
  return (
    <section id="why-us" className="bg-slate-50 py-16 sm:py-24 border-b border-slate-200 scroll-mt-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-bold uppercase tracking-wider text-blue-600">
            Trust &amp; Reliability
          </p>
          <h2 className="mt-2 font-serif text-3xl font-bold tracking-tight text-[#0c2340] sm:text-4xl">
            Why Choose Us?
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
            We combine religious reverence, transparent processes, and seasoned travel consultancy to ensure your peace of mind.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {whyChooseUsPoints.map((pt, idx) => (
            <div
              key={pt.title}
              className="rounded-sm border border-slate-200 bg-white p-6 shadow-xs hover:border-[#0c2340]/40 transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-sm bg-[#0c2340] text-sky-400">
                  <CheckCircle2 className="size-5" />
                </div>
                <span className="text-xs font-bold text-slate-400">0{idx + 1}</span>
              </div>

              <h3 className="mt-5 font-serif text-lg font-bold text-[#0c2340]">
                {pt.title}
              </h3>

              <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                {pt.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

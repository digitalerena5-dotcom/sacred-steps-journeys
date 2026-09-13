import { Check, Compass, Moon, ArrowRight } from "lucide-react";
import { hajjUmrahServices } from "@/data/agencyData";

export function HajjUmrahSection() {
  const { hajj, umrah } = hajjUmrahServices;

  return (
    <section id="hajj-umrah" className="bg-white py-16 sm:py-24 border-b border-slate-200 scroll-mt-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-bold uppercase tracking-wider text-blue-600">
            Pilgrimage Excellence
          </p>
          <h2 className="mt-2 font-serif text-3xl font-bold tracking-tight text-[#0c2340] sm:text-4xl">
            Hajj &amp; Umrah Services
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
            Make your sacred journey easier with our complete Hajj and Umrah travel services. From visa assistance and flights to hotel accommodation and transportation, we help you plan your journey with confidence.
          </p>
        </div>

        <div className="mt-10 sm:mt-14 grid grid-cols-1 gap-6 sm:gap-8 lg:grid-cols-2">
          {/* Hajj Card */}
          <div className="flex flex-col justify-between rounded-sm border-2 border-slate-200 bg-slate-50/70 p-5 shadow-xs hover:border-[#0c2340] transition-colors sm:p-8 lg:p-10">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex size-12 sm:size-14 items-center justify-center rounded-sm bg-[#0c2340] text-sky-400 shrink-0">
                  <Compass className="size-6 sm:size-8" />
                </div>
                <span className="rounded-full bg-[#0c2340]/10 px-3 py-1 text-[11px] sm:text-xs font-semibold text-[#0c2340]">
                  Annual Season 2026/2027
                </span>
              </div>

              <h3 className="mt-5 font-serif text-xl sm:text-2xl font-bold text-[#0c2340]">
                {hajj.title}
              </h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                {hajj.summary}
              </p>

              <div className="mt-5 sm:mt-6 border-t border-slate-200 pt-5 sm:pt-6">
                <p className="text-xs font-bold tracking-wider uppercase text-slate-700">
                  What's Included:
                </p>
                <ul className="mt-3.5 space-y-2.5 sm:space-y-3">
                  {hajj.points.map((point) => (
                    <li key={point} className="flex items-start gap-2.5 sm:gap-3 text-sm text-slate-700">
                      <span className="mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full bg-[#0c2340] text-white">
                        <Check className="size-2.5" />
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-6 sm:mt-8 pt-5 sm:pt-6 border-t border-slate-200">
              <a
                href="#packages"
                className="inline-flex w-full items-center justify-center gap-2 rounded-sm bg-[#0c2340] px-6 py-3.5 text-center text-sm font-bold text-white shadow-xs active:bg-[#07182d] hover:bg-[#07182d] transition-colors"
              >
                <span>View Hajj Packages</span>
                <ArrowRight className="size-4" />
              </a>
            </div>
          </div>

          {/* Umrah Card */}
          <div className="flex flex-col justify-between rounded-sm border-2 border-slate-200 bg-slate-50/70 p-5 shadow-xs hover:border-blue-600 transition-colors sm:p-8 lg:p-10">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex size-12 sm:size-14 items-center justify-center rounded-sm bg-[#0c2340] text-sky-400 shrink-0">
                  <Moon className="size-6 sm:size-8" />
                </div>
                <span className="rounded-full bg-blue-50 px-3 py-1 text-[11px] sm:text-xs font-semibold text-blue-700 border border-blue-200">
                  Available All Year Round
                </span>
              </div>

              <h3 className="mt-5 font-serif text-xl sm:text-2xl font-bold text-[#0c2340]">
                {umrah.title}
              </h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                {umrah.summary}
              </p>

              <div className="mt-5 sm:mt-6 border-t border-slate-200 pt-5 sm:pt-6">
                <p className="text-xs font-bold tracking-wider uppercase text-slate-700">
                  What's Included:
                </p>
                <ul className="mt-3.5 space-y-2.5 sm:space-y-3">
                  {umrah.points.map((point) => (
                    <li key={point} className="flex items-start gap-2.5 sm:gap-3 text-sm text-slate-700">
                      <span className="mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full bg-blue-600 text-white">
                        <Check className="size-2.5 font-bold" />
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-6 sm:mt-8 pt-5 sm:pt-6 border-t border-slate-200">
              <a
                href="#packages"
                className="inline-flex w-full items-center justify-center gap-2 rounded-sm bg-blue-600 px-6 py-3.5 text-center text-sm font-bold text-white shadow-xs active:bg-blue-700 hover:bg-blue-700 transition-colors"
              >
                <span>View Umrah Packages</span>
                <ArrowRight className="size-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

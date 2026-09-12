import { Link } from "@tanstack/react-router";
import { ShieldCheck, ArrowRight, FileCheck, Info } from "lucide-react";
import { visaDestinations, visaDisclaimerText } from "@/data/agencyData";

export function VisaServicesSection() {
  return (
    <section className="bg-slate-50 py-16 sm:py-24 border-b border-slate-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-bold uppercase tracking-wider text-[#c5a059]">
            Hassle-Free Application Support
          </p>
          <h2 className="mt-2 font-serif text-3xl font-bold tracking-tight text-[#0c2340] sm:text-4xl">
            Visit Visa &amp; Tourist Visa Services
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
            Plan your next international trip with professional visa assistance.
          </p>
        </div>

        {/* Compliant notice */}
        <div className="mt-8 mx-auto max-w-3xl rounded-sm border border-emerald-900/20 bg-emerald-950/5 p-4 flex items-start gap-3">
          <Info className="size-5 shrink-0 text-[#0c2340] mt-0.5" />
          <p className="text-xs text-slate-700 leading-relaxed">
            <strong className="font-semibold text-[#0c2340]">Official Notice:</strong> {visaDisclaimerText}
          </p>
        </div>

        {/* 5 Destination Cards */}
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visaDestinations.map((dest) => (
            <div
              key={dest.id}
              className="flex flex-col justify-between rounded-sm border border-slate-200 bg-white p-6 shadow-xs hover:border-[#0c2340] hover:shadow-md transition-all"
            >
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex size-10 items-center justify-center rounded-sm bg-[#0c2340]/10 text-[#0c2340]">
                    <FileCheck className="size-5" />
                  </div>
                  <span className="text-[11px] font-semibold text-slate-500 bg-slate-100 px-2 py-0.5 rounded-sm">
                    {dest.id === "other" ? "Custom File" : "Official Support"}
                  </span>
                </div>

                <h3 className="mt-4 font-serif text-xl font-bold text-[#0c2340]">
                  {dest.country}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {dest.shortDescription}
                </p>

                <div className="mt-5 space-y-1.5 border-t border-slate-100 pt-4 text-xs text-slate-600">
                  <div className="flex items-center justify-between">
                    <span className="font-medium text-slate-500">Service:</span>
                    <span className="font-semibold text-slate-800">Application Support</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="font-medium text-slate-500">Est. Timeline:</span>
                    <span className="text-slate-800">{dest.processingTime.split("/")[0]}</span>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100">
                <Link
                  to={dest.ctaLink}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-sm bg-[#0c2340] px-4 py-2.5 text-center text-xs font-bold text-white shadow-xs hover:bg-[#07182d] transition-colors"
                >
                  <span>{dest.ctaText}</span>
                  <ArrowRight className="size-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

import { createFileRoute } from "@tanstack/react-router";
import { Link } from "@tanstack/react-router";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { QuoteContactSection } from "@/components/QuoteContactSection";
import { companyInfo, visaDestinations, visaDisclaimerText } from "@/data/agencyData";
import { FileCheck, ShieldAlert, ArrowRight, CheckCircle2, Clock, Globe } from "lucide-react";

export const Route = createFileRoute("/visa-services")({
  head: () => ({
    meta: [
      { title: `Visit & Tourist Visa Services | ${companyInfo.name}` },
      {
        name: "description",
        content:
          "Professional visa assistance and travel guidance for Azerbaijan Baku, Turkey, Dubai UAE, Saudi Arabia, and international destinations from Pakistan.",
      },
    ],
  }),
  component: VisaServicesPage,
});

function VisaServicesPage() {
  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans">
      <Header />
      <main className="pt-24 sm:pt-32 font-sans">
        {/* Banner */}
        <section className="bg-gradient-to-b from-sky-50/80 via-white to-slate-50 py-14 sm:py-20 text-slate-900 border-b border-slate-200 font-sans">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
            <p className="text-xs font-bold uppercase tracking-wider text-blue-600 font-sans">
              Application Guidance &amp; File Preparation
            </p>
            <h1 className="mt-2 font-sans text-3xl font-bold tracking-tight sm:text-5xl text-[#0c2340]">
              Visit Visa &amp; Tourist Visa Services
            </h1>
            <p className="mt-4 mx-auto max-w-2xl text-base text-slate-600 sm:text-lg font-sans">
              Plan your next international trip with professional visa assistance.
            </p>
          </div>
        </section>

        {/* Official Disclaimer Banner */}
        <section className="border-b border-blue-200 bg-blue-50/70 py-4 sm:py-5 font-sans">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex items-start gap-3">
              <ShieldAlert className="size-5 text-blue-700 shrink-0 mt-0.5" />
              <div>
                <strong className="text-xs font-bold uppercase tracking-wider text-[#0c2340]">
                  Legal &amp; Regulatory Notice:
                </strong>
                <p className="mt-0.5 text-xs text-slate-700 leading-relaxed font-sans">
                  {visaDisclaimerText}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Detailed Destinations Grid */}
        <section className="py-14 sm:py-20 border-b border-slate-200 font-sans">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <h2 className="font-sans text-2xl font-bold text-[#0c2340] sm:text-3xl">
                Supported Destinations for Pakistani Travelers
              </h2>
              <p className="mt-3 text-sm text-slate-600 sm:text-base font-sans">
                Click on any destination below to view specific document requirements, validity timelines, and application procedures.
              </p>
            </div>

            <div className="mt-12 space-y-8">
              {visaDestinations.map((dest) => (
                <div
                  key={dest.id}
                  className="rounded-sm border border-slate-200 bg-white p-6 sm:p-8 shadow-xs hover:border-[#0c2340] transition-colors font-sans"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                    <div className="lg:col-span-8">
                      <div className="flex flex-wrap items-center gap-3">
                        <h3 className="font-sans text-2xl font-bold text-[#0c2340]">
                          {dest.country}
                        </h3>
                        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
                          {dest.tagline}
                        </span>
                      </div>

                      <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                        {dest.shortDescription}
                      </p>

                      <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-slate-700 border-t border-slate-100 pt-4">
                        <div className="flex items-center gap-2">
                          <Clock className="size-4 text-[#0c2340] shrink-0" />
                          <span><strong>Processing:</strong> {dest.processingTime}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Globe className="size-4 text-[#0c2340] shrink-0" />
                          <span><strong>Stay:</strong> {dest.stayDuration}</span>
                        </div>
                      </div>

                      <div className="mt-5">
                        <p className="text-xs font-bold uppercase tracking-wider text-slate-700">
                          Standard Requirements:
                        </p>
                        <ul className="mt-2.5 grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {dest.commonRequirements.slice(0, 4).map((req, i) => (
                            <li key={i} className="flex items-start gap-2 text-xs text-slate-600">
                              <CheckCircle2 className="size-3.5 text-[#0c2340] shrink-0 mt-0.5" />
                              <span>{req}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="lg:col-span-4 flex flex-col justify-between border-t lg:border-t-0 lg:border-l border-slate-200 pt-6 lg:pt-0 lg:pl-6">
                      <div className="rounded-sm bg-slate-50 p-4 border border-slate-100">
                        <span className="block text-xs font-bold text-[#0c2340] uppercase tracking-wider">
                          Our Guidance Scope:
                        </span>
                        <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                          {dest.notes}
                        </p>
                      </div>

                      <div className="mt-6">
                        <Link
                          to={dest.ctaLink}
                          className="inline-flex w-full items-center justify-center gap-2 rounded-sm bg-[#0c2340] py-3 text-center text-xs font-bold text-white shadow-xs hover:bg-[#07182d] transition-colors"
                        >
                          <span>{dest.ctaText}</span>
                          <ArrowRight className="size-3.5" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <QuoteContactSection initialService="Visa Assistance" />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}

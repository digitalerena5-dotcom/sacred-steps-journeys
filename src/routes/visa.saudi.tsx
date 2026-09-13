import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { QuoteContactSection } from "@/components/QuoteContactSection";
import { companyInfo, visaDestinations, visaDisclaimerText, getWhatsAppUrl } from "@/data/agencyData";
import { CheckCircle2, ShieldAlert, MessageSquare, Clock, Globe } from "lucide-react";

export const Route = createFileRoute("/visa/saudi")({
  head: () => ({
    meta: [
      { title: `Saudi Arabia Visa Services | ${companyInfo.name}` },
      {
        name: "description",
        content:
          "Visa assistance for travelers visiting Saudi Arabia for Umrah, tourism and other permitted purposes from Pakistan. Nusuk guidance, licensed packages, and flight bookings.",
      },
    ],
  }),
  component: SaudiVisaPage,
});

function SaudiVisaPage() {
  const dest = visaDestinations.find((d) => d.id === "saudi")!;

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans">
      <Header />
      <main className="pt-24 sm:pt-32 font-sans">
        {/* Banner */}
        <section className="bg-gradient-to-b from-sky-50/80 via-white to-slate-50 py-14 sm:py-20 text-slate-900 border-b border-slate-200 font-sans">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
            <span className="text-xs font-bold uppercase tracking-wider text-blue-600 font-sans">
              Destination Visa Guide
            </span>
            <h1 className="mt-2 font-sans text-3xl font-bold tracking-tight sm:text-5xl text-[#0c2340]">
              Saudi Arabia Visa Services &amp; Guidance
            </h1>
            <p className="mt-4 mx-auto max-w-2xl text-base text-slate-600 sm:text-lg font-sans">
              {dest.shortDescription}
            </p>
          </div>
        </section>

        {/* Disclaimer Notice */}
        <div className="border-b border-blue-200 bg-blue-50/70 py-4 font-sans">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex items-center gap-3">
            <ShieldAlert className="size-5 text-blue-700 shrink-0" />
            <p className="text-xs text-slate-700 leading-relaxed font-sans">
              <strong className="text-[#0c2340]">Important Notice:</strong> {visaDisclaimerText}
            </p>
          </div>
        </div>

        {/* Details & Inclusions */}
        <section className="py-16 sm:py-24 border-b border-slate-200">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
              <div className="lg:col-span-8 space-y-8">
                <div>
                  <h2 className="font-serif text-2xl font-bold text-[#0c2340] sm:text-3xl">
                    Visa Categories for Travel to the Kingdom of Saudi Arabia
                  </h2>
                  <p className="mt-4 text-slate-600 leading-relaxed text-sm sm:text-base">
                    Saudi Arabia has modernized entry systems under Vision 2030 and the Nusuk initiative. We guide travelers from Pakistan on obtaining the correct category for pilgrimage, tourism, or visiting relatives.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="rounded-sm border border-slate-200 p-5 bg-slate-50">
                    <span className="text-xs font-bold uppercase text-[#c5a059]">Category 01</span>
                    <h3 className="mt-1 font-serif text-lg font-bold text-[#0c2340]">Umrah Electronic Visa</h3>
                    <p className="mt-2 text-xs text-slate-600 leading-relaxed">
                      Issued through approved Saudi Ministry of Hajj &amp; Umrah channels. Includes mandatory medical insurance and permits travel to all Saudi cities.
                    </p>
                  </div>
                  <div className="rounded-sm border border-slate-200 p-5 bg-slate-50">
                    <span className="text-xs font-bold uppercase text-[#c5a059]">Category 02</span>
                    <h3 className="mt-1 font-serif text-lg font-bold text-[#0c2340]">Tourist &amp; Multiple Entry Visa</h3>
                    <p className="mt-2 text-xs text-slate-600 leading-relaxed">
                      Available for eligible Pakistani passport holders holding valid US, UK, or Schengen visas, or residents of GCC nations.
                    </p>
                  </div>
                </div>

                <div className="rounded-sm border border-slate-200 p-6 bg-slate-50">
                  <h3 className="font-serif text-lg font-bold text-[#0c2340]">
                    Document Checklist for Saudi Visa Application
                  </h3>
                  <ul className="mt-4 space-y-3">
                    {dest.commonRequirements.map((req, i) => (
                      <li key={i} className="flex items-start gap-3 text-sm text-slate-700">
                        <CheckCircle2 className="size-4 text-[#0c2340] shrink-0 mt-0.5" />
                        <span>{req}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Sidebar */}
              <div className="lg:col-span-4">
                <div className="rounded-sm border-2 border-slate-200 bg-slate-50 p-6 sm:p-8">
                  <h3 className="font-serif text-xl font-bold text-[#0c2340]">
                    Quick Summary
                  </h3>
                  <dl className="mt-4 space-y-3 text-xs">
                    <div className="flex justify-between border-b border-slate-200 pb-2">
                      <dt className="text-slate-500">Destination:</dt>
                      <dd className="font-semibold text-slate-800">Kingdom of Saudi Arabia</dd>
                    </div>
                    <div className="flex justify-between border-b border-slate-200 pb-2">
                      <dt className="text-slate-500">System:</dt>
                      <dd className="font-semibold text-slate-800">Nusuk / MoFA Portal</dd>
                    </div>
                    <div className="flex justify-between border-b border-slate-200 pb-2">
                      <dt className="text-slate-500">Processing Time:</dt>
                      <dd className="font-semibold text-slate-800">24 – 72 Hours</dd>
                    </div>
                    <div className="flex justify-between border-b border-slate-200 pb-2">
                      <dt className="text-slate-500">Consultancy Fee:</dt>
                      <dd className="font-bold text-[#0c2340]">PKR XX,XXX</dd>
                    </div>
                  </dl>

                  <div className="mt-6 flex flex-col gap-2">
                    <a
                      href="#quote"
                      className="inline-flex w-full items-center justify-center rounded-sm bg-[#0c2340] py-3 text-center text-xs font-bold text-white hover:bg-[#07182d] transition-colors"
                    >
                      Get Visa Assistance
                    </a>
                    <a
                      href={getWhatsAppUrl("Hello, I need assistance for a Saudi Arabia Umrah / visit visa.")}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-sm border border-slate-300 py-3 text-xs font-bold text-slate-700 hover:bg-white"
                    >
                      <MessageSquare className="size-4 text-[#25D366]" />
                      <span>WhatsApp Inquiries</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <QuoteContactSection initialService="Saudi Visa Assistance" />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}

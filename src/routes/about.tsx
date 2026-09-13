import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { TrustStats } from "@/components/TrustStats";
import { QuoteContactSection } from "@/components/QuoteContactSection";
import { companyInfo } from "@/data/agencyData";
import { ShieldCheck, HeartHandshake, Award, Building2, CheckCircle2 } from "lucide-react";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: `About Us | ${companyInfo.name}` },
      {
        name: "description",
        content: `Learn about ${companyInfo.name}, a premier Pakistan-based Hajj, Umrah, and international visa consultancy based in Lahore.`,
      },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans">
      <Header />
      <main className="pt-24 sm:pt-32">
        {/* Page Banner */}
        <section className="bg-gradient-to-b from-sky-50/80 via-white to-slate-50 py-14 sm:py-20 text-slate-900 border-b border-slate-200 font-sans">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
            <p className="text-xs font-bold uppercase tracking-wider text-blue-600 font-sans">
              Company Profile
            </p>
            <h1 className="mt-2 font-sans text-3xl font-bold tracking-tight sm:text-5xl text-[#0c2340]">
              About {companyInfo.name}
            </h1>
            <p className="mt-4 mx-auto max-w-2xl text-base text-slate-600 sm:text-lg font-sans">
              {companyInfo.description}
            </p>
          </div>
        </section>

        {/* Narrative Section */}
        <section className="py-14 sm:py-20 border-b border-slate-200 font-sans">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 items-center">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-blue-600 font-sans">
                  Who We Are
                </span>
                <h2 className="mt-2 font-sans text-3xl font-bold text-[#0c2340]">
                  Rooted in Trust, Driven by Pilgrim Service
                </h2>
                <p className="mt-4 text-slate-600 leading-relaxed text-base font-sans">
                  Founded in Pakistan, {companyInfo.name} was established with a singular mission: to eliminate the ambiguity and stress often encountered by pilgrims and international travelers. We understand that embarking on Hajj or Umrah is one of the most sacred events in a believer&apos;s life.
                </p>
                <p className="mt-4 text-slate-600 leading-relaxed text-base font-sans">
                  Our team of seasoned travel consultants provides complete end-to-end assistance: from genuine visa filing support and airline reservations to hand-picked hotels situated within easy reach of the Haramain in Makkah and Madinah.
                </p>

                <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="rounded-sm border border-slate-200 p-4 bg-slate-50">
                    <ShieldCheck className="size-6 text-blue-600" />
                    <h4 className="mt-2 font-sans font-bold text-slate-900">MORA &amp; Nusuk Aligned</h4>
                    <p className="mt-1 text-xs text-slate-600 font-sans">Strict compliance with Saudi &amp; Pakistani pilgrimage regulations.</p>
                  </div>
                  <div className="rounded-sm border border-slate-200 p-4 bg-slate-50">
                    <HeartHandshake className="size-6 text-blue-600" />
                    <h4 className="mt-2 font-sans font-bold text-slate-900">Personal Guidance</h4>
                    <p className="mt-1 text-xs text-slate-600 font-sans">Dedicated consultant assigned to your booking from inquiry to return.</p>
                  </div>
                </div>
              </div>

              <div className="rounded-sm border-2 border-slate-200 bg-slate-50 p-6 sm:p-10 font-sans">
                <h3 className="font-sans text-2xl font-bold text-[#0c2340]">
                  Our Operating Principles
                </h3>
                <ul className="mt-6 space-y-4 font-sans">
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="size-5 text-blue-600 shrink-0 mt-0.5" />
                    <div>
                      <strong className="block text-sm font-semibold text-slate-900">Religious Respect &amp; Integrity</strong>
                      <span className="text-xs text-slate-600">Treating every pilgrim with the highest dignity and spiritual empathy.</span>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="size-5 text-blue-600 shrink-0 mt-0.5" />
                    <div>
                      <strong className="block text-sm font-semibold text-slate-900">Transparent Communication</strong>
                      <span className="text-xs text-slate-600">Exact hotel distances, confirmed flight carriers, and upfront pricing.</span>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="size-5 text-blue-600 shrink-0 mt-0.5" />
                    <div>
                      <strong className="block text-sm font-semibold text-slate-900">Visa Assistance Excellence</strong>
                      <span className="text-xs text-slate-600">Thorough file verification without making false or misleading guarantee claims.</span>
                    </div>
                  </li>
                </ul>

                <div className="mt-8 border-t border-slate-200 pt-6">
                  <div className="flex items-center gap-3">
                    <Building2 className="size-5 text-[#0c2340]" />
                    <span className="text-xs font-medium text-slate-700">Lahore Registered Office: {companyInfo.address}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <TrustStats />
        <QuoteContactSection initialService="Complete Travel Assistance" />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}

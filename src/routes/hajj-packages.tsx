import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { QuoteContactSection } from "@/components/QuoteContactSection";
import { companyInfo, hajjUmrahServices, getWhatsAppUrl } from "@/data/agencyData";
import { Check, Compass, ShieldCheck, Calendar, Users, Building, MessageSquare } from "lucide-react";

export const Route = createFileRoute("/hajj-packages")({
  head: () => ({
    meta: [
      { title: `Hajj Packages 2026 / 2027 | ${companyInfo.name}` },
      {
        name: "description",
        content:
          "Complete Hajj travel arrangements with accommodation, transportation and visa assistance for Pakistani pilgrims.",
      },
    ],
  }),
  component: HajjPackagesPage,
});

function HajjPackagesPage() {
  const { hajj } = hajjUmrahServices;

  const hajjCategories = [
    {
      title: "Executive Non-Shifting Hajj",
      duration: "14 – 18 Days",
      hotel: "5-Star Clock Tower / Front row Haram hotels",
      maktab: "VIP Zone A Maktab in Mina with sofa beds",
      highlights: [
        "Continuous stay in Makkah close to Masjid al-Haram without shifting",
        "Direct Saudi Airlines or PIA flights",
        "Private GMC / VIP luxury coach transfers",
        "Open buffet full-board meals",
        "Daily spiritual lectures by certified scholars",
      ],
      price: "PKR XX,XXX",
    },
    {
      title: "Standard Shifting Hajj",
      duration: "25 – 35 Days",
      hotel: "Azizia building before Hajj, central Makkah after Hajj",
      maktab: "Category B/C air-conditioned Maktab camps in Mina",
      highlights: [
        "Comfortable Azizia accommodation with shuttle service",
        "Confirmed group flights from Karachi, Lahore, Islamabad",
        "Experienced group guides & medical assistance",
        "Full transportation between Jeddah, Makkah, Mina, Arafat, Madinah",
        "Complete historical Ziyarat in Makkah & Madinah",
      ],
      price: "PKR XX,XXX",
    },
  ];

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans">
      <Header />
      <main className="pt-24 sm:pt-32">
        {/* Banner */}
        <section className="bg-gradient-to-b from-sky-50/80 via-white to-slate-50 py-14 sm:py-20 text-slate-900 border-b border-slate-200 font-sans">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3.5 py-1 text-xs font-semibold text-blue-800 font-sans">
              <Compass className="size-3.5" />
              <span>Official Season 2026/2027 Inquiries</span>
            </div>
            <h1 className="mt-4 font-sans text-3xl font-bold tracking-tight sm:text-5xl text-[#0c2340]">
              Hajj Travel &amp; Pilgrimage Packages
            </h1>
            <p className="mt-4 mx-auto max-w-2xl text-base text-slate-600 sm:text-lg font-sans">
              Complete Hajj travel arrangements with accommodation, transportation and visa assistance.
            </p>
          </div>
        </section>

        {/* Overview & Key Checklist */}
        <section className="py-14 sm:py-20 border-b border-slate-200 font-sans">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <h2 className="font-sans text-2xl font-bold text-[#0c2340] sm:text-3xl">
                What Our Hajj Service Includes
              </h2>
              <p className="mt-3 text-sm text-slate-600 sm:text-base font-sans">
                Every step of your Fifth Pillar journey is planned with religious precision, comfort, and direct logistical support.
              </p>
            </div>

            <div className="mt-10 sm:mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {hajj.points.map((pt) => (
                <div key={pt} className="flex items-center gap-3 rounded-sm border border-slate-200 bg-slate-50 p-4">
                  <div className="flex size-7 shrink-0 items-center justify-center rounded-full bg-blue-50 text-blue-600 border border-blue-200">
                    <Check className="size-4 font-bold" />
                  </div>
                  <span className="text-sm font-semibold text-slate-800">{pt}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Package Tiers */}
        <section className="py-14 sm:py-20 bg-slate-50 border-b border-slate-200 font-sans">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {hajjCategories.map((pkg) => (
                <div
                  key={pkg.title}
                  className="flex flex-col justify-between rounded-sm border-2 border-slate-200 bg-white p-6 sm:p-8 shadow-xs hover:border-[#0c2340] transition-colors font-sans"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="rounded-full bg-blue-50 border border-blue-200 px-3 py-1 text-xs font-bold text-blue-800">
                        {pkg.duration}
                      </span>
                      <span className="text-xs font-semibold text-slate-500">MORA / Nusuk Registered</span>
                    </div>

                    <h3 className="mt-5 font-sans text-2xl font-bold text-[#0c2340]">
                      {pkg.title}
                    </h3>

                    <div className="mt-4 rounded-sm bg-slate-50 p-4 border border-slate-100">
                      <span className="block text-xs font-semibold text-slate-700">
                        Package Configuration:
                      </span>
                      <span className="block text-xs text-slate-500 mt-1">
                        Customized quote provided per official quota, travel dates &amp; room sharing selection
                      </span>
                    </div>

                    <div className="mt-6 space-y-2 text-sm text-slate-700">
                      <p><strong className="text-slate-900">Accommodation:</strong> {pkg.hotel}</p>
                      <p><strong className="text-slate-900">Camp Category:</strong> {pkg.maktab}</p>
                    </div>

                    <div className="mt-6 border-t border-slate-100 pt-6">
                      <p className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                        Package Inclusions:
                      </p>
                      <ul className="mt-4 space-y-2.5">
                        {pkg.highlights.map((h) => (
                          <li key={h} className="flex items-start gap-2.5 text-xs text-slate-600">
                            <Check className="size-4 text-[#0c2340] shrink-0 mt-0.5" />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-8 pt-6 border-t border-slate-100 flex flex-col sm:flex-row gap-3">
                    <a
                      href="#quote"
                      className="inline-flex flex-1 items-center justify-center rounded-sm bg-[#0c2340] py-3 text-center text-xs font-bold text-white hover:bg-[#07182d] transition-colors"
                    >
                      Inquire for This Package
                    </a>
                    <a
                      href={getWhatsAppUrl(`Hello, I would like detailed information regarding ${pkg.title}.`)}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-sm border border-slate-300 py-3 px-4 text-xs font-bold text-slate-700 hover:bg-slate-50"
                    >
                      <MessageSquare className="size-4 text-[#25D366]" />
                      <span>WhatsApp</span>
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <QuoteContactSection initialService="Hajj Package" />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}

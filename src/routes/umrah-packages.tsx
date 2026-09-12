import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { QuoteContactSection } from "@/components/QuoteContactSection";
import { companyInfo, hajjUmrahServices, getWhatsAppUrl } from "@/data/agencyData";
import { Check, Moon, Calendar, MapPin, Plane, Bus, MessageSquare, ArrowRight } from "lucide-react";

export const Route = createFileRoute("/umrah-packages")({
  head: () => ({
    meta: [
      { title: `Umrah Packages 2026 from Pakistan | ${companyInfo.name}` },
      {
        name: "description",
        content:
          "Affordable and comfortable Umrah packages designed for individuals, families and groups from Pakistan. Verified hotels near Haram, visa assistance, and luxury transport.",
      },
    ],
  }),
  component: UmrahPackagesPage,
});

function UmrahPackagesPage() {
  const { umrah } = hajjUmrahServices;

  const sampleUmrahPackages = [
    {
      title: "14-Day Economy Umrah Package",
      nights: "14 Nights (7 Makkah / 7 Madinah)",
      makkahHotel: "3-Star Hotel (700-900m or 24/7 Shuttle)",
      madinahHotel: "3-Star Hotel (350-500m walking distance)",
      airline: "AirBlue / Serene / PIA (Direct)",
      price: "PKR XX,XXX",
      features: [
        "Umrah visa processing with Nusuk registration",
        "Direct return air tickets from Lahore/Karachi/Islamabad",
        "Air-conditioned bus transfers (Jeddah - Makkah - Madinah - Airport)",
        "Complimentary Makkah & Madinah holy Ziyarat",
        "24/7 on-ground Pakistani representative in Saudi Arabia",
      ],
    },
    {
      title: "15-Day Premium Umrah Package",
      nights: "15 Nights (8 Makkah / 7 Madinah)",
      makkahHotel: "4-Star Hotel on Ibrahim Khalil Road (350-450m)",
      madinahHotel: "4-Star Hotel in Northern Central Area (150-250m)",
      airline: "Saudi Arabian Airlines / Emirates",
      price: "PKR XX,XXX",
      features: [
        "Fast-track Umrah electronic visa assistance",
        "Return flights with generous baggage allowance",
        "Private GMC or family coaster transfer options",
        "High-speed Haramain Train tickets available",
        "Complete historical Ziyarat with experienced guide",
      ],
    },
    {
      title: "21-Day Executive VIP Umrah Package",
      nights: "21 Nights (11 Makkah / 10 Madinah)",
      makkahHotel: "5-Star Clock Tower / Front row Haram view",
      madinahHotel: "5-Star Luxury Steps from Masjid an-Nabawi",
      airline: "Saudi Arabian Airlines / Qatar Airways",
      price: "PKR XX,XXX",
      features: [
        "Priority Umrah visa & VIP airport meet and greet",
        "Daily luxury open buffet breakfast included",
        "Private chauffeur throughout your Saudi itinerary",
        "Customized Ziyarat to Taif, Badr and historical wells",
        "Dedicated spiritual escort and 24/7 executive hotline",
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Header />
      <main className="pt-24 sm:pt-32">
        {/* Banner */}
        <section className="bg-[#0c2340] py-16 sm:py-20 text-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#c5a059]/40 bg-[#0c2340]/60 px-3.5 py-1 text-xs font-medium text-[#c5a059]">
              <Moon className="size-3.5" />
              <span>Available 365 Days a Year</span>
            </div>
            <h1 className="mt-4 font-serif text-3xl font-bold tracking-tight sm:text-5xl">
              Umrah Packages 2026 from Pakistan
            </h1>
            <p className="mt-4 mx-auto max-w-2xl text-base text-slate-200 sm:text-lg">
              Affordable and comfortable Umrah packages designed for individuals, families and groups.
            </p>
          </div>
        </section>

        {/* What is Included Checklist */}
        <section className="py-12 bg-slate-50 border-b border-slate-200">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3 text-center">
              {umrah.points.map((pt) => (
                <div key={pt} className="rounded-sm border border-slate-200 bg-white p-3 shadow-2xs">
                  <Check className="size-4 text-[#0c2340] mx-auto" />
                  <span className="mt-1.5 block text-xs font-bold text-slate-800">{pt}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Packages Cards */}
        <section className="py-16 sm:py-24 border-b border-slate-200">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {sampleUmrahPackages.map((pkg) => (
                <div
                  key={pkg.title}
                  className="flex flex-col justify-between rounded-sm border border-slate-200 bg-white p-6 shadow-xs hover:border-[#0c2340] hover:shadow-md transition-all"
                >
                  <div>
                    <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
                      {pkg.nights}
                    </span>

                    <h3 className="mt-4 font-serif text-xl font-bold text-[#0c2340]">
                      {pkg.title}
                    </h3>

                    <div className="mt-4 rounded-sm bg-slate-50 p-3.5 border border-slate-100">
                      <span className="block text-xs font-semibold text-slate-700">
                        Accommodation Options:
                      </span>
                      <span className="block text-xs text-slate-500 mt-1">
                        Tailored quote on request based on quad, triple, double, or private family room
                      </span>
                    </div>

                    <div className="mt-5 space-y-2 text-xs text-slate-600 border-t border-slate-100 pt-4">
                      <div className="flex items-start gap-2">
                        <MapPin className="size-3.5 text-[#c5a059] shrink-0 mt-0.5" />
                        <span><strong>Makkah:</strong> {pkg.makkahHotel}</span>
                      </div>
                      <div className="flex items-start gap-2">
                        <MapPin className="size-3.5 text-[#c5a059] shrink-0 mt-0.5" />
                        <span><strong>Madinah:</strong> {pkg.madinahHotel}</span>
                      </div>
                      <div className="flex items-start gap-2">
                        <Plane className="size-3.5 text-[#c5a059] shrink-0 mt-0.5" />
                        <span><strong>Airlines:</strong> {pkg.airline}</span>
                      </div>
                    </div>

                    <div className="mt-5 border-t border-slate-100 pt-4">
                      <p className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                        Package Inclusions:
                      </p>
                      <ul className="mt-3 space-y-2">
                        {pkg.features.map((f) => (
                          <li key={f} className="flex items-start gap-2 text-xs text-slate-600">
                            <Check className="size-3.5 text-[#0c2340] shrink-0 mt-0.5" />
                            <span>{f}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-100 flex flex-col gap-2">
                    <a
                      href="#quote"
                      className="inline-flex w-full items-center justify-center rounded-sm bg-[#0c2340] py-2.5 text-xs font-bold text-white hover:bg-[#07182d] transition-colors"
                    >
                      Book / Inquire Package
                    </a>
                    <a
                      href={getWhatsAppUrl(`Hello, I would like to inquire about the ${pkg.title}.`)}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-sm border border-slate-300 py-2.5 text-xs font-bold text-slate-700 hover:bg-slate-50"
                    >
                      <MessageSquare className="size-3.5 text-[#25D366]" />
                      <span>Chat on WhatsApp</span>
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <QuoteContactSection initialService="Umrah Package" />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}

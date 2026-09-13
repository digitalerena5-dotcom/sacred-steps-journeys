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
      title: "15-Day Umrah Package",
      nights: "15 Days / 14 Nights (8 Makkah / 7 Madinah)",
      makkahHotel: "4-Star Hotel on Ibrahim Khalil Road (350-450m)",
      madinahHotel: "4-Star Hotel in Northern Central Area (150-250m)",
      airline: "Saudi Arabian Airlines / PIA / Direct Flights",
      features: [
        "Umrah visa processing with Nusuk authorization",
        "Direct return air tickets from Lahore/Karachi/Islamabad",
        "Air-conditioned bus / Haramain Train transfers",
        "Complimentary Makkah & Madinah holy Ziyarat",
        "24/7 on-ground Pakistani representative in Saudi Arabia",
      ],
    },
    {
      title: "21-Day Umrah Package",
      nights: "21 Days / 20 Nights (11 Makkah / 10 Madinah)",
      makkahHotel: "5-Star Clock Tower / Front row Haram view",
      madinahHotel: "5-Star Luxury Steps from Masjid an-Nabawi",
      airline: "Saudi Arabian Airlines / Qatar Airways / Emirates",
      features: [
        "Priority Umrah visa & VIP airport meet and greet",
        "Extended spiritual stay in both holy sanctuaries",
        "Private chauffeur / high-speed Haramain train tickets",
        "Customized Ziyarat to Taif, Badr, and historic battlefields",
        "Dedicated spiritual escort and 24/7 executive hotline",
      ],
    },
    {
      title: "Customized Umrah Package",
      nights: "Custom Duration (Tailored Nights & Dates)",
      makkahHotel: "Handpicked 3★, 4★, or 5★ Hotels according to budget",
      madinahHotel: "Family suites, quad, triple, or executive rooms",
      airline: "Any preferred airline & custom departure city",
      features: [
        "Flexible departure & arrival dates of your choice",
        "Choice of private GMC, sedan, or high-speed train",
        "Specialized family or senior citizen wheelchair arrangements",
        "Private holy Ziyarat tours with customized stops",
        "Personal travel advisor from Pakistan to Saudi Arabia",
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans">
      <Header />
      <main className="pt-24 sm:pt-32">
        {/* Banner */}
        <section className="bg-gradient-to-b from-sky-50/80 via-white to-slate-50 py-14 sm:py-20 text-slate-900 border-b border-slate-200">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3.5 py-1 text-xs font-semibold text-blue-800 font-sans">
              <Moon className="size-3.5" />
              <span>Available 365 Days a Year</span>
            </div>
            <h1 className="mt-4 font-sans text-3xl font-bold tracking-tight sm:text-5xl text-[#0c2340]">
              Umrah Packages 2026 from Pakistan
            </h1>
            <p className="mt-4 mx-auto max-w-2xl text-base text-slate-600 sm:text-lg font-sans">
              Affordable, comfortable, and customized 15-day and 21-day Umrah packages designed for individuals, families and groups.
            </p>
          </div>
        </section>

        {/* What is Included Checklist */}
        <section className="py-10 bg-slate-50 border-b border-slate-200 font-sans">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3 text-center">
              {umrah.points.map((pt) => (
                <div key={pt} className="rounded-sm border border-slate-200 bg-white p-3 shadow-2xs">
                  <Check className="size-4 text-blue-600 mx-auto" />
                  <span className="mt-1.5 block text-xs font-bold text-slate-800">{pt}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Packages Cards */}
        <section className="py-14 sm:py-20 border-b border-slate-200 font-sans">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {sampleUmrahPackages.map((pkg) => (
                <div
                  key={pkg.title}
                  className="flex flex-col justify-between rounded-sm border border-slate-200 bg-white p-6 shadow-xs hover:border-[#0c2340] hover:shadow-md transition-all font-sans"
                >
                  <div>
                    <span className="rounded-full bg-blue-50 border border-blue-200 px-3 py-1 text-xs font-bold text-blue-800">
                      {pkg.nights}
                    </span>

                    <h3 className="mt-4 font-sans text-xl font-bold text-[#0c2340]">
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
                        <MapPin className="size-3.5 text-blue-600 shrink-0 mt-0.5" />
                        <span><strong>Makkah:</strong> {pkg.makkahHotel}</span>
                      </div>
                      <div className="flex items-start gap-2">
                        <MapPin className="size-3.5 text-blue-600 shrink-0 mt-0.5" />
                        <span><strong>Madinah:</strong> {pkg.madinahHotel}</span>
                      </div>
                      <div className="flex items-start gap-2">
                        <Plane className="size-3.5 text-blue-600 shrink-0 mt-0.5" />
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
                            <Check className="size-3.5 text-blue-600 shrink-0 mt-0.5" />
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
                      className="inline-flex w-full items-center justify-center gap-2 rounded-sm border border-slate-300 py-2.5 text-xs font-bold text-slate-700 hover:bg-slate-50 transition-colors"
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

import { createFileRoute } from "@tanstack/react-router";
import { Link } from "@tanstack/react-router";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { QuoteContactSection } from "@/components/QuoteContactSection";
import { companyInfo, popularPackages, featuredDestinations, getWhatsAppUrl } from "@/data/agencyData";
import { Check, ArrowRight, MapPin, MessageSquare, Clock, Globe } from "lucide-react";

export const Route = createFileRoute("/tour-packages")({
  head: () => ({
    meta: [
      { title: `International Tour Packages | ${companyInfo.name}` },
      {
        name: "description",
        content:
          "Explore curated international holiday packages and Islamic heritage tours to Baku, Istanbul, Cappadocia, Dubai, Makkah, and Madinah with complete visa assistance.",
      },
    ],
  }),
  component: TourPackagesPage,
});

function TourPackagesPage() {
  const allTourPackages = [
    {
      id: "baku-tour",
      title: "Baku Experience & Caspian Heritage",
      country: "Azerbaijan",
      duration: "5 Days / 4 Nights",
      price: "PKR XX,XXX",
      image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=800&q=80",
      inclusions: [
        "Azerbaijan ASAN electronic visa assistance",
        "4-Star central Baku hotel with breakfast",
        "Airport meet & greet and private return transfers",
        "Full-day Baku city tour (Old City & Flame Towers)",
        "Gobustan National Park & Mud Volcanoes excursion",
      ],
    },
    {
      id: "turkey-classic",
      title: "Best of Turkey: Istanbul & Cappadocia",
      country: "Turkey",
      duration: "8 Days / 7 Nights",
      price: "PKR XX,XXX",
      image: "https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?auto=format&fit=crop&w=800&q=80",
      inclusions: [
        "Complete Turkey visa appointment & file preparation",
        "4-Star hotels in Istanbul and authentic cave hotel in Cappadocia",
        "Domestic flight tickets between Istanbul and Kayseri",
        "Bosphorus dinner cruise with cultural show",
        "Guided tours of Blue Mosque, Hagia Sophia & Grand Bazaar",
      ],
    },
    {
      id: "dubai-getaway",
      title: "Dubai City Break & Desert Safari",
      country: "United Arab Emirates",
      duration: "5 Days / 4 Nights",
      price: "PKR XX,XXX",
      image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=800&q=80",
      inclusions: [
        "Dubai 30-day tourist visa assistance & travel insurance",
        "4-Star city hotel near Dubai Metro",
        "Evening Desert Safari with BBQ dinner & dune bashing",
        "Burj Khalifa 124th floor observation deck entry ticket",
        "Marina Dhow Cruise with international buffet dinner",
      ],
    },
    {
      id: "haramain-spiritual",
      title: "Haramain Twin Holy Sanctuary Pilgrimage",
      country: "Saudi Arabia",
      duration: "14 Days / 13 Nights",
      price: "PKR XX,XXX",
      image: "https://images.unsplash.com/photo-1591604129939-f1efa4d9f7fa?auto=format&fit=crop&w=800&q=80",
      inclusions: [
        "Umrah visa filing with medical insurance",
        "Verified hotels close to Masjid al-Haram & Masjid an-Nabawi",
        "Return air ticket options from major Pakistani airports",
        "Complete intercity AC bus / Haramain high-speed train coordination",
        "Comprehensive Makkah, Madinah and historic battleground Ziyarat",
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans">
      <Header />
      <main className="pt-24 sm:pt-32 font-sans">
        {/* Banner */}
        <section className="bg-gradient-to-b from-sky-50/80 via-white to-slate-50 py-14 sm:py-20 text-slate-900 border-b border-slate-200 font-sans">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
            <span className="text-xs font-bold uppercase tracking-wider text-blue-600 font-sans">
              Curated Travel Packages
            </span>
            <h1 className="mt-2 font-sans text-3xl font-bold tracking-tight sm:text-5xl text-[#0c2340]">
              International Tour &amp; Holiday Packages
            </h1>
            <p className="mt-4 mx-auto max-w-2xl text-base text-slate-600 sm:text-lg font-sans">
              Carefully designed group and family itineraries with full visa assistance, certified hotels, and travel guidance from Pakistan.
            </p>
          </div>
        </section>

        {/* Tour Grid */}
        <section className="py-14 sm:py-20 border-b border-slate-200 font-sans">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {allTourPackages.map((tour) => (
                <div
                  key={tour.id}
                  className="flex flex-col overflow-hidden rounded-sm border border-slate-200 bg-white shadow-xs hover:border-[#0c2340] hover:shadow-md transition-all font-sans"
                >
                  <div className="relative h-64 w-full overflow-hidden bg-slate-100">
                    <img
                      src={tour.image}
                      alt={tour.title}
                      className="size-full object-cover"
                      loading="lazy"
                    />
                    <div className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-sm bg-[#0c2340]/85 px-2.5 py-1 text-xs font-medium text-white backdrop-blur-xs">
                      <MapPin className="size-3 text-sky-300" />
                      <span>{tour.country}</span>
                    </div>
                    <div className="absolute bottom-3 right-3 rounded-sm bg-white/95 px-2.5 py-1 text-xs font-bold text-slate-800 shadow-xs">
                      {tour.duration}
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
                    <div>
                      <h2 className="font-sans text-2xl font-bold text-[#0c2340]">
                        {tour.title}
                      </h2>

                      <div className="mt-4 rounded-sm bg-slate-50 p-3.5 border border-slate-100">
                        <span className="block text-[11px] font-semibold text-slate-500 uppercase">
                          Starting From:
                        </span>
                        <span className="font-sans text-2xl font-bold text-[#0c2340]">
                          {tour.price}
                        </span>
                        <span className="block text-[10px] text-slate-500">Includes visa support &amp; accommodation</span>
                      </div>

                      <div className="mt-5 border-t border-slate-100 pt-4">
                        <p className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                          Package Highlights:
                        </p>
                        <ul className="mt-3 space-y-2">
                          {tour.inclusions.map((inc, i) => (
                            <li key={i} className="flex items-start gap-2 text-xs text-slate-600">
                              <Check className="size-3.5 text-[#0c2340] shrink-0 mt-0.5" />
                              <span>{inc}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="mt-6 pt-4 border-t border-slate-100 flex flex-col sm:flex-row gap-3">
                      <a
                        href="#quote"
                        className="inline-flex flex-1 items-center justify-center rounded-sm bg-[#0c2340] py-3 text-center text-xs font-bold text-white hover:bg-[#07182d] transition-colors"
                      >
                        Inquire Package
                      </a>
                      <a
                        href={getWhatsAppUrl(`Hello, I would like information regarding the ${tour.title}.`)}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center justify-center gap-2 rounded-sm border border-slate-300 py-3 px-4 text-xs font-bold text-slate-700 hover:bg-slate-50"
                      >
                        <MessageSquare className="size-4 text-[#25D366]" />
                        <span>WhatsApp</span>
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <QuoteContactSection initialService="Tour Packages" />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}

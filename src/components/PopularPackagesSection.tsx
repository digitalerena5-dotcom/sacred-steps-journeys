import { useState } from "react";
import { Star, Check, Plane, Building2, MapPin, Calendar, ArrowRight, MessageCircle } from "lucide-react";
import { companyInfo } from "@/data/agencyData";

export interface UmrahPackage {
  id: string;
  name: string;
  duration: string;
  badge: string;
  hotelCategory: string;
  location: string;
  flightInfo: string;
  image: string;
  priceNote: string;
  inclusions: string[];
}

const umrahPackages: UmrahPackage[] = [
  {
    id: "umrah-15-days",
    name: "15 Days Executive Umrah",
    duration: "15 Days / 14 Nights",
    badge: "Most Popular",
    hotelCategory: "4★ & 5★ Walking Distance",
    location: "Makkah (8 Nights) + Madinah (6 Nights)",
    flightInfo: "Direct Flights (Saudia / PIA / Emirates)",
    image: "/hero-makkah-majestic.jpg",
    priceNote: "Customized Quotation Available",
    inclusions: [
      "Confirmed Return Flights",
      "Prime Hotel Accommodation",
      "Complete Umrah Visa Processing",
      "Air-Conditioned VIP Transfers",
      "Guided Historical Ziyarat Tours",
    ],
  },
  {
    id: "umrah-21-days",
    name: "21 Days Spiritual Journey",
    duration: "21 Days / 20 Nights",
    badge: "Extended Stay",
    hotelCategory: "5★ Clock Tower & Markazia",
    location: "Makkah (12 Nights) + Madinah (8 Nights)",
    flightInfo: "Guaranteed Flight Seats (Direct / Transit)",
    image: "/hero-madinah-majestic.jpg",
    priceNote: "Personalized Family & Group Rates",
    inclusions: [
      "Confirmed Return Flights",
      "Extended Luxury Hotel Stay",
      "Saudi Visa with Nusuk App Guidance",
      "High-Speed Haramain Train Included",
      "Full Ziyarat in Holy Cities",
    ],
  },
  {
    id: "umrah-customized",
    name: "Customized VIP Umrah",
    duration: "Flexible Duration (Your Choice)",
    badge: "Tailor-Made",
    hotelCategory: "Choice of 3★, 4★ or 5★ Suites",
    location: "Makkah & Madinah (Custom Days)",
    flightInfo: "Your Preferred Airline & Departure City",
    image: "/hero-dubai-international.jpg",
    priceNote: "Designed to Your Budget",
    inclusions: [
      "Flexible Travel Dates from Any City",
      "Handpicked Hotels to Fit Budget",
      "Private Vehicle (GMC / Sedan / Van)",
      "Express Visa Assistance",
      "24/7 Dedicated Ground Support",
    ],
  },
];

export function PopularPackagesSection() {
  const [selectedPkg, setSelectedPkg] = useState<string | null>(null);

  const handleSelectPackage = (pkgName: string) => {
    const quoteSection = document.getElementById("quote");
    if (quoteSection) {
      quoteSection.scrollIntoView({ behavior: "smooth" });
      const serviceSelect = document.getElementById("quote-service") as HTMLSelectElement | null;
      if (serviceSelect) {
        serviceSelect.value = "umrah";
      }
      const messageField = document.getElementById("quote-message") as HTMLTextAreaElement | null;
      if (messageField) {
        messageField.value = `I am interested in booking or receiving details for the "${pkgName}". Please share the detailed itinerary and quote.`;
      }
    }
  };

  return (
    <section id="packages" className="bg-[#F7F9FC] py-16 sm:py-24 border-b border-slate-200/70 scroll-mt-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#1455A0]">
              <span>Curated Pilgrimage Packages</span>
            </div>

            <h2 className="mt-3 text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-[#071B36]">
              Umrah Packages
            </h2>

            <p className="mt-2 text-sm sm:text-base text-[#64748B] leading-relaxed">
              Carefully crafted pilgrimage itineraries with handpicked hotels close to the Haramain, confirmed group flights, and comprehensive ground support.
            </p>
          </div>

          <div className="shrink-0">
            <a
              href="#quote"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#071B36] hover:text-[#1455A0] transition-colors"
            >
              <span>Need a custom itinerary?</span>
              <ArrowRight className="size-3.5" />
            </a>
          </div>
        </div>

        {/* Package Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {umrahPackages.map((pkg) => {
            const whatsappMsg = encodeURIComponent(
              `Assalam-o-Alaikum Navafly Travels, I would like details for the ${pkg.name} (${pkg.duration}).`
            );

            return (
              <div
                key={pkg.id}
                className="group flex flex-col justify-between overflow-hidden rounded-[18px] border border-slate-200/90 bg-white shadow-xs hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
              >
                {/* Card Top: Large Image with Badge */}
                <div className="relative aspect-16/10 w-full overflow-hidden bg-slate-100">
                  <img
                    src={pkg.image}
                    alt={pkg.name}
                    width={600}
                    height={380}
                    className="size-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />

                  {/* Top Badge */}
                  <div className="absolute top-3 left-3">
                    <span className="rounded-full bg-white/95 px-3 py-1 text-[11px] font-bold text-[#071B36] shadow-xs backdrop-blur-xs">
                      {pkg.badge}
                    </span>
                  </div>

                  {/* Rating on bottom-left of image */}
                  <div className="absolute bottom-3 left-3 flex items-center gap-1 text-[#C9A227]">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="size-3.5 fill-[#C9A227]" />
                    ))}
                    <span className="text-[11px] font-bold text-white ml-1">5.0</span>
                  </div>
                </div>

                {/* Card Content */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-lg font-bold text-[#071B36] group-hover:text-[#1455A0] transition-colors">
                      {pkg.name}
                    </h3>

                    {/* Meta info: Duration & Location */}
                    <div className="mt-3 space-y-1.5 text-xs text-[#64748B]">
                      <div className="flex items-center gap-2">
                        <Calendar className="size-3.5 text-[#1455A0] shrink-0" />
                        <span className="font-semibold text-slate-800">{pkg.duration}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin className="size-3.5 text-[#1455A0] shrink-0" />
                        <span className="truncate">{pkg.location}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Building2 className="size-3.5 text-[#1455A0] shrink-0" />
                        <span className="truncate">{pkg.hotelCategory}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Plane className="size-3.5 text-[#1455A0] shrink-0" />
                        <span className="truncate">{pkg.flightInfo}</span>
                      </div>
                    </div>

                    {/* Key Inclusions Checklist */}
                    <div className="mt-5 pt-4 border-t border-slate-100">
                      <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-2">
                        Includes:
                      </div>
                      <ul className="space-y-1.5">
                        {pkg.inclusions.map((inc, i) => (
                          <li key={i} className="flex items-center gap-2 text-xs text-slate-700">
                            <Check className="size-3.5 text-emerald-600 shrink-0" />
                            <span>{inc}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Card Bottom CTA Actions */}
                  <div className="mt-6 pt-4 border-t border-slate-100 flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleSelectPackage(pkg.name)}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#071B36] py-2.5 px-3 text-xs font-bold text-white shadow-xs hover:bg-[#1455A0] active:scale-98 transition-all"
                    >
                      <span>View Package</span>
                      <ArrowRight className="size-3.5" />
                    </button>

                    <a
                      href={`https://wa.me/${companyInfo.whatsapp.replace(/[^0-9]/g, "")}?text=${whatsappMsg}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center rounded-lg border border-slate-200 bg-slate-50 p-2.5 text-slate-700 hover:bg-slate-100 hover:text-emerald-700 transition-colors"
                      aria-label="Get details via WhatsApp"
                    >
                      <MessageCircle className="size-4" />
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

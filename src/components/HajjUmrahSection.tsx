import { useState } from "react";
import { Star, Check, ShieldCheck, MapPin, Building, Calendar, ArrowRight, MessageCircle } from "lucide-react";
import { companyInfo } from "@/data/agencyData";

export interface HajjPackage {
  id: string;
  name: string;
  duration: string;
  badge: string;
  hotelCategory: string;
  location: string;
  flightInfo: string;
  image: string;
  inclusions: string[];
}

const hajjPackages: HajjPackage[] = [
  {
    id: "hajj-shifting",
    name: "Executive Shifting Hajj Package",
    duration: "35 - 40 Days",
    badge: "Official Quota",
    hotelCategory: "5★ Makkah Clock Tower & Azizia Stay",
    location: "Makkah, Madinah, Mina & Arafat",
    flightInfo: "Guaranteed Hajj Flights (Saudia / PIA)",
    image: "/hero-makkah-majestic.jpg",
    inclusions: [
      "Confirmed Direct Hajj Flights",
      "VIP Maktab Category A Air-Conditioned Tents",
      "Haramain Bullet Train & Luxury Bus Transfers",
      "Full Board Daily Buffet Meals (3 Times)",
      "Dedicated Islamic Scholars & Ground Team",
    ],
  },
  {
    id: "hajj-non-shifting",
    name: "VIP Non-Shifting Luxury Hajj",
    duration: "18 - 22 Days (Short Duration)",
    badge: "Luxury VIP",
    hotelCategory: "Continuous 5★ Walking Distance Hotels",
    location: "Direct Front of Holy Haram Makkah",
    flightInfo: "Priority Flight Bookings from Pakistan",
    image: "/hero-madinah-majestic.jpg",
    inclusions: [
      "Direct Flight Tickets with Extra Baggage",
      "Zero Shifting - Stay at 5★ Haram Hotel Throughout",
      "VIP Mina Gypsum Air-Conditioned Tents",
      "Private Air-Conditioned Luxury GMC Transfers",
      "Medical Support & Dedicated Spiritual Guide",
    ],
  },
  {
    id: "hajj-custom",
    name: "Customized Family Hajj Assistance",
    duration: "Flexible (As per Saudi Hajj Ministry)",
    badge: "Bespoke",
    hotelCategory: "Handpicked Premium Accommodations",
    location: "Tailored Makkah & Madinah Program",
    flightInfo: "Choice of Airline & Departure Hub",
    image: "/hero-turkey-istanbul.jpg",
    inclusions: [
      "Assistance with Nusuk Registration & Verification",
      "Customized Group / Family Rooming Arrangements",
      "Wheelchair & Senior Citizen Assistance",
      "Sacrifice (Qurbani) Management Included",
      "Full Pre-Departure Educational Workshops",
    ],
  },
];

export function HajjUmrahSection() {
  const handleSelectPackage = (pkgName: string) => {
    const quoteSection = document.getElementById("quote");
    if (quoteSection) {
      quoteSection.scrollIntoView({ behavior: "smooth" });
      const serviceSelect = document.getElementById("quote-service") as HTMLSelectElement | null;
      if (serviceSelect) {
        serviceSelect.value = "hajj";
      }
      const messageField = document.getElementById("quote-message") as HTMLTextAreaElement | null;
      if (messageField) {
        messageField.value = `I am inquiring about the "${pkgName}" for the upcoming Hajj season. Please provide the official itinerary, quota details, and requirements.`;
      }
    }
  };

  return (
    <section id="hajj" className="bg-white py-16 sm:py-24 border-b border-slate-200/70 scroll-mt-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#071B36]">
              <ShieldCheck className="size-3.5 text-[#C9A227]" />
              <span>Ministry of Religious Affairs (MORA) &amp; Saudi Nusuk Aligned</span>
            </div>

            <h2 className="mt-3 text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-[#071B36]">
              Official Hajj Packages
            </h2>

            <p className="mt-2 text-sm sm:text-base text-[#64748B] leading-relaxed">
              Complete, end-to-end Hajj management from Pakistan: verified quotas, direct airline seats, VIP Mina &amp; Arafat camps, and 24/7 scholar guidance.
            </p>
          </div>

          <div className="shrink-0">
            <a
              href="#quote"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#071B36] hover:text-[#1455A0] transition-colors"
            >
              <span>Inquire Hajj Quota 2026/2027</span>
              <ArrowRight className="size-3.5" />
            </a>
          </div>
        </div>

        {/* Package Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {hajjPackages.map((pkg) => {
            const whatsappMsg = encodeURIComponent(
              `Assalam-o-Alaikum Navafly Travels, I am inquiring about the ${pkg.name} for Hajj.`
            );

            return (
              <div
                key={pkg.id}
                className="group flex flex-col justify-between overflow-hidden rounded-[18px] border border-slate-200/90 bg-[#F7F9FC] shadow-xs hover:shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-white"
              >
                {/* Image */}
                <div className="relative aspect-16/10 w-full overflow-hidden bg-slate-100">
                  <img
                    src={pkg.image}
                    alt={pkg.name}
                    width={600}
                    height={380}
                    className="size-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />

                  {/* Badge */}
                  <div className="absolute top-3 left-3">
                    <span className="rounded-full bg-white/95 px-3 py-1 text-[11px] font-bold text-[#071B36] shadow-xs backdrop-blur-xs">
                      {pkg.badge}
                    </span>
                  </div>

                  {/* Stars */}
                  <div className="absolute bottom-3 left-3 flex items-center gap-1 text-[#C9A227]">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="size-3.5 fill-[#C9A227]" />
                    ))}
                    <span className="text-[11px] font-bold text-white ml-1">Official</span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-lg font-bold text-[#071B36] group-hover:text-[#1455A0] transition-colors">
                      {pkg.name}
                    </h3>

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
                        <Building className="size-3.5 text-[#1455A0] shrink-0" />
                        <span className="truncate">{pkg.hotelCategory}</span>
                      </div>
                    </div>

                    {/* Key Inclusions Checklist */}
                    <div className="mt-5 pt-4 border-t border-slate-200/80">
                      <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-2">
                        Key Inclusions:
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
                  <div className="mt-6 pt-4 border-t border-slate-200/80 flex items-center gap-2">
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
                      className="inline-flex items-center justify-center rounded-lg border border-slate-200 bg-white p-2.5 text-slate-700 hover:bg-slate-100 hover:text-emerald-700 transition-colors"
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

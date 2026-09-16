import { useState } from "react";
import { Plane, Calendar, MapPin, Building2, Check, Star, ArrowRight, MessageCircle, Clock, ShieldCheck, Tag, Sparkles } from "lucide-react";
import { companyInfo } from "@/data/agencyData";

export interface TourPackage {
  id: string;
  destination: string;
  country: string;
  duration: string;
  badge: string;
  flightInfo: string;
  hotelCategory: string;
  scheduleType: string;
  image: string;
  priceHighlight: string;
  inclusions: string[];
}

const internationalTours: TourPackage[] = [
  {
    id: "tour-baku",
    destination: "Baku & Shahdag",
    country: "Azerbaijan",
    duration: "4 to 7 Days (Customizable)",
    badge: "Fast E-Visa • Direct Flights",
    flightInfo: "Direct AZAL & Connecting Flights from LHE / KHI / ISB",
    hotelCategory: "4★ & 5★ City Center (Nizami Street & Boulevard)",
    scheduleType: "Flexible Weekly Departures",
    image: "/hero-baku-international.jpg",
    priceHighlight: "Affordable Package Rates",
    inclusions: [
      "Confirmed Return Airfare with 23kg Baggage",
      "Express ASAN Official E-Visa in 3 Hours",
      "Flame Towers, Old City & Ateshgah Temple Tour",
      "Scenic Shahdag Mountain Cable Car Trip",
      "Private Airport & Inter-City Luxury Transfers",
    ],
  },
  {
    id: "tour-turkey",
    destination: "Istanbul & Cappadocia",
    country: "Turkey",
    duration: "5 to 10 Days (Customizable)",
    badge: "Bestselling Holiday Destination",
    flightInfo: "Turkish Airlines, Pegasus & Top Gulf Carriers",
    hotelCategory: "4★ & 5★ Sultanahmet, Taksim & Cave Suites",
    scheduleType: "Flexible Daily Departures",
    image: "/hero-turkey-istanbul.jpg",
    priceHighlight: "Special Family & Couple Fares",
    inclusions: [
      "Return Air Tickets with Meal & Baggage Allowance",
      "Complete Turkey Tourist Visa File Preparation",
      "Bosphorus Sunset Yacht Cruise & Hagia Sophia",
      "Cappadocia Hot Air Balloon & Valley Tour (Optional)",
      "Daily Buffet Breakfast & Private Deluxe Transfers",
    ],
  },
  {
    id: "tour-malaysia",
    destination: "Kuala Lumpur & Langkawi",
    country: "Malaysia",
    duration: "5 to 8 Days (Customizable)",
    badge: "Family & Honeymoon Special",
    flightInfo: "Direct & One-Stop Flights (Batik Air / PIA / Emirates)",
    hotelCategory: "4★ & 5★ Bukit Bintang & Beachfront Resorts",
    scheduleType: "Flexible Dates All Year Round",
    image: "/hero-malaysia-international.jpg",
    priceHighlight: "Budget-Friendly Luxury",
    inclusions: [
      "Flexible Date Airfare Booking with Seat Selection",
      "Malaysia E-Visa & Digital Arrival Card (MDAC)",
      "Petronas Twin Towers, Batu Caves & Genting Cable Car",
      "Langkawi Island Hopping & Mangrove Tour",
      "24/7 Pakistan & Ground Support with Private Van",
    ],
  },
];

export function InternationalToursSection() {
  const [selectedTour, setSelectedTour] = useState<string | null>(null);

  const handleBookTour = (tour: TourPackage) => {
    const quoteSection = document.getElementById("quote");
    if (quoteSection) {
      quoteSection.scrollIntoView({ behavior: "smooth" });
      const serviceSelect = document.getElementById("quote-service") as HTMLSelectElement | null;
      if (serviceSelect) {
        serviceSelect.value = "flights";
      }
      const messageField = document.getElementById("quote-message") as HTMLTextAreaElement | null;
      if (messageField) {
        messageField.value = `I am interested in air ticketing & tour package for ${tour.destination}, ${tour.country} with flexible schedule and affordable pricing. Please provide available dates and quotation.`;
      }
    }
  };

  const getWhatsAppTourLink = (tour: TourPackage) => {
    const text = encodeURIComponent(
      `Assalam-o-Alaikum, I am inquiring about air ticketing and tour package for ${tour.destination}, ${tour.country} with flexible travel dates and affordable rates. Please share flight options and quote.`
    );
    const cleanPhone = companyInfo.phone.replace(/[^0-9]/g, "");
    return `https://wa.me/${cleanPhone}?text=${text}`;
  };

  return (
    <section id="international-tours" className="bg-white py-16 sm:py-24 border-b border-slate-200/70 scroll-mt-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3.5 py-1 text-[11px] font-bold uppercase tracking-wider text-[#1455A0]">
              <Plane className="size-3 text-[#C9A227]" />
              <span>International Air Ticketing & Holidays</span>
            </div>

            <h2 className="mt-3 text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-[#071B36]">
              Visit Baku, Turkey & Malaysia
            </h2>

            <p className="mt-2 text-sm sm:text-base text-[#64748B] leading-relaxed">
              Plan your international vacations with guaranteed affordable airfares, flexible departure dates, complete visa processing, and handpicked luxury hotels.
            </p>
          </div>

          <div className="shrink-0 flex items-center gap-3">
            <a
              href="#flight-search"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#071B36] hover:text-[#1455A0] transition-colors"
            >
              <span>Search Flight Fares</span>
              <ArrowRight className="size-3.5" />
            </a>
          </div>
        </div>

        {/* Value Highlights Pill Bar */}
        <div className="mb-10 grid grid-cols-2 sm:grid-cols-4 gap-3 bg-[#F7F9FC] p-3 rounded-2xl border border-slate-200/80">
          <div className="flex items-center gap-2.5 px-3 py-2 bg-white rounded-xl shadow-xs border border-slate-100">
            <Tag className="size-4 text-[#C9A227] shrink-0" />
            <div className="text-xs">
              <span className="font-bold text-[#071B36] block">Affordable Prices</span>
              <span className="text-[11px] text-[#64748B]">Best flight rates guaranteed</span>
            </div>
          </div>
          <div className="flex items-center gap-2.5 px-3 py-2 bg-white rounded-xl shadow-xs border border-slate-100">
            <Calendar className="size-4 text-[#1455A0] shrink-0" />
            <div className="text-xs">
              <span className="font-bold text-[#071B36] block">Flexible Schedule</span>
              <span className="text-[11px] text-[#64748B]">Choose your travel dates</span>
            </div>
          </div>
          <div className="flex items-center gap-2.5 px-3 py-2 bg-white rounded-xl shadow-xs border border-slate-100">
            <ShieldCheck className="size-4 text-emerald-600 shrink-0" />
            <div className="text-xs">
              <span className="font-bold text-[#071B36] block">Visa Assistance</span>
              <span className="text-[11px] text-[#64748B]">Fast E-visa & file handling</span>
            </div>
          </div>
          <div className="flex items-center gap-2.5 px-3 py-2 bg-white rounded-xl shadow-xs border border-slate-100">
            <Sparkles className="size-4 text-[#C9A227] shrink-0" />
            <div className="text-xs">
              <span className="font-bold text-[#071B36] block">Complete Packages</span>
              <span className="text-[11px] text-[#64748B]">Hotels, tours & transfers</span>
            </div>
          </div>
        </div>

        {/* 3 Destination Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {internationalTours.map((tour) => {
            const isSelected = selectedTour === tour.id;
            return (
              <div
                key={tour.id}
                onClick={() => setSelectedTour(tour.id)}
                className={`group flex flex-col rounded-[18px] bg-white border transition-all duration-300 overflow-hidden cursor-pointer ${
                  isSelected
                    ? "border-[#1455A0] shadow-xl ring-2 ring-[#1455A0]/20"
                    : "border-slate-200/90 shadow-sm hover:shadow-xl hover:border-slate-300 hover:-translate-y-1"
                }`}
              >
                {/* Image Container */}
                <div className="relative h-56 w-full overflow-hidden bg-slate-900">
                  <img
                    src={tour.image}
                    alt={`${tour.destination}, ${tour.country}`}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#071B36]/90 via-[#071B36]/30 to-transparent" />

                  {/* Badge */}
                  <div className="absolute top-3.5 left-3.5">
                    <span className="inline-flex items-center gap-1 rounded-full bg-white/95 px-3 py-1 text-[10.5px] font-bold text-[#071B36] shadow-sm backdrop-blur-xs">
                      {tour.badge}
                    </span>
                  </div>

                  {/* Rating & Flexible badge */}
                  <div className="absolute top-3.5 right-3.5 flex items-center gap-1.5">
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#071B36]/80 border border-white/20 px-2.5 py-1 text-[10.5px] font-medium text-amber-400 backdrop-blur-xs">
                      <Star className="size-3 fill-amber-400" />
                      5.0
                    </span>
                  </div>

                  {/* Bottom Image Info */}
                  <div className="absolute bottom-3.5 left-3.5 right-3.5 text-white">
                    <span className="text-[11px] font-semibold text-amber-300 uppercase tracking-wider">
                      {tour.country}
                    </span>
                    <h3 className="text-xl font-extrabold text-white tracking-tight">
                      {tour.destination}
                    </h3>
                  </div>
                </div>

                {/* Card Body */}
                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  {/* Meta Items */}
                  <div className="space-y-2.5 pb-4 border-b border-slate-100">
                    <div className="flex items-center gap-2 text-xs font-semibold text-[#071B36]">
                      <Calendar className="size-3.5 text-[#1455A0] shrink-0" />
                      <span>{tour.duration}</span>
                    </div>

                    <div className="flex items-center gap-2 text-xs text-[#64748B]">
                      <Clock className="size-3.5 text-emerald-600 shrink-0" />
                      <span className="font-medium text-slate-700">{tour.scheduleType}</span>
                    </div>

                    <div className="flex items-center gap-2 text-xs text-[#64748B]">
                      <Plane className="size-3.5 text-[#C9A227] shrink-0" />
                      <span className="line-clamp-1">{tour.flightInfo}</span>
                    </div>

                    <div className="flex items-center gap-2 text-xs text-[#64748B]">
                      <Building2 className="size-3.5 text-[#1455A0] shrink-0" />
                      <span className="line-clamp-1">{tour.hotelCategory}</span>
                    </div>
                  </div>

                  {/* Inclusions List */}
                  <div className="pt-4 flex-1">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block mb-2.5">
                      Tour & Airfare Highlights
                    </span>
                    <ul className="space-y-2">
                      {tour.inclusions.map((inc, i) => (
                        <li key={i} className="flex items-start gap-2 text-xs text-slate-700 leading-snug">
                          <Check className="size-3.5 text-emerald-600 shrink-0 mt-0.5" />
                          <span>{inc}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Price Tag Banner */}
                  <div className="mt-5 p-2.5 bg-emerald-50/80 rounded-xl border border-emerald-100/80 flex items-center justify-between">
                    <div className="flex items-center gap-1.5 text-emerald-800 text-xs font-bold">
                      <Tag className="size-3.5 text-emerald-600" />
                      <span>{tour.priceHighlight}</span>
                    </div>
                    <span className="text-[11px] font-semibold text-emerald-700">Flexible Dates</span>
                  </div>

                  {/* Actions */}
                  <div className="mt-5 pt-4 border-t border-slate-100 grid grid-cols-2 gap-2">
                    <a
                      href={getWhatsAppTourLink(tour)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 px-3 py-2.5 text-xs font-bold text-white transition-colors shadow-xs"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <MessageCircle className="size-3.5" />
                      <span>WhatsApp</span>
                    </a>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleBookTour(tour);
                      }}
                      className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#071B36] hover:bg-[#1455A0] px-3 py-2.5 text-xs font-bold text-white transition-colors shadow-xs"
                    >
                      <span>Get Itinerary</span>
                      <ArrowRight className="size-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Global Flight Desk Banner */}
        <div className="mt-12 rounded-2xl bg-gradient-to-r from-[#071B36] via-[#0D2B52] to-[#1455A0] p-6 sm:p-8 text-white flex flex-col sm:flex-row items-center justify-between gap-6 shadow-md">
          <div className="max-w-xl text-center sm:text-left">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-[11px] font-semibold text-amber-300 backdrop-blur-xs mb-2">
              <Plane className="size-3" />
              <span>Worldwide Airline Ticketing Desk</span>
            </div>
            <h3 className="text-lg sm:text-xl font-extrabold tracking-tight">
              Looking for Air Tickets to Other International Destinations?
            </h3>
            <p className="mt-1.5 text-xs sm:text-sm text-slate-300 leading-relaxed">
              We issue tickets for 150+ airlines to Dubai, UK, USA, Europe, Canada, and Saudi Arabia with instant seat booking and flexible date change options.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0 w-full sm:w-auto">
            <a
              href={`https://wa.me/${companyInfo.phone.replace(/[^0-9]/g, "")}?text=${encodeURIComponent("Assalam-o-Alaikum, I need assistance booking an international flight ticket with affordable rates and flexible dates.")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-[#C9A227] hover:bg-[#b08d1f] px-5 py-3 text-xs font-extrabold text-[#071B36] transition-all shadow-md"
            >
              <MessageCircle className="size-4" />
              <span>Inquire Flight Fares</span>
            </a>

            <a
              href="#quote"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 px-4 py-3 text-xs font-bold text-white transition-all"
            >
              <span>Request Quote</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

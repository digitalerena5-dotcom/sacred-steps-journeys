import { useState, useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight, Sparkles, Clock, Calendar, CheckCircle2, MessageCircle, ArrowRight, Plane, Moon } from "lucide-react";
import { companyInfo } from "@/data/agencyData";

export interface PromoDeal {
  id: string;
  badge: string;
  badgeColor: string;
  title: string;
  duration: string;
  description: string;
  features: string[];
  price: string;
  oldPrice?: string;
  airlineNote: string;
  bgGradient: string;
  accentBorder: string;
}

const promoDeals: PromoDeal[] = [
  {
    id: "15-days-deal",
    badge: "🔥 Early Bird Offer • Save 15%",
    badgeColor: "bg-amber-500/10 text-amber-900 border-amber-300",
    title: "15 Days Executive Umrah Package",
    duration: "15 Days / 14 Nights",
    description: "Complete seamless pilgrimage featuring prime hotel accommodations within walking distance to Haramain and confirmed group flights.",
    features: [
      "8 Nights Makkah + 6 Nights Madinah",
      "Direct Flights (Saudia / PIA / Emirates)",
      "Daily Buffet Breakfast & Full Ziyarat",
      "Saudi Visa & Complete Ground Transfers"
    ],
    price: "PKR 265,000",
    oldPrice: "PKR 310,000",
    airlineNote: "Direct flights from Lahore, Karachi & Islamabad",
    bgGradient: "from-blue-50 via-white to-sky-50/70",
    accentBorder: "border-blue-300",
  },
  {
    id: "21-days-deal",
    badge: "⭐ Most Popular • Extended Stay",
    badgeColor: "bg-emerald-500/10 text-emerald-900 border-emerald-300",
    title: "21 Days Spiritual Journey Package",
    duration: "21 Days / 20 Nights",
    description: "Immerse yourself deeply in worship with an extended stay in Makkah & Madinah, Clock Tower hotel upgrade options, and guided religious tours.",
    features: [
      "12 Nights Makkah + 8 Nights Madinah",
      "Walking Distance Hotels near Haramain",
      "Luxury Air-Conditioned VIP Transport",
      "Full Guidance & Religious Ziyarat Tours"
    ],
    price: "PKR 345,000",
    oldPrice: "PKR 395,000",
    airlineNote: "Includes confirmed return flight & 24/7 staff",
    bgGradient: "from-sky-50 via-white to-blue-50/60",
    accentBorder: "border-blue-400",
  },
  {
    id: "custom-deal",
    badge: "✨ Tailor-Made For You & Family",
    badgeColor: "bg-indigo-500/10 text-indigo-900 border-indigo-300",
    title: "Customized Umrah & Family VIP Suites",
    duration: "Flexible Duration (Your Choice)",
    description: "Design every single detail of your sacred journey: select 5-star Haram-view suites, private GMC/Yukon luxury transit, and customized dates.",
    features: [
      "Choice of 3-Star, 4-Star, or 5-Star Clock Tower",
      "Private VIP Vehicles (GMC / HiAce / Sedan)",
      "Any Departure Date from Any Pakistani Airport",
      "Dedicated On-Ground Concierge in Makkah"
    ],
    price: "Customized Quote",
    oldPrice: "No Hidden Costs",
    airlineNote: "Tailored to your family size and personal budget",
    bgGradient: "from-amber-50/40 via-white to-sky-50/50",
    accentBorder: "border-amber-300",
  },
  {
    id: "group-flights-deal",
    badge: "✈️ Guaranteed Seat Allocations",
    badgeColor: "bg-blue-500/10 text-blue-900 border-blue-300",
    title: "Direct Flights & Group Ticketing Specials",
    duration: "Year-Round Departures",
    description: "Special contracted group flight inventory on Saudia, PIA, Turkish, Qatar, and Emirates with free baggage allowance and instant visa processing.",
    features: [
      "Confirmed PNR & Instant Ticket Issuance",
      "Karachi, Lahore, Islamabad, Multan & Peshawar",
      "Extra Baggage Allowance (2x23kg + Zamzam)",
      "Transit & Direct Flight Options Available"
    ],
    price: "Special Group Fares",
    oldPrice: "Call For Best Rate",
    airlineNote: "Exclusive agency group fare discounts",
    bgGradient: "from-slate-50 via-white to-blue-50/70",
    accentBorder: "border-blue-300",
  },
];

export function PromotionalAdCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? promoDeals.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev === promoDeals.length - 1 ? 0 : prev + 1));
  };

  useEffect(() => {
    if (!isPaused) {
      timerRef.current = setInterval(() => {
        nextSlide();
      }, 5500);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPaused]);

  const activeDeal = promoDeals[currentIndex];
  const whatsappUrl = `https://wa.me/${companyInfo.whatsapp.replace(/[^0-9]/g, "")}?text=${encodeURIComponent(
    `Assalam-o-Alaikum Navafly Travels, I am interested in the special offer: ${activeDeal.title} (${activeDeal.duration}). Please share full itinerary and price details.`
  )}`;

  return (
    <section
      id="special-deals"
      className="relative bg-gradient-to-b from-white via-sky-50/30 to-white py-12 sm:py-16 font-sans border-b border-slate-200 overflow-hidden"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-6 sm:mb-8">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-900 font-sans">
              <Sparkles className="size-3.5 text-amber-600 animate-pulse" />
              <span>Limited-Time Promotional Offers</span>
            </div>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#0c2340] sm:text-3xl lg:text-4xl">
              Featured Umrah &amp; Travel Specials
            </h2>
            <p className="mt-1 text-sm text-slate-600 sm:text-base">
              Handcrafted packages with exclusive discount pricing and guaranteed direct flight seats.
            </p>
          </div>

          {/* Carousel Arrows */}
          <div className="flex items-center gap-2 self-start sm:self-auto">
            <button
              onClick={prevSlide}
              aria-label="Previous promotional deal"
              className="flex size-10 items-center justify-center rounded-full border border-slate-300 bg-white text-slate-700 shadow-xs hover:bg-slate-50 hover:border-[#0c2340] hover:text-[#0c2340] transition-colors active:scale-95"
            >
              <ChevronLeft className="size-5" />
            </button>
            <button
              onClick={nextSlide}
              aria-label="Next promotional deal"
              className="flex size-10 items-center justify-center rounded-full border border-slate-300 bg-white text-slate-700 shadow-xs hover:bg-slate-50 hover:border-[#0c2340] hover:text-[#0c2340] transition-colors active:scale-95"
            >
              <ChevronRight className="size-5" />
            </button>
          </div>
        </div>

        {/* Carousel Ad Card Container */}
        <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-lg transition-all duration-300">
          <div
            className={`relative bg-gradient-to-br ${activeDeal.bgGradient} p-6 sm:p-8 lg:p-10 transition-all duration-500`}
          >
            {/* Top Row: Badge & Duration */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200/80 pb-4">
              <span
                className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1 text-xs font-bold tracking-wide shadow-2xs ${activeDeal.badgeColor}`}
              >
                {activeDeal.badge}
              </span>
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-600 bg-white/80 backdrop-blur-xs px-3 py-1 rounded-full border border-slate-200">
                <Calendar className="size-3.5 text-blue-600" />
                <span>{activeDeal.duration}</span>
              </div>
            </div>

            {/* Content Body */}
            <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
              {/* Left Column: Title, Description, Features */}
              <div className="lg:col-span-8">
                <h3 className="text-xl sm:text-2xl lg:text-3xl font-extrabold tracking-tight text-[#0c2340] font-sans">
                  {activeDeal.title}
                </h3>
                <p className="mt-2.5 text-sm sm:text-base text-slate-600 leading-relaxed font-sans">
                  {activeDeal.description}
                </p>

                {/* Key Features List */}
                <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {activeDeal.features.map((feat, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-2 rounded-lg bg-white/80 p-2.5 border border-slate-200/90 shadow-2xs text-xs font-medium text-slate-800"
                    >
                      <CheckCircle2 className="size-4 shrink-0 text-emerald-600" />
                      <span className="truncate">{feat}</span>
                    </div>
                  ))}
                </div>

                {/* Flight route note */}
                <div className="mt-4 flex items-center gap-2 text-xs text-slate-500 font-sans">
                  <Plane className="size-3.5 text-blue-600 shrink-0" />
                  <span>{activeDeal.airlineNote}</span>
                </div>
              </div>

              {/* Right Column: Pricing Box & Action CTAs */}
              <div className="lg:col-span-4 flex flex-col justify-center rounded-xl bg-white p-5 sm:p-6 border border-slate-200 shadow-md text-center">
                <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Exclusive Package Price
                </div>
                {activeDeal.oldPrice && (
                  <div className="mt-1 text-xs text-slate-400 line-through">
                    {activeDeal.oldPrice}
                  </div>
                )}
                <div className="mt-1 text-2xl sm:text-3xl font-black text-[#0c2340] font-sans tracking-tight">
                  {activeDeal.price}
                </div>
                <div className="text-[11px] text-slate-500 mt-0.5">
                  Per person (inclusive of taxes &amp; visa assistance)
                </div>

                {/* Action Buttons */}
                <div className="mt-5 flex flex-col gap-2.5 font-sans">
                  <a
                    href="#quote"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#0c2340] px-4 py-3 text-xs font-bold text-white shadow-xs hover:bg-[#07182d] active:scale-98 transition-all"
                  >
                    <span>Request Quotation</span>
                    <ArrowRight className="size-3.5" />
                  </a>

                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-emerald-300 bg-emerald-50 px-4 py-2.5 text-xs font-bold text-emerald-800 hover:bg-emerald-100 active:scale-98 transition-all"
                  >
                    <MessageCircle className="size-4 text-emerald-600" />
                    <span>WhatsApp Inquiry</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Slide Indicator Dots */}
            <div className="mt-6 sm:mt-8 flex items-center justify-center gap-2 pt-4 border-t border-slate-200/60">
              {promoDeals.map((deal, idx) => (
                <button
                  key={deal.id}
                  onClick={() => setCurrentIndex(idx)}
                  aria-label={`Go to slide ${idx + 1}: ${deal.title}`}
                  className={`h-2.5 rounded-full transition-all duration-300 ${
                    currentIndex === idx
                      ? "w-8 bg-[#0c2340]"
                      : "w-2.5 bg-slate-300 hover:bg-slate-400"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

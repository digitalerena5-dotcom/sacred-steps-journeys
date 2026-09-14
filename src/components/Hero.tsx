import { useState, useEffect } from "react";
import {
  CheckCircle2,
  ShieldCheck,
  Clock,
  Moon,
  Compass,
  Plane,
  Package,
  ArrowDown,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  Globe2,
  Ticket,
} from "lucide-react";

export interface HeroSlide {
  id: string;
  image: string;
  flag: string;
  shortName: string;
  icon: typeof Moon;
  country: string;
  destination: string;
  airportCodes: string;
  serviceBadge: string;
  title: string;
  subtitle: string;
  ticketingHighlights: string[];
  airlines: string;
  ctaText: string;
  ctaHref: string;
}

const heroSlides: HeroSlide[] = [
  {
    id: "makkah",
    image: "/hero-makkah-majestic.jpg",
    flag: "🇸🇦",
    shortName: "Makkah (Umrah)",
    icon: Moon,
    country: "Saudi Arabia",
    destination: "Makkah Al-Mukarramah • Masjid Al-Haram",
    airportCodes: "JED / MED",
    serviceBadge: "Sacred Pilgrimage & Group Ticketing",
    title: "Hajj & Umrah Pilgrimage Travel",
    subtitle: "Guaranteed group seats and direct flights to Jeddah & Madinah from Lahore, Karachi, Islamabad, Multan, and Peshawar. Verified hotels near the Holy Kaaba and comprehensive Saudi visa processing.",
    ticketingHighlights: [
      "Direct Flights via Saudia, PIA & flydubai",
      "Instant Umrah E-Visa Processing",
      "Special Group Baggage Allowance (Zamzam included)",
    ],
    airlines: "Saudia • PIA • flydubai • Emirates • Qatar Airways",
    ctaText: "Explore Umrah Packages",
    ctaHref: "#packages",
  },
  {
    id: "madinah",
    image: "/hero-madinah-majestic.jpg",
    flag: "🇸🇦",
    shortName: "Madinah Munawwarah",
    icon: Compass,
    country: "Saudi Arabia",
    destination: "Madinah Al-Munawwarah • Masjid An-Nabawi",
    airportCodes: "MED Direct Flights",
    serviceBadge: "Prophetic Blessings & Ground Logistics",
    title: "Madinah Direct Flights & Haramain Transit",
    subtitle: "Fly directly into Prince Mohammad Bin Abdulaziz Airport in Madinah or enjoy high-speed Haramain bullet train transfers from Makkah with seamless air-conditioned VIP ground transport.",
    ticketingHighlights: [
      "Madinah Direct Flight Allocations",
      "Luxury High-Speed Haramain Train Transfers",
      "Dedicated On-Ground Guides & Historical Ziyarat",
    ],
    airlines: "Saudia • PIA • Qatar Airways • Turkish Airlines",
    ctaText: "Book Madinah Pilgrimage",
    ctaHref: "#packages",
  },
  {
    id: "dubai",
    image: "/hero-dubai-international.jpg",
    flag: "🇦🇪",
    shortName: "Dubai & UAE",
    icon: Plane,
    country: "United Arab Emirates",
    destination: "Dubai Downtown & Abu Dhabi International",
    airportCodes: "DXB / AUH / SHJ",
    serviceBadge: "International Tourism & Corporate Ticketing",
    title: "Dubai International Flights & Fast-Track Visa",
    subtitle: "Daily flights connecting Pakistan to Dubai, Abu Dhabi, and Sharjah with guaranteed lowest commercial airfares, instant 30/60 days tourist visa issuance, and premium holiday packages.",
    ticketingHighlights: [
      "Multiple Daily Flights from LHE, KHI, ISB, PEW & MUX",
      "Fast 30 & 60 Days UAE Tourist E-Visa Processing",
      "Corporate Group Fares & Luxury Hotel Bookings",
    ],
    airlines: "Emirates • flydubai • Airblue • SereneAir • PIA",
    ctaText: "Inquire Dubai Ticketing",
    ctaHref: "#quote",
  },
  {
    id: "turkey",
    image: "/hero-turkey-istanbul.jpg",
    flag: "🇹🇷",
    shortName: "Turkey & Istanbul",
    icon: Globe2,
    country: "Turkey",
    destination: "Istanbul, Bosphorus & Cappadocia",
    airportCodes: "IST / SAW",
    serviceBadge: "Eurasia Gateway & Leisure Ticketing",
    title: "Turkey Flights & Complete Tourist Visa Support",
    subtitle: "Experience the historic grandeur of Istanbul, Cappadocia, and Antalya with discounted Turkish Airlines flight bookings, complete visa documentation support, and customized tour itineraries.",
    ticketingHighlights: [
      "Turkish Airlines Direct & Transit Connections",
      "Full Tourist Visa File Preparation & Appointment Assistance",
      "Bosphorus Cruises, Guided Tours & Hotel Stays",
    ],
    airlines: "Turkish Airlines • Pegasus • Qatar Airways • Emirates",
    ctaText: "Book Turkey Flights & Visa",
    ctaHref: "#quote",
  },
  {
    id: "baku",
    image: "/hero-baku-international.jpg",
    flag: "🇦🇿",
    shortName: "Baku & Worldwide",
    icon: Ticket,
    country: "Azerbaijan & Worldwide",
    destination: "Baku Flame Towers & Worldwide Flight Hubs",
    airportCodes: "GYD / LHR / JFK / Worldwide",
    serviceBadge: "Worldwide Airline Ticketing & E-Visa",
    title: "Baku Holidays & Global International Ticketing",
    subtitle: "Quick 3-hour direct flights to Baku via Azerbaijan Airlines (AZAL) plus worldwide international ticketing to the UK, Europe, USA, and Far East with instant PNR generation and transparent fares.",
    ticketingHighlights: [
      "3-Hour Direct Flights to Baku from Pakistan",
      "Official 3-Hour Fast-Track ASAN E-Visa",
      "Global Commercial Ticketing to UK, Europe & Worldwide",
    ],
    airlines: "AZAL • British Airways • Qatar Airways • Saudia • KLM",
    ctaText: "Inquire Worldwide Flights",
    ctaHref: "#quote",
  },
];

export function Hero() {
  const [activeSlide, setActiveSlide] = useState(0);

  const prevSlide = () => {
    setActiveSlide((prev) => (prev === 0 ? heroSlides.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setActiveSlide((prev) => (prev + 1) % heroSlides.length);
  };

  // Auto-advance continuously every 3 seconds without stopping or requiring clicks
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % heroSlides.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  const current = heroSlides[activeSlide];

  const quickJumpButtons = [
    {
      title: "Umrah Packages",
      subtitle: "Verified Haram Hotels",
      icon: Moon,
      href: "#packages",
      badge: "Year-Round",
    },
    {
      title: "Hajj Packages",
      subtitle: "Season 2026/2027",
      icon: Compass,
      href: "#hajj-umrah",
      badge: "Official Quota",
    },
    {
      title: "International Flights",
      subtitle: "All Major Airlines",
      icon: Plane,
      href: "#airlines",
      badge: "Group Fares",
    },
    {
      title: "All Packages",
      subtitle: "Explore Itineraries",
      icon: Package,
      href: "#packages",
      badge: "Full Inclusions",
    },
  ];

  return (
    <section
      id="top"
      className="relative isolate overflow-hidden bg-slate-100 pt-20 sm:pt-24 lg:pt-28 border-b border-slate-200"
    >
      {/* 5 Banner Images in an Authentic Sliding Carousel Track (Slides Every 3 Seconds) */}
      <div className="absolute inset-0 size-full overflow-hidden pointer-events-none">
        <div
          className="flex size-full transition-transform duration-700 ease-in-out"
          style={{ transform: `translateX(-${activeSlide * 100}%)` }}
        >
          {heroSlides.map((slide) => (
            <div key={slide.id} className="relative min-w-full h-full shrink-0">
              <img
                src={slide.image}
                alt={`${slide.country} - ${slide.destination}`}
                width={1920}
                height={1080}
                fetchPriority="high"
                className="size-full object-cover object-center"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Luminous Light Gradient Overlays for Supreme UI/UX Legibility */}
      <div
        className="absolute inset-0 bg-gradient-to-r from-white via-white/95 to-white/40 lg:from-white lg:via-white/85 lg:to-transparent/20 pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-b from-white/70 via-transparent to-white/95 pointer-events-none"
        aria-hidden="true"
      />

      {/* Main Container */}
      <div className="relative mx-auto flex min-h-[75vh] max-w-7xl flex-col justify-center px-4 py-8 sm:px-6 sm:py-12 lg:px-8 lg:py-16">
        {/* Country Quick Selector Bar & Controls */}
        <div className="mb-4 sm:mb-6 flex items-center justify-between gap-3 flex-wrap">
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 scrollbar-none">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 mr-1 hidden sm:inline">
              Destinations:
            </span>
            {heroSlides.map((slide, idx) => {
              const Icon = slide.icon;
              return (
                <button
                  key={slide.id}
                  onClick={() => setActiveSlide(idx)}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold transition-all shrink-0 ${
                    activeSlide === idx
                      ? "bg-[#0c2340] text-white shadow-sm ring-2 ring-blue-400/40"
                      : "bg-white/95 text-slate-700 hover:bg-slate-100 border border-slate-200"
                  }`}
                >
                  <Icon className={`size-3.5 shrink-0 ${activeSlide === idx ? "text-sky-300" : "text-blue-600"}`} />
                  <span>{slide.shortName}</span>
                </button>
              );
            })}
          </div>

          {/* Carousel Arrows */}
          <div className="flex items-center gap-1.5 ml-auto">
            <button
              onClick={prevSlide}
              aria-label="Previous destination banner"
              className="flex size-8 sm:size-9 items-center justify-center rounded-full border border-slate-300 bg-white/90 text-slate-700 shadow-xs hover:bg-[#0c2340] hover:text-white hover:border-[#0c2340] transition-colors active:scale-95"
            >
              <ChevronLeft className="size-4" />
            </button>
            <button
              onClick={nextSlide}
              aria-label="Next destination banner"
              className="flex size-8 sm:size-9 items-center justify-center rounded-full border border-slate-300 bg-white/90 text-slate-700 shadow-xs hover:bg-[#0c2340] hover:text-white hover:border-[#0c2340] transition-colors active:scale-95"
            >
              <ChevronRight className="size-4" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Column: Dynamic Service Highlights */}
          <div className="lg:col-span-8 max-w-2xl">
            <div className="rounded-2xl bg-white/70 sm:bg-white/60 lg:bg-transparent backdrop-blur-xs lg:backdrop-blur-none p-4 sm:p-6 lg:p-0 border border-white/60 lg:border-none shadow-sm lg:shadow-none">
              {/* Service & Regulatory Badge */}
              <div className="flex flex-wrap items-center gap-2">
                <div className="inline-flex items-center gap-1.5 rounded-full border border-blue-300 bg-white/95 px-3 py-1 text-[11px] sm:text-xs font-semibold text-[#0c2340] shadow-xs">
                  <ShieldCheck className="size-3.5 shrink-0 text-blue-600" />
                  <span>MORA &amp; Saudi Nusuk Aligned • Pakistan</span>
                </div>
                <div className="inline-flex items-center gap-1 rounded-full border border-sky-200 bg-sky-50 px-2.5 py-0.5 text-[11px] font-bold text-sky-800">
                  <Ticket className="size-3 text-sky-600" />
                  <span>{current.serviceBadge}</span>
                </div>
              </div>

              {/* Dynamic Slide Headline */}
              <h1 className="mt-3.5 sm:mt-4 font-sans text-2xl font-black tracking-tight text-[#0c2340] sm:text-4xl lg:text-5xl leading-snug sm:leading-tight transition-all duration-500">
                {current.title}
              </h1>

              {/* Dynamic Slide Subtitle */}
              <p className="mt-3 text-sm leading-relaxed text-slate-700 sm:mt-4 sm:text-base font-sans font-normal transition-all duration-500">
                {current.subtitle}
              </p>

              {/* International Ticketing Highlights for Current Country */}
              <div className="mt-4 sm:mt-5 grid grid-cols-1 sm:grid-cols-2 gap-2 font-sans transition-all duration-500">
                {current.ticketingHighlights.map((feat, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-2 rounded-md bg-white/90 p-2 border border-slate-200/90 shadow-2xs text-xs font-medium text-slate-800"
                  >
                    <CheckCircle2 className="size-3.5 shrink-0 text-emerald-600" />
                    <span className="truncate">{feat}</span>
                  </div>
                ))}
              </div>

              {/* Airlines Serving Route */}
              <div className="mt-3 flex items-center gap-2 text-xs text-slate-600 font-sans">
                <Plane className="size-3.5 text-blue-600 shrink-0" />
                <span className="font-semibold text-slate-800">Serving Airlines:</span>
                <span className="truncate text-slate-600">{current.airlines}</span>
              </div>

              {/* Primary Action Buttons */}
              <div className="mt-5 sm:mt-6 flex flex-col gap-3 sm:flex-row sm:items-center font-sans">
                <a
                  href={current.ctaHref}
                  className="inline-flex w-full sm:w-auto items-center justify-center rounded-sm bg-[#0c2340] px-6 py-3.5 text-center text-sm font-bold text-white shadow-md active:bg-[#07182d] hover:bg-[#07182d] hover:shadow-lg transition-all"
                >
                  {current.ctaText}
                </a>

                <a
                  href="#quote"
                  className="inline-flex w-full sm:w-auto items-center justify-center rounded-sm border-2 border-[#0c2340] bg-white/90 backdrop-blur-xs px-6 py-3.5 text-center text-sm font-bold text-[#0c2340] hover:bg-white hover:border-blue-700 hover:text-blue-700 shadow-xs active:bg-slate-100 transition-all"
                >
                  Get Instant Airfare Quote
                </a>
              </div>

              {/* Quick Category Jump Buttons */}
              <div className="mt-6 sm:mt-8 font-sans">
                <div className="flex items-center gap-2 text-[11px] sm:text-xs font-bold uppercase tracking-wider text-blue-800">
                  <span>Quick Access Sections</span>
                  <ArrowDown className="size-3.5 animate-bounce text-blue-600" />
                </div>

                <div className="mt-2.5 grid grid-cols-2 gap-2 sm:grid-cols-4 sm:gap-2.5">
                  {quickJumpButtons.map((btn) => {
                    const Icon = btn.icon;
                    return (
                      <a
                        key={btn.title}
                        href={btn.href}
                        className="group relative flex flex-col justify-between rounded-lg border border-slate-200/90 bg-white/90 backdrop-blur-xs p-2.5 text-left shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0c2340] hover:shadow-md active:scale-98"
                      >
                        <div className="flex items-center justify-between gap-1">
                          <div className="flex size-7 shrink-0 items-center justify-center rounded-full bg-[#0c2340]/10 text-[#0c2340] group-hover:bg-[#0c2340] group-hover:text-white transition-colors">
                            <Icon className="size-3.5" />
                          </div>
                          <span className="text-[8px] sm:text-[9px] font-semibold uppercase tracking-wider text-blue-700 bg-blue-50 px-1.5 py-0.5 rounded-sm truncate">
                            {btn.badge}
                          </span>
                        </div>

                        <div className="mt-2">
                          <span className="block text-xs font-bold text-[#0c2340] group-hover:text-blue-700 transition-colors sm:text-sm">
                            {btn.title}
                          </span>
                          <span className="block text-[10px] text-slate-500 truncate">
                            {btn.subtitle}
                          </span>
                        </div>
                      </a>
                    );
                  })}
                </div>
              </div>

              {/* Trust points */}
              <div className="mt-5 sm:mt-6 grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-3 gap-2 border-t border-slate-200/80 pt-3.5 sm:pt-4 font-sans">
                <div className="flex items-center gap-2 text-xs font-semibold text-slate-800">
                  <CheckCircle2 className="size-4 shrink-0 text-emerald-600" />
                  <span>Verified Hotels &amp; Visas</span>
                </div>
                <div className="flex items-center gap-2 text-xs font-semibold text-slate-800">
                  <CheckCircle2 className="size-4 shrink-0 text-emerald-600" />
                  <span>Direct Group Flights</span>
                </div>
                <div className="flex items-center gap-2 text-xs font-semibold text-slate-800">
                  <Clock className="size-4 shrink-0 text-blue-600" />
                  <span>24/7 Ticketing Desk</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Dynamic Floating Destination Card & 3-Second Active Progress Indicator */}
          <div className="lg:col-span-4 flex flex-col items-start lg:items-end justify-end mt-4 lg:mt-0">
            <div className="rounded-xl border border-white/80 bg-white/95 backdrop-blur-md p-4 sm:p-5 shadow-xl text-left w-full max-w-sm transition-all duration-300">
              <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-2.5">
                <div className="flex items-center gap-2 text-xs font-bold text-blue-900">
                  <div className="flex size-6 items-center justify-center rounded-full bg-[#0c2340]/10 text-[#0c2340]">
                    <current.icon className="size-3.5" />
                  </div>
                  <span>{current.country}</span>
                </div>
                <span className="rounded-full bg-blue-50 px-2 py-0.5 text-[10px] font-bold text-blue-800 border border-blue-200">
                  {current.airportCodes}
                </span>
              </div>

              <div className="mt-3">
                <p className="text-sm font-black text-[#0c2340] leading-tight">
                  {current.destination}
                </p>
                <div className="mt-2 flex items-center gap-1.5 text-xs text-slate-600">
                  <Globe2 className="size-3.5 text-blue-600 shrink-0" />
                  <span>Departures from LHE, KHI, ISB, MUX &amp; PEW</span>
                </div>
              </div>

              {/* 3-Second Progress Bar Line */}
              <div className="mt-3 w-full bg-slate-100 h-1 rounded-full overflow-hidden">
                <div
                  key={activeSlide}
                  className="h-full bg-blue-600 rounded-full animate-pulse transition-all"
                  style={{ width: "100%" }}
                />
              </div>

              {/* Slide Progress Dots & Switchers */}
              <div className="mt-3 pt-2.5 border-t border-slate-200 flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5">
                  {heroSlides.map((s, idx) => (
                    <button
                      key={s.id}
                      onClick={() => setActiveSlide(idx)}
                      aria-label={`View ${s.country} banner`}
                      className={`h-2 rounded-full transition-all duration-300 ${
                        activeSlide === idx
                          ? "w-7 bg-[#0c2340]"
                          : "w-2 bg-slate-300 hover:bg-slate-400"
                      }`}
                    />
                  ))}
                </div>
                <span className="text-[11px] font-bold text-blue-800 flex items-center gap-1">
                  <Sparkles className="size-3 text-amber-500" />
                  <span>{activeSlide + 1} of 5 (3s)</span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

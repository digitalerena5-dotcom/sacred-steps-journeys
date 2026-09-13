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
  MapPin,
  Sparkles,
} from "lucide-react";

interface HeroSlide {
  image: string;
  location: string;
  label: string;
  tagline: string;
}

const heroSlides: HeroSlide[] = [
  {
    image: "/hero-makkah-majestic.jpg",
    location: "Makkah Al-Mukarramah",
    label: "Masjid Al-Haram & The Holy Kaaba",
    tagline: "Sacred Spiritual Center of Islam",
  },
  {
    image: "/hero-madinah-majestic.jpg",
    location: "Madinah Al-Munawwarah",
    label: "Masjid An-Nabawi & The Green Dome",
    tagline: "The City of Peace & Prophetic Blessings",
  },
];

export function Hero() {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % heroSlides.length);
    }, 6500);
    return () => clearInterval(timer);
  }, []);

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
    <section id="top" className="relative isolate overflow-hidden bg-slate-100 pt-24 sm:pt-28 lg:pt-32 border-b border-slate-200">
      {/* Dynamic Background Image Slider with Smooth Crossfade */}
      <div className="absolute inset-0 size-full overflow-hidden pointer-events-none">
        {heroSlides.map((slide, idx) => (
          <div
            key={slide.image}
            className={`absolute inset-0 size-full transition-opacity duration-1000 ease-in-out ${
              activeSlide === idx ? "opacity-100 z-0" : "opacity-0 z-[-1]"
            }`}
          >
            <img
              src={slide.image}
              alt={`${slide.location} - ${slide.label}`}
              width={1920}
              height={1080}
              fetchPriority={idx === 0 ? "high" : "low"}
              className="size-full object-cover object-center scale-100 transition-transform duration-10000 ease-out"
            />
          </div>
        ))}
      </div>

      {/* Luminous Gradient Overlays for High Legibility & Visible Artwork */}
      {/* Desktop side gradient: transparent on the right so mosque visuals shine brightly */}
      <div
        className="absolute inset-0 bg-gradient-to-r from-white via-white/90 to-white/40 lg:from-white lg:via-white/85 lg:to-transparent/20"
        aria-hidden="true"
      />
      {/* Subtle top & bottom blending gradients */}
      <div
        className="absolute inset-0 bg-gradient-to-b from-white/70 via-transparent to-white/95"
        aria-hidden="true"
      />

      <div className="relative mx-auto flex min-h-[72vh] max-w-7xl flex-col justify-center px-4 py-8 sm:px-6 sm:py-12 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Column: Main Hero Messaging & Actions */}
          <div className="lg:col-span-8 max-w-2xl">
            {/* Glassmorphism backing container for mobile/tablet to ensure crisp contrast */}
            <div className="rounded-2xl bg-white/70 sm:bg-white/50 lg:bg-transparent backdrop-blur-xs lg:backdrop-blur-none p-4 sm:p-6 lg:p-0 border border-white/60 lg:border-none shadow-sm lg:shadow-none">
              {/* Regulatory Accreditation Badge */}
              <div className="inline-flex items-center gap-1.5 rounded-full border border-blue-300 bg-white/95 px-3 py-1 text-[11px] sm:text-xs font-semibold text-[#0c2340] shadow-xs">
                <ShieldCheck className="size-3.5 shrink-0 text-blue-600" />
                <span className="truncate">MORA &amp; Saudi Nusuk Aligned • Pakistan</span>
              </div>

              <h1 className="mt-3.5 sm:mt-4 font-sans text-2xl font-black tracking-tight text-[#0c2340] sm:text-4xl lg:text-5xl xl:text-6xl leading-snug sm:leading-tight">
                Your Trusted Partner for Hajj &amp; Umrah Pilgrimage
              </h1>

              <p className="mt-3 text-sm leading-relaxed text-slate-700 sm:mt-4 sm:text-base lg:text-lg font-sans font-normal">
                Complete travel arrangements for Hajj and Umrah: verified hotels close to the Haramain, confirmed group flights on all major airlines, luxury transfers, and dedicated spiritual guidance.
              </p>

              {/* Primary Action Buttons */}
              <div className="mt-5 sm:mt-7 flex flex-col gap-3 sm:flex-row sm:items-center font-sans">
                <a
                  href="#packages"
                  className="inline-flex w-full sm:w-auto items-center justify-center rounded-sm bg-[#0c2340] px-6 py-3.5 text-center text-sm font-bold text-white shadow-md active:bg-[#07182d] hover:bg-[#07182d] hover:shadow-lg transition-all"
                >
                  Explore Packages
                </a>

                <a
                  href="#quote"
                  className="inline-flex w-full sm:w-auto items-center justify-center rounded-sm border-2 border-[#0c2340] bg-white/90 backdrop-blur-xs px-6 py-3.5 text-center text-sm font-bold text-[#0c2340] hover:bg-white hover:border-blue-700 hover:text-blue-700 shadow-xs active:bg-slate-100 transition-all"
                >
                  Get Free Consultation
                </a>
              </div>

              {/* Quick Category Jump Buttons */}
              <div className="mt-7 sm:mt-9 font-sans">
                <div className="flex items-center gap-2 text-[11px] sm:text-xs font-bold uppercase tracking-wider text-blue-800">
                  <span>Quick Access Sections</span>
                  <ArrowDown className="size-3.5 animate-bounce text-blue-600" />
                </div>

                <div className="mt-2.5 grid grid-cols-2 gap-2 sm:grid-cols-4 sm:gap-3">
                  {quickJumpButtons.map((btn) => {
                    const Icon = btn.icon;
                    return (
                      <a
                        key={btn.title}
                        href={btn.href}
                        className="group relative flex flex-col justify-between rounded-lg border border-slate-200/90 bg-white/90 backdrop-blur-xs p-3 text-left shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0c2340] hover:shadow-md active:scale-98"
                      >
                        <div className="flex items-center justify-between gap-1">
                          <div className="flex size-7 sm:size-8 shrink-0 items-center justify-center rounded-full bg-[#0c2340]/10 text-[#0c2340] group-hover:bg-[#0c2340] group-hover:text-white transition-colors">
                            <Icon className="size-3.5 sm:size-4" />
                          </div>
                          <span className="text-[8px] sm:text-[9px] font-semibold uppercase tracking-wider text-blue-700 bg-blue-50 px-1.5 py-0.5 rounded-sm truncate">
                            {btn.badge}
                          </span>
                        </div>

                        <div className="mt-2 sm:mt-2.5">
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
                  <span>Verified Haram Hotels</span>
                </div>
                <div className="flex items-center gap-2 text-xs font-semibold text-slate-800">
                  <CheckCircle2 className="size-4 shrink-0 text-emerald-600" />
                  <span>Direct Group Flights</span>
                </div>
                <div className="flex items-center gap-2 text-xs font-semibold text-slate-800">
                  <Clock className="size-4 shrink-0 text-blue-600" />
                  <span>24/7 On-Ground Support</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column (Desktop & Tablet): Dynamic Sacred Location Badge & Switcher */}
          <div className="lg:col-span-4 flex flex-col items-start lg:items-end justify-end mt-4 lg:mt-0">
            <div className="rounded-xl border border-white/80 bg-white/90 backdrop-blur-md p-3.5 sm:p-4 shadow-xl text-left max-w-xs transition-all duration-300">
              <div className="flex items-center gap-1.5 text-xs font-bold text-blue-900">
                <MapPin className="size-3.5 text-red-500 shrink-0" />
                <span>{heroSlides[activeSlide].location}</span>
              </div>
              <p className="mt-1 text-sm font-black text-[#0c2340]">
                {heroSlides[activeSlide].label}
              </p>
              <p className="text-[11px] text-slate-500 mt-0.5">
                {heroSlides[activeSlide].tagline}
              </p>

              {/* Slide Switchers / Thumb Indicators */}
              <div className="mt-3 pt-2.5 border-t border-slate-200 flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5">
                  {heroSlides.map((s, idx) => (
                    <button
                      key={s.image}
                      onClick={() => setActiveSlide(idx)}
                      aria-label={`View ${s.location}`}
                      className={`h-2 rounded-full transition-all duration-300 ${
                        activeSlide === idx
                          ? "w-6 bg-[#0c2340]"
                          : "w-2 bg-slate-300 hover:bg-slate-400"
                      }`}
                    />
                  ))}
                </div>
                <span className="text-[10px] font-semibold text-blue-800 flex items-center gap-1">
                  <Sparkles className="size-3 text-amber-500" />
                  <span>Live Views</span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

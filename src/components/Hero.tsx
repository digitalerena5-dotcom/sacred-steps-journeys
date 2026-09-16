import { ShieldCheck, ArrowRight, Plane } from "lucide-react";
import { FlightSearch } from "./FlightSearch";

export function Hero() {
  return (
    <section
      id="top"
      className="relative isolate overflow-hidden bg-slate-100 pt-28 sm:pt-32 lg:pt-36 pb-12 sm:pb-16 border-b border-slate-200/80"
    >
      {/* Cinematic Background Visual: Grand Mosque Makkah & Holy Kaaba with subtle gradient */}
      <div className="absolute inset-0 size-full overflow-hidden pointer-events-none">
        <img
          src="/hero-makkah-majestic.jpg"
          alt="Masjid al-Haram and the Holy Kaaba in Makkah"
          width={1920}
          height={1080}
          fetchPriority="high"
          className="size-full object-cover object-center scale-100 transition-transform duration-10000 ease-out"
        />
      </div>

      {/* Luminous Light Gradient Overlays for Supreme UI/UX Readability & Elegance */}
      <div
        className="absolute inset-0 bg-gradient-to-r from-white via-white/95 to-white/45 lg:from-white lg:via-white/90 lg:to-transparent/30 pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-b from-white/70 via-transparent to-white/95 pointer-events-none"
        aria-hidden="true"
      />

      {/* Main Container */}
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl py-6 sm:py-8 lg:py-10">
          {/* Small Eyebrow */}
          <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/95 px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-[#071B36] shadow-xs">
            <span className="size-1.5 rounded-full bg-[#C9A227]" />
            <span>HAJJ • UMRAH • AIR TICKETING</span>
          </div>

          {/* Main Headline */}
          <h1 className="mt-4 font-sans text-3xl font-extrabold tracking-tight text-[#071B36] sm:text-4xl lg:text-5xl xl:text-6xl leading-[1.15] sm:leading-[1.15]">
            Your Journey to the Holy Lands,{" "}
            <span className="text-[#1455A0] block sm:inline">Planned With Confidence.</span>
          </h1>

          {/* Supporting Text */}
          <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base lg:text-lg font-sans font-normal max-w-xl">
            Premium Hajj and Umrah packages, international air tickets, hotels, visas and complete travel assistance — all from one trusted travel partner.
          </p>

          {/* Primary & Secondary CTAs (Maximum 2 buttons) */}
          <div className="mt-6 sm:mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <a
              href="#packages"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#071B36] px-6 py-3.5 text-center text-xs sm:text-sm font-bold text-white shadow-md hover:bg-[#1455A0] active:scale-98 transition-all"
            >
              <span>Explore Packages</span>
              <ArrowRight className="size-4" />
            </a>

            <a
              href="#flight-search"
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#071B36] bg-white/90 px-6 py-3.5 text-center text-xs sm:text-sm font-bold text-[#071B36] hover:bg-slate-50 hover:border-[#1455A0] hover:text-[#1455A0] shadow-xs active:scale-98 transition-all"
            >
              <Plane className="size-4 text-[#1455A0]" />
              <span>Book a Flight</span>
            </a>
          </div>

          {/* Subtle Trust Indicators */}
          <div className="mt-6 flex items-center gap-4 text-xs font-semibold text-slate-600">
            <div className="flex items-center gap-1.5">
              <ShieldCheck className="size-4 text-[#1455A0]" />
              <span>MORA &amp; Nusuk Certified</span>
            </div>
            <span className="text-slate-300">•</span>
            <span>All Major Airline Tickets</span>
            <span className="text-slate-300">•</span>
            <span>24/7 On-Ground Support</span>
          </div>
        </div>

        {/* Floating Flight Search & Ticketing Engine */}
        <div className="mt-4 sm:mt-6">
          <FlightSearch />
        </div>
      </div>
    </section>
  );
}

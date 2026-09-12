import {
  CheckCircle2,
  ShieldCheck,
  Clock,
  Moon,
  Compass,
  Plane,
  Package,
  ArrowDown,
} from "lucide-react";

export function Hero() {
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
    <section id="top" className="relative isolate overflow-hidden bg-[#0c2340] pt-28 sm:pt-36">
      {/* Background international travel & flight services image */}
      <img
        src="https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=2000&q=85"
        alt="International commercial flight soaring over clouds, representing worldwide travel and pilgrimage services"
        width={1920}
        height={1080}
        fetchPriority="high"
        className="absolute inset-0 size-full object-cover object-center"
      />
      {/* Deep brand overlay for contrast and legibility */}
      <div className="absolute inset-0 bg-[#0c2340]/85" aria-hidden="true" />

      <div className="relative mx-auto flex min-h-[75vh] max-w-7xl flex-col justify-center px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="max-w-3xl">
          {/* Regulatory Accreditation Badge */}
          <div className="inline-flex items-center gap-2 rounded-full border border-sky-400/30 bg-[#0c2340]/80 px-3.5 py-1 text-xs font-medium text-sky-300 backdrop-blur-xs">
            <ShieldCheck className="size-3.5 text-sky-400" />
            <span>MORA &amp; Saudi Nusuk Aligned Pilgrimage Services • Pakistan</span>
          </div>

          <h1 className="mt-4 font-serif text-3xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl sm:leading-tight">
            Your Trusted Partner for Hajj &amp; Umrah Pilgrimage
          </h1>

          <p className="mt-5 text-base leading-relaxed text-slate-200 sm:text-lg lg:text-xl">
            Complete travel arrangements for Hajj and Umrah: verified hotels close to the Haramain, confirmed group flights, luxury transfers, and dedicated spiritual guidance.
          </p>

          {/* Primary Action Buttons */}
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href="#packages"
              className="inline-flex items-center justify-center rounded-sm bg-blue-600 px-7 py-3.5 text-center text-sm font-bold text-white shadow-md hover:bg-blue-700 transition-colors"
            >
              Explore Packages
            </a>

            <a
              href="#quote"
              className="inline-flex items-center justify-center rounded-sm border-2 border-white/80 bg-white/10 px-7 py-3.5 text-center text-sm font-bold text-white hover:bg-white hover:text-[#0c2340] transition-colors"
            >
              Get Free Consultation
            </a>
          </div>

          {/* Quick Category Jump Buttons */}
          <div className="mt-10">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-sky-300">
              <span>Quick Access Sections</span>
              <ArrowDown className="size-3.5 animate-bounce text-sky-400" />
            </div>

            <div className="mt-3.5 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {quickJumpButtons.map((btn) => {
                const Icon = btn.icon;
                return (
                  <a
                    key={btn.title}
                    href={btn.href}
                    className="group relative flex flex-col justify-between rounded-sm border border-white/20 bg-white/10 p-3.5 text-left backdrop-blur-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-sky-400 hover:bg-white/15 active:scale-98"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex size-8 items-center justify-center rounded-full bg-blue-500/20 text-sky-300 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                        <Icon className="size-4" />
                      </div>
                      <span className="text-[9px] font-semibold uppercase tracking-wider text-sky-300">
                        {btn.badge}
                      </span>
                    </div>

                    <div className="mt-3">
                      <span className="block text-xs sm:text-sm font-bold text-white group-hover:text-sky-200 transition-colors">
                        {btn.title}
                      </span>
                      <span className="block text-[10px] text-slate-300">
                        {btn.subtitle}
                      </span>
                    </div>
                  </a>
                );
              })}
            </div>
          </div>

          {/* Trust points */}
          <div className="mt-8 grid grid-cols-2 gap-3 border-t border-white/15 pt-5 sm:grid-cols-3">
            <div className="flex items-center gap-2 text-xs font-medium text-slate-200 sm:text-sm">
              <CheckCircle2 className="size-4 shrink-0 text-sky-400" />
              <span>Verified Haram Hotels</span>
            </div>
            <div className="flex items-center gap-2 text-xs font-medium text-slate-200 sm:text-sm">
              <CheckCircle2 className="size-4 shrink-0 text-sky-400" />
              <span>Direct Group Flights</span>
            </div>
            <div className="flex items-center gap-2 text-xs font-medium text-slate-200 sm:text-sm">
              <Clock className="size-4 shrink-0 text-sky-400" />
              <span>24/7 On-Ground Support</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

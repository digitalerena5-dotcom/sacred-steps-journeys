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
    <section id="top" className="relative isolate overflow-hidden bg-gradient-to-b from-sky-50/70 via-white to-slate-50 pt-28 sm:pt-36 border-b border-slate-200">
      {/* Background international travel image with light translucent effect */}
      <img
        src="https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=2000&q=85"
        alt="International commercial flight soaring over clouds, representing worldwide travel and pilgrimage services"
        width={1920}
        height={1080}
        fetchPriority="high"
        className="absolute inset-0 size-full object-cover object-center opacity-10"
      />
      {/* Light theme overlay for crisp contrast */}
      <div className="absolute inset-0 bg-gradient-to-b from-white/95 via-sky-50/70 to-white/95" aria-hidden="true" />

      <div className="relative mx-auto flex min-h-[70vh] max-w-7xl flex-col justify-center px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-20">
        <div className="max-w-3xl">
          {/* Regulatory Accreditation Badge */}
          <div className="inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-white px-3 py-1 text-[11px] sm:text-xs font-semibold text-[#0c2340] shadow-2xs">
            <ShieldCheck className="size-3.5 shrink-0 text-blue-600" />
            <span className="truncate sm:overflow-visible">MORA &amp; Saudi Nusuk Aligned • Pakistan</span>
          </div>

          <h1 className="mt-4 font-sans text-2xl font-bold tracking-tight text-[#0c2340] sm:text-4xl lg:text-6xl leading-snug sm:leading-tight">
            Your Trusted Partner for Hajj &amp; Umrah Pilgrimage
          </h1>

          <p className="mt-3.5 text-sm leading-relaxed text-slate-600 sm:mt-5 sm:text-base lg:text-xl font-sans">
            Complete travel arrangements for Hajj and Umrah: verified hotels close to the Haramain, confirmed group flights, luxury transfers, and dedicated spiritual guidance.
          </p>

          {/* Primary Action Buttons */}
          <div className="mt-6 sm:mt-8 flex flex-col gap-3 sm:flex-row sm:items-center font-sans">
            <a
              href="#packages"
              className="inline-flex w-full sm:w-auto items-center justify-center rounded-sm bg-[#0c2340] px-6 py-3.5 text-center text-sm font-bold text-white shadow-sm active:bg-[#07182d] hover:bg-[#07182d] transition-colors"
            >
              Explore Packages
            </a>

            <a
              href="#quote"
              className="inline-flex w-full sm:w-auto items-center justify-center rounded-sm border-2 border-[#0c2340] bg-white px-6 py-3.5 text-center text-sm font-bold text-[#0c2340] hover:bg-slate-50 active:bg-slate-100 transition-colors"
            >
              Get Free Consultation
            </a>
          </div>

          {/* Quick Category Jump Buttons */}
          <div className="mt-8 sm:mt-10 font-sans">
            <div className="flex items-center gap-2 text-[11px] sm:text-xs font-bold uppercase tracking-wider text-blue-700">
              <span>Quick Access Sections</span>
              <ArrowDown className="size-3.5 animate-bounce text-blue-600" />
            </div>

            <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-4 sm:gap-3">
              {quickJumpButtons.map((btn) => {
                const Icon = btn.icon;
                return (
                  <a
                    key={btn.title}
                    href={btn.href}
                    className="group relative flex flex-col justify-between rounded-sm border border-slate-200 bg-white p-3 text-left shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0c2340] hover:shadow-md active:scale-98 sm:p-3.5"
                  >
                    <div className="flex items-center justify-between gap-1">
                      <div className="flex size-7 sm:size-8 shrink-0 items-center justify-center rounded-full bg-[#0c2340]/10 text-[#0c2340] group-hover:bg-[#0c2340] group-hover:text-white transition-colors">
                        <Icon className="size-3.5 sm:size-4" />
                      </div>
                      <span className="text-[8px] sm:text-[9px] font-semibold uppercase tracking-wider text-blue-700 bg-blue-50 px-1.5 py-0.5 rounded-sm truncate">
                        {btn.badge}
                      </span>
                    </div>

                    <div className="mt-2.5 sm:mt-3">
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
          <div className="mt-6 sm:mt-8 grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-3 gap-2.5 border-t border-slate-200 pt-4 sm:pt-5 font-sans">
            <div className="flex items-center gap-2 text-xs font-medium text-slate-700 sm:text-sm">
              <CheckCircle2 className="size-4 shrink-0 text-blue-600" />
              <span>Verified Haram Hotels</span>
            </div>
            <div className="flex items-center gap-2 text-xs font-medium text-slate-700 sm:text-sm">
              <CheckCircle2 className="size-4 shrink-0 text-blue-600" />
              <span>Direct Group Flights</span>
            </div>
            <div className="flex items-center gap-2 text-xs font-medium text-slate-700 sm:text-sm">
              <Clock className="size-4 shrink-0 text-blue-600" />
              <span>24/7 On-Ground Support</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

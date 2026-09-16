import { Plane, Compass, Moon, FileCheck2, Building2, Car, ArrowRight } from "lucide-react";

export function QuickServices() {
  const services = [
    {
      id: "flights",
      icon: Plane,
      title: "Flight Ticketing",
      description: "Domestic and international scheduled flights with guaranteed group fares and instant ticket issuance on all major global carriers.",
      href: "#flights",
      tag: "Best Fares",
    },
    {
      id: "hajj",
      icon: Compass,
      title: "Hajj Packages",
      description: "Official government quota and private VIP Hajj pilgrimage management aligned with MORA Pakistan and Saudi Nusuk protocols.",
      href: "#hajj",
      tag: "Season 2026/2027",
    },
    {
      id: "umrah",
      icon: Moon,
      title: "Umrah Packages",
      description: "Complete 15-day, 21-day, and customized pilgrimage packages with verified 4-star and 5-star hotels walking distance to Haram.",
      href: "#packages",
      tag: "Year-Round",
    },
    {
      id: "visa",
      icon: FileCheck2,
      title: "Visa Assistance",
      description: "Fast-track electronic visa processing for Saudi Umrah/Tourist visas, UAE 30/60 days, Azerbaijan ASAN, and Turkey sticker visas.",
      href: "#quote",
      tag: "Fast Track",
    },
    {
      id: "hotels",
      icon: Building2,
      title: "Hotel Booking",
      description: "Handpicked luxury and budget accommodations in Makkah Clock Tower, Madinah Markazia, Dubai, Istanbul, and global cities.",
      href: "#quote",
      tag: "Near Haram",
    },
    {
      id: "transfers",
      icon: Car,
      title: "Airport Transfers",
      description: "Private VIP GMC Yukons, family HiAce vans, luxury air-conditioned coaches, and high-speed Haramain train ticketing.",
      href: "#quote",
      tag: "VIP Fleet",
    },
  ];

  return (
    <section id="services" className="bg-[#F7F9FC] py-16 sm:py-20 border-b border-slate-200/70 scroll-mt-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl text-left sm:text-center sm:mx-auto">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#1455A0]">
            <span>Comprehensive Travel Solutions</span>
          </div>

          <h2 className="mt-3 text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-[#071B36]">
            Everything You Need for a Seamless Journey
          </h2>

          <p className="mt-2.5 text-sm sm:text-base text-[#64748B] leading-relaxed">
            From your first flight search to your return home, our team manages every essential part of your journey.
          </p>
        </div>

        {/* 6-Card Services Grid */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {services.map((srv) => {
            const Icon = srv.icon;
            return (
              <div
                key={srv.id}
                className="group relative flex flex-col justify-between rounded-[18px] border border-slate-200/90 bg-white p-6 shadow-xs hover:shadow-md hover:border-[#1455A0]/50 transition-all duration-300 hover:-translate-y-1"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex size-10 items-center justify-center rounded-xl bg-[#071B36]/5 text-[#071B36] group-hover:bg-[#071B36] group-hover:text-white transition-colors duration-200">
                      <Icon className="size-5" />
                    </div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#1455A0] bg-blue-50 px-2 py-0.5 rounded-full">
                      {srv.tag}
                    </span>
                  </div>

                  <h3 className="mt-5 text-base font-bold text-[#071B36] group-hover:text-[#1455A0] transition-colors">
                    {srv.title}
                  </h3>

                  <p className="mt-2 text-xs sm:text-sm text-[#64748B] leading-relaxed">
                    {srv.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
                  <a
                    href={srv.href}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#071B36] group-hover:text-[#1455A0] transition-colors"
                  >
                    <span>Learn More</span>
                    <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

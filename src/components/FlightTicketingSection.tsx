import { Globe, Plane, Users, Building, Moon, HeartHandshake, ArrowRight, ShieldCheck, Ticket } from "lucide-react";
import { AirlineCarousel } from "./AirlineCarousel";

export function FlightTicketingSection() {
  const flightPillars = [
    {
      title: "International Flights",
      description: "Direct & connecting flights to Saudi Arabia, UAE, Turkey, Azerbaijan, UK, Europe, USA, and worldwide.",
      icon: Globe,
      badge: "Worldwide",
    },
    {
      title: "Domestic Flights",
      description: "Convenient inter-city connectivity across Karachi, Lahore, Islamabad, Quetta, Multan, and Peshawar.",
      icon: Plane,
      badge: "Pakistan",
    },
    {
      title: "Group Bookings",
      description: "Exclusive wholesale airline allocations and discounted group seat blocks with special baggage allowances.",
      icon: Users,
      badge: "Best Rates",
    },
    {
      title: "Corporate Travel",
      description: "Dedicated account management, fast invoice generation, priority bookings, and flexible rescheduling for businesses.",
      icon: Building,
      badge: "B2B / VIP",
    },
    {
      title: "Umrah Flights",
      description: "Confirmed direct flight seats on Saudia, PIA, and Emirates during peak Ramadan and year-round Umrah seasons.",
      icon: Moon,
      badge: "Pilgrimage",
    },
    {
      title: "Family Travel",
      description: "Child and infant seat discounts, adjoining family rows, bassinet requests, and personalized airport assistance.",
      icon: HeartHandshake,
      badge: "Family Care",
    },
  ];

  return (
    <section id="flights" className="bg-white py-16 sm:py-20 border-b border-slate-200/70 scroll-mt-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#071B36]">
              <Ticket className="size-3.5 text-[#1455A0]" />
              <span>Core Airline Ticketing Desk</span>
            </div>

            <h2 className="mt-3 text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-[#071B36]">
              Fly With Confidence
            </h2>

            <p className="mt-2 text-sm sm:text-base text-[#64748B] leading-relaxed">
              Competitive fares, trusted airline partners and personalized travel assistance.
            </p>
          </div>

          <div className="shrink-0">
            <a
              href="#flight-search"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#071B36] px-5 py-3 text-xs sm:text-sm font-bold text-white shadow-md hover:bg-[#1455A0] active:scale-98 transition-all"
            >
              <Plane className="size-4" />
              <span>Search Flights</span>
              <ArrowRight className="size-4" />
            </a>
          </div>
        </div>

        {/* 6 Flight Pillars Grid */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {flightPillars.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="group relative rounded-[18px] border border-slate-200/80 bg-[#F7F9FC] p-5 sm:p-6 transition-all duration-300 hover:bg-white hover:shadow-md hover:border-[#1455A0]/40"
              >
                <div className="flex items-center justify-between">
                  <div className="flex size-9 items-center justify-center rounded-lg bg-white border border-slate-200 text-[#071B36] shadow-2xs group-hover:bg-[#071B36] group-hover:text-white group-hover:border-[#071B36] transition-colors">
                    <Icon className="size-4" />
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 bg-white border border-slate-200 px-2 py-0.5 rounded-full">
                    {item.badge}
                  </span>
                </div>

                <h3 className="mt-4 text-sm sm:text-base font-bold text-[#071B36] group-hover:text-[#1455A0] transition-colors">
                  {item.title}
                </h3>

                <p className="mt-1.5 text-xs sm:text-sm text-[#64748B] leading-relaxed">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Airline Partner Logos Strip (Transparent Logos) */}
        <div className="mt-12 rounded-[18px] border border-slate-200 bg-slate-50/70 p-6 sm:p-8">
          <div className="text-center max-w-xl mx-auto mb-6">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Official Ticketing Allocations Across Leading Global Carriers
            </span>
          </div>

          <AirlineCarousel />
        </div>
      </div>
    </section>
  );
}

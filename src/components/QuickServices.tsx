import {
  Compass,
  Moon,
  Building2,
  Plane,
  Bus,
  ShieldCheck,
  ArrowRight,
} from "lucide-react";

export function QuickServices() {
  const pilgrimageServices = [
    {
      id: "hajj",
      title: "Hajj Packages",
      description: "Complete Hajj travel arrangements with accommodation, transportation and official visa assistance.",
      icon: Compass,
      badge: "Sacred Journey",
      link: "#packages",
    },
    {
      id: "umrah",
      title: "Umrah Packages",
      description: "Affordable and comfortable Umrah packages designed for individuals, families and groups.",
      icon: Moon,
      badge: "Year-Round",
      link: "#packages",
    },
    {
      id: "hotels",
      title: "Haram Hotel Booking",
      description: "Hand-picked hotel reservations in Makkah and Madinah with transparent walking distances.",
      icon: Building2,
      badge: "Verified Distance",
      link: "#quote",
    },
    {
      id: "flights",
      title: "Major Airline Ticketing",
      description: "Domestic and international air ticketing with confirmed group seats on leading global carriers.",
      icon: Plane,
      badge: "Group Fares",
      link: "#airlines",
    },
    {
      id: "transport",
      title: "Ground Transfers & Haramain",
      description: "Private GMC transfers, air-conditioned family coasters, and Haramain high-speed train tickets.",
      icon: Bus,
      badge: "Comfort Transfers",
      link: "#quote",
    },
    {
      id: "support",
      title: "Complete Travel Assistance",
      description: "Dedicated consultant support, Ziyarat arrangements, and 24/7 on-ground assistance.",
      icon: ShieldCheck,
      badge: "24/7 Support",
      link: "#quote",
    },
  ];

  return (
    <section id="services" className="bg-slate-50 py-16 sm:py-20 border-b border-slate-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto">
          <p className="text-xs font-bold uppercase tracking-wider text-blue-600">
            Comprehensive Pilgrimage Care
          </p>
          <h2 className="mt-2 font-serif text-2xl font-bold tracking-tight text-[#0c2340] sm:text-3xl lg:text-4xl">
            Everything You Need For A Serene Pilgrimage
          </h2>
          <p className="mt-3 text-sm text-slate-600 sm:text-base">
            From verified Makkah and Madinah hotel placements to major airline bookings and ground logistics.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {pilgrimageServices.map((svc) => {
            const Icon = svc.icon;
            return (
              <div
                key={svc.id}
                className="group relative flex flex-col justify-between rounded-sm border border-slate-200 bg-white p-6 shadow-xs hover:border-[#0c2340]/30 hover:shadow-md transition-all duration-200"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex size-12 items-center justify-center rounded-sm bg-[#0c2340]/10 text-[#0c2340] group-hover:bg-[#0c2340] group-hover:text-white transition-colors">
                      <Icon className="size-6" />
                    </div>
                    <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold text-slate-700">
                      {svc.badge}
                    </span>
                  </div>

                  <h3 className="mt-5 font-serif text-lg font-bold text-[#0c2340]">
                    {svc.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                    {svc.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100">
                  <a
                    href={svc.link}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0c2340] hover:text-blue-600 transition-colors"
                  >
                    <span>View Inclusions</span>
                    <ArrowRight className="size-3.5 group-hover:translate-x-1 transition-transform" />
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

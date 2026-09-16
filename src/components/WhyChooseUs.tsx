import { Users2, Plane, Moon, Headphones, HeartHandshake, ShieldCheck } from "lucide-react";

export function WhyChooseUs() {
  const trustFactors = [
    {
      title: "Experienced Travel Team",
      description: "Over a decade of hands-on expertise in commercial aviation ticketing and holy pilgrimage management.",
      icon: Users2,
    },
    {
      title: "Trusted Airline Partners",
      description: "Contracted seat inventory with Saudia, PIA, Emirates, Qatar Airways, Turkish Airlines, and flydubai.",
      icon: Plane,
    },
    {
      title: "Hajj & Umrah Specialists",
      description: "Certified with the Ministry of Religious Affairs (MORA) Pakistan and integrated with Saudi Nusuk platforms.",
      icon: Moon,
    },
    {
      title: "Flight Booking Assistance",
      description: "Instant PNR generation, transparent fare structures, extra baggage allowances, and rapid re-routing.",
      icon: Headphones,
    },
    {
      title: "Personalized Customer Service",
      description: "Dedicated travel counselors assigned to your family or group from initial consultation until your safe return.",
      icon: HeartHandshake,
    },
    {
      title: "Complete Travel Support",
      description: "24/7 on-ground assistance in Makkah and Madinah, airport meet-and-assist, and emergency helpline.",
      icon: ShieldCheck,
    },
  ];

  return (
    <section id="why-us" className="bg-[#F7F9FC] py-16 sm:py-24 border-b border-slate-200/70 scroll-mt-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-2xl text-left sm:text-center sm:mx-auto">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#1455A0]">
            <span>Our Commitment to Excellence</span>
          </div>

          <h2 className="mt-3 text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-[#071B36]">
            Why Travelers Choose Us
          </h2>

          <p className="mt-2 text-sm sm:text-base text-[#64748B] leading-relaxed">
            We combine religious reverence, airline industry expertise, and personalized client support to make every journey effortless.
          </p>
        </div>

        {/* 6 Trust Factors Grid */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {trustFactors.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="rounded-[18px] border border-slate-200/90 bg-white p-6 shadow-xs hover:border-[#1455A0]/40 transition-colors"
              >
                <div className="flex size-10 items-center justify-center rounded-xl bg-blue-50 text-[#1455A0]">
                  <Icon className="size-5" />
                </div>

                <h3 className="mt-4 text-base font-bold text-[#071B36]">
                  {item.title}
                </h3>

                <p className="mt-2 text-xs sm:text-sm text-[#64748B] leading-relaxed">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

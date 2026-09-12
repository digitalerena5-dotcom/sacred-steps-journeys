import { Check, ArrowRight } from "lucide-react";

export interface PilgrimagePackage {
  id: string;
  name: string;
  duration: string;
  category: "umrah" | "hajj";
  note: string;
  inclusions: string[];
}

const packagesList: PilgrimagePackage[] = [
  {
    id: "umrah-economy",
    name: "14-Day Economy Umrah",
    duration: "14 Days / 13 Nights",
    category: "umrah",
    note: "Quad & family sharing options with confirmed shuttle service to Haram",
    inclusions: [
      "Umrah Visa Assistance",
      "Return Flight Ticket",
      "Makkah & Madinah Hotel",
      "Air-Conditioned Transport",
      "Guided Ziyarat Arrangements",
    ],
  },
  {
    id: "umrah-premium",
    name: "15-Day Premium Umrah",
    duration: "15 Days / 14 Nights",
    category: "umrah",
    note: "Walking distance 4-star hotels on Ibrahim Khalil Road",
    inclusions: [
      "Umrah Visa Assistance",
      "Direct Airline Flights",
      "Close to Haram Hotel",
      "Intercity Transport / Train",
      "Full Ziyarat in Both Holy Cities",
    ],
  },
  {
    id: "umrah-vip",
    name: "21-Day Executive VIP Umrah",
    duration: "21 Days / 20 Nights",
    category: "umrah",
    note: "5-Star Clock Tower & front row Madinah properties",
    inclusions: [
      "Express Visa Assistance",
      "Saudi Airlines / Direct Flights",
      "5-Star Front Row Hotels",
      "Private GMC Chauffeur",
      "Executive Ground Support",
    ],
  },
  {
    id: "hajj-official",
    name: "Hajj Pilgrimage Package",
    duration: "Shifting & Non-Shifting",
    category: "hajj",
    note: "Official MORA & Saudi Nusuk season coordination",
    inclusions: [
      "Hajj Visa Assistance",
      "Mina & Arafat Maktab Camp",
      "Group Flight Arrangements",
      "Complete Saudi Logistics",
      "Experienced Religious Guide",
    ],
  },
];

export function PopularPackagesSection() {
  return (
    <section id="packages" className="bg-slate-50 py-16 sm:py-24 border-b border-slate-200 scroll-mt-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-bold uppercase tracking-wider text-blue-600">
            Sacred Journeys
          </p>
          <h2 className="mt-2 font-serif text-3xl font-bold tracking-tight text-[#0c2340] sm:text-4xl">
            Popular Pilgrimage Packages
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
            Complete Hajj and Umrah travel arrangements with verified hotel proximity, group flights, and complete logistical assistance.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {packagesList.map((pkg) => (
            <div
              key={pkg.id}
              className="flex flex-col justify-between rounded-sm border border-slate-200 bg-white p-6 shadow-xs hover:border-[#0c2340] hover:shadow-md transition-all"
            >
              <div>
                <span className="inline-block rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold text-slate-700">
                  {pkg.duration}
                </span>

                <h3 className="mt-4 font-serif text-xl font-bold text-[#0c2340]">
                  {pkg.name}
                </h3>

                <div className="mt-4 rounded-sm bg-slate-50 p-3.5 border border-slate-100">
                  <p className="text-xs text-slate-700 font-medium leading-relaxed">
                    {pkg.note}
                  </p>
                </div>

                <div className="mt-5 border-t border-slate-100 pt-4">
                  <p className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                    Includes:
                  </p>
                  <ul className="mt-3 space-y-2">
                    {pkg.inclusions.map((inc) => (
                      <li key={inc} className="flex items-center gap-2 text-xs text-slate-600">
                        <Check className="size-3.5 text-[#0c2340] shrink-0" />
                        <span>{inc}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100">
                <a
                  href="#quote"
                  className="inline-flex w-full items-center justify-center gap-1.5 rounded-sm bg-[#0c2340] px-4 py-2.5 text-center text-xs font-bold text-white shadow-xs hover:bg-[#07182d] transition-colors"
                >
                  <span>Get Details</span>
                  <ArrowRight className="size-3.5" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

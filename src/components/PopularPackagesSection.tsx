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
    id: "umrah-15days",
    name: "15-Day Umrah Package",
    duration: "15 Days / 14 Nights",
    category: "umrah",
    note: "Economy & 4-Star hotel options close to Haram in Makkah & Madinah",
    inclusions: [
      "Umrah Visa Assistance",
      "Direct / Connecting Flights",
      "Makkah & Madinah Hotels",
      "Air-Conditioned Transport",
      "Guided Ziyarat Arrangements",
    ],
  },
  {
    id: "umrah-21days",
    name: "21-Day Umrah Package",
    duration: "21 Days / 20 Nights",
    category: "umrah",
    note: "Extended stay with premium walking-distance properties & luxury transfers",
    inclusions: [
      "Express Visa Assistance",
      "Confirmed Airline Tickets",
      "Extended Stay in Holy Cities",
      "Haramain Train / AC Coasters",
      "Comprehensive Ziyarat Tour",
    ],
  },
  {
    id: "umrah-customized",
    name: "Customized Umrah Option",
    duration: "Flexible Duration & Dates",
    category: "umrah",
    note: "Design your bespoke pilgrimage with tailored dates, hotels, and private GMC",
    inclusions: [
      "Custom Flight & Dates",
      "Handpicked 3★ to 5★ Hotels",
      "Private VIP GMC Transfers",
      "Tailored Family Suites",
      "Dedicated 24/7 Ground Support",
    ],
  },
  {
    id: "hajj-official",
    name: "Hajj Pilgrimage Package",
    duration: "Shifting & Non-Shifting",
    category: "hajj",
    note: "Official MORA & Saudi Nusuk season coordination with full guidance",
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
    <section id="packages" className="bg-slate-50 py-14 sm:py-20 border-b border-slate-200 scroll-mt-24 font-sans">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-bold uppercase tracking-wider text-blue-600 font-sans">
            Sacred Journeys
          </p>
          <h2 className="mt-2 text-2xl sm:text-4xl font-bold tracking-tight text-[#0c2340] font-sans">
            Popular Pilgrimage Packages
          </h2>
          <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-600 font-sans">
            Complete Hajj and Umrah travel arrangements with verified hotel proximity, group flights, and complete logistical assistance.
          </p>
        </div>

        <div className="mt-10 sm:mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {packagesList.map((pkg) => (
            <div
              key={pkg.id}
              className="flex flex-col justify-between rounded-sm border border-slate-200 bg-white p-5 sm:p-6 shadow-xs hover:border-[#0c2340] hover:shadow-md transition-all font-sans"
            >
              <div>
                <span className="inline-block rounded-full bg-blue-50 border border-blue-200/80 px-2.5 py-0.5 text-[11px] font-bold text-blue-800">
                  {pkg.duration}
                </span>

                <h3 className="mt-3.5 text-lg sm:text-xl font-bold text-[#0c2340] font-sans">
                  {pkg.name}
                </h3>

                <div className="mt-3.5 rounded-sm bg-slate-50 p-3 border border-slate-100">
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
                        <Check className="size-3.5 text-blue-600 shrink-0" />
                        <span>{inc}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100">
                <a
                  href="#quote"
                  className="inline-flex w-full items-center justify-center gap-1.5 rounded-sm bg-[#0c2340] px-4 py-2.5 text-center text-xs font-bold text-white shadow-xs active:bg-[#07182d] hover:bg-[#07182d] transition-colors"
                >
                  <span>Select &amp; Inquire</span>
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

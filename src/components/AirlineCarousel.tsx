import { Plane, ShieldCheck, Headphones, CalendarCheck2, Globe2 } from "lucide-react";

export interface AirlineItem {
  name: string;
  code: string;
  tagline: string;
  logoType: "emirates" | "qatar" | "singapore" | "cathay" | "lufthansa" | "turkish" | "qantas" | "american" | "british" | "klm" | "flydubai" | "etihad" | "saudia" | "pia";
}

const airlines: AirlineItem[] = [
  { name: "Emirates", code: "EK", tagline: "Fly Better", logoType: "emirates" },
  { name: "Qatar Airways", code: "QR", tagline: "Going Places Together", logoType: "qatar" },
  { name: "Saudia", code: "SV", tagline: "Saudi Arabian Airlines", logoType: "saudia" },
  { name: "Turkish Airlines", code: "TK", tagline: "Widen Your World", logoType: "turkish" },
  { name: "Etihad Airways", code: "EY", tagline: "From Abu Dhabi with Love", logoType: "etihad" },
  { name: "flydubai", code: "FZ", tagline: "Direct & Affordable", logoType: "flydubai" },
  { name: "Singapore Airlines", code: "SQ", tagline: "A Great Way to Fly", logoType: "singapore" },
  { name: "British Airways", code: "BA", tagline: "To Fly. To Serve", logoType: "british" },
  { name: "Lufthansa", code: "LH", tagline: "Say Yes to the World", logoType: "lufthansa" },
  { name: "KLM Royal Dutch", code: "KL", tagline: "Royal Dutch Airlines", logoType: "klm" },
  { name: "Cathay Pacific", code: "CX", tagline: "Move Beyond", logoType: "cathay" },
  { name: "Qantas", code: "QF", tagline: "Spirit of Australia", logoType: "qantas" },
  { name: "American Airlines", code: "AA", tagline: "The World's Greatest Fliers", logoType: "american" },
  { name: "PIA", code: "PK", tagline: "Great People to Fly With", logoType: "pia" },
];

function AirlineLogoBadge({ airline }: { airline: AirlineItem }) {
  switch (airline.logoType) {
    case "emirates":
      return (
        <span className="font-sans text-xl font-extrabold tracking-tight text-[#D71921] select-none">
          Emirates
        </span>
      );

    case "qatar":
      return (
        <div className="text-left select-none">
          <span className="block text-base font-black tracking-widest text-[#5C0632] uppercase leading-none">
            QATAR
          </span>
          <span className="block text-[8px] font-bold text-slate-600 tracking-[0.25em] mt-0.5 uppercase">
            AIRWAYS
          </span>
        </div>
      );

    case "saudia":
      return (
        <div className="text-left select-none">
          <span className="block text-base font-black tracking-[0.2em] text-[#006C35] leading-none">
            SAUDIA
          </span>
          <span className="block text-[8px] font-semibold text-slate-500 tracking-wider mt-0.5">
            Saudi Arabian Airlines
          </span>
        </div>
      );

    case "turkish":
      return (
        <div className="text-left select-none">
          <span className="block text-sm font-black tracking-tight text-slate-900 uppercase leading-none">
            TURKISH
          </span>
          <span className="block text-[9px] font-black text-[#C8102E] tracking-widest uppercase mt-0.5">
            AIRLINES
          </span>
        </div>
      );

    case "etihad":
      return (
        <div className="text-left select-none">
          <span className="block text-sm font-black tracking-[0.25em] text-[#855B14] uppercase leading-none">
            ETIHAD
          </span>
          <span className="block text-[8px] font-bold text-slate-500 tracking-[0.2em] mt-0.5 uppercase">
            AIRWAYS
          </span>
        </div>
      );

    case "flydubai":
      return (
        <span className="font-sans text-lg font-black tracking-tight text-[#0072CE] select-none">
          fly<span className="text-[#F58220]">dubai</span>
        </span>
      );

    case "singapore":
      return (
        <div className="text-left select-none">
          <span className="block text-sm font-black tracking-widest text-[#00266B] uppercase leading-none">
            SINGAPORE
          </span>
          <span className="block text-[8px] font-extrabold text-[#997000] tracking-[0.2em] mt-0.5 uppercase">
            AIRLINES
          </span>
        </div>
      );

    case "british":
      return (
        <div className="text-left select-none">
          <span className="block text-sm font-sans font-black tracking-[0.15em] text-[#075AAA] uppercase leading-none">
            BRITISH AIRWAYS
          </span>
        </div>
      );

    case "lufthansa":
      return (
        <span className="block text-base font-black tracking-tight text-[#05164D] select-none">
          Lufthansa
        </span>
      );

    case "klm":
      return (
        <div className="text-left select-none flex items-center gap-1.5">
          <span className="text-base leading-none">👑</span>
          <span className="text-lg font-black tracking-widest text-[#00A1DE]">
            KLM
          </span>
        </div>
      );

    case "cathay":
      return (
        <span className="block text-sm font-black text-[#006564] tracking-[0.2em] uppercase select-none">
          CATHAY PACIFIC
        </span>
      );

    case "qantas":
      return (
        <span className="block text-lg font-black italic tracking-tighter text-[#E40000] select-none">
          QANTAS
        </span>
      );

    case "american":
      return (
        <div className="text-left select-none">
          <span className="block text-sm font-black text-[#0078D2] tracking-wide select-none uppercase">
            American Airlines
          </span>
        </div>
      );

    case "pia":
      return (
        <div className="text-left select-none">
          <span className="block text-xl font-black tracking-widest text-[#02492F] leading-none">
            PIA
          </span>
          <span className="block text-[8px] text-slate-500 font-semibold tracking-wider mt-0.5">
            Pakistan Int. Airlines
          </span>
        </div>
      );

    default:
      return <span className="font-bold text-slate-800 select-none">{airline.name}</span>;
  }
}

export function AirlineCarousel() {
  // Double list for seamless infinite loop
  const list = [...airlines, ...airlines];

  return (
    <section id="airlines" className="bg-gradient-to-b from-sky-50/40 via-white to-sky-50/30 py-14 sm:py-16 text-slate-800 overflow-hidden border-y border-slate-200 scroll-mt-24 font-sans">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header matching light theme */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50/80 px-3.5 py-1 text-xs font-semibold text-blue-800 font-sans">
            <Plane className="size-3.5" />
            <span>Official Airline Ticketing Partner</span>
          </div>

          <h2 className="mt-3 font-sans text-2xl font-bold tracking-tight text-[#0c2340] sm:text-3xl lg:text-4xl">
            Fly With All Major Airlines
          </h2>
          <p className="mt-2 text-sm text-slate-600 sm:text-base font-sans leading-relaxed">
            Guaranteed seats &amp; direct/connecting flights from Karachi, Lahore, Islamabad, Multan, and Peshawar.
          </p>

          {/* 4 Feature Badges */}
          <div className="mt-5 sm:mt-6 grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap sm:items-center sm:justify-center sm:gap-4 text-xs text-slate-700 font-sans">
            <div className="flex items-center gap-2 rounded-sm bg-white p-2.5 sm:py-2 sm:px-3 border border-slate-200 shadow-xs">
              <ShieldCheck className="size-4 shrink-0 text-blue-600" />
              <span className="truncate font-medium">Unbeatable Group Fares</span>
            </div>
            <div className="flex items-center gap-2 rounded-sm bg-white p-2.5 sm:py-2 sm:px-3 border border-slate-200 shadow-xs">
              <Headphones className="size-4 shrink-0 text-blue-600" />
              <span className="truncate font-medium">24/7 Ticketing Support</span>
            </div>
            <div className="flex items-center gap-2 rounded-sm bg-white p-2.5 sm:py-2 sm:px-3 border border-slate-200 shadow-xs">
              <CalendarCheck2 className="size-4 shrink-0 text-blue-600" />
              <span className="truncate font-medium">Instant Confirmation</span>
            </div>
            <div className="flex items-center gap-2 rounded-sm bg-white p-2.5 sm:py-2 sm:px-3 border border-slate-200 shadow-xs">
              <Globe2 className="size-4 shrink-0 text-blue-600" />
              <span className="truncate font-medium">Global Flight Routes</span>
            </div>
          </div>
        </div>
      </div>

      {/* Infinite Seamless Transparent Carousel */}
      <div className="mt-10 sm:mt-12 relative w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
        <div className="animate-marquee gap-8 sm:gap-14 py-4 items-center flex">
          {list.map((airline, idx) => (
            <div
              key={`${airline.code}-${idx}`}
              className="flex h-12 sm:h-14 shrink-0 items-center justify-center bg-transparent px-3 sm:px-5 transition-transform duration-200 hover:scale-110 cursor-pointer"
            >
              <AirlineLogoBadge airline={airline} />
            </div>
          ))}
        </div>
      </div>

      {/* Direct Call to Action */}
      <div className="mt-6 sm:mt-8 px-4 text-center">
        <a
          href="#quote"
          className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-sm bg-[#0c2340] px-6 py-3 sm:py-2.5 text-xs font-bold text-white shadow-xs active:bg-[#07182d] hover:bg-[#07182d] transition-colors font-sans"
        >
          <Plane className="size-3.5" />
          <span>Inquire Flight Bookings &amp; Group Fares</span>
        </a>
      </div>
    </section>
  );
}

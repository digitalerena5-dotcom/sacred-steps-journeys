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
        <div className="flex items-center gap-2.5">
          <span className="flex size-7 items-center justify-center rounded-sm bg-[#D71921] text-[10px] font-black tracking-tighter text-white">
            EK
          </span>
          <div className="text-left">
            <span className="block font-sans text-base font-bold tracking-tight text-[#D71921]">
              Emirates
            </span>
          </div>
        </div>
      );

    case "qatar":
      return (
        <div className="flex items-center gap-2.5">
          <div className="flex size-7 items-center justify-center rounded-full bg-[#5C0632] text-white">
            <span className="font-sans text-xs font-bold">Q</span>
          </div>
          <div className="text-left">
            <span className="block text-xs font-black tracking-wider text-[#5C0632] uppercase">
              QATAR
            </span>
            <span className="block text-[9px] font-semibold text-slate-500 tracking-tight">
              AIRWAYS
            </span>
          </div>
        </div>
      );

    case "saudia":
      return (
        <div className="flex items-center gap-2.5">
          <div className="flex size-7 items-center justify-center rounded-sm bg-[#006C35] text-white font-bold text-xs">
            🇸🇦
          </div>
          <div className="text-left">
            <span className="block text-sm font-bold tracking-wide text-[#006C35]">
              SAUDIA
            </span>
            <span className="block text-[9px] text-slate-500">Saudi Arabian Airlines</span>
          </div>
        </div>
      );

    case "turkish":
      return (
        <div className="flex items-center gap-2.5">
          <div className="flex size-7 items-center justify-center rounded-full bg-[#C8102E] text-white">
            <span className="text-[10px] font-black">TK</span>
          </div>
          <div className="text-left">
            <span className="block text-xs font-extrabold tracking-tight text-slate-900 uppercase">
              TURKISH
            </span>
            <span className="block text-[9px] font-bold text-[#C8102E] tracking-wider uppercase">
              AIRLINES
            </span>
          </div>
        </div>
      );

    case "etihad":
      return (
        <div className="flex items-center gap-2">
          <div className="flex size-7 items-center justify-center rounded-sm bg-[#BD8B26] text-white font-sans font-bold text-xs">
            EY
          </div>
          <div className="text-left">
            <span className="block font-sans text-sm font-bold tracking-widest text-[#855B14] uppercase">
              ETIHAD
            </span>
            <span className="block text-[9px] font-semibold text-slate-500 tracking-wider">
              AIRWAYS
            </span>
          </div>
        </div>
      );

    case "flydubai":
      return (
        <div className="flex items-center gap-2">
          <div className="flex size-7 items-center justify-center rounded-sm bg-[#F58220] text-white font-bold text-[10px]">
            FZ
          </div>
          <div className="text-left">
            <span className="font-sans text-sm font-bold tracking-tight text-[#0072CE]">
              fly<span className="text-[#F58220]">dubai</span>
            </span>
          </div>
        </div>
      );

    case "singapore":
      return (
        <div className="flex items-center gap-2">
          <div className="flex size-7 items-center justify-center rounded-sm bg-[#00266B] text-[#FFC72C] font-bold text-xs">
            SQ
          </div>
          <div className="text-left">
            <span className="block text-[11px] font-black tracking-wider text-[#00266B] uppercase">
              SINGAPORE
            </span>
            <span className="block text-[9px] font-bold text-[#8A6A00] tracking-widest">
              AIRLINES
            </span>
          </div>
        </div>
      );

    case "british":
      return (
        <div className="flex items-center gap-2">
          <div className="flex size-7 items-center justify-center rounded-sm bg-[#075AAA] text-white font-bold text-xs">
            BA
          </div>
          <div className="text-left">
            <span className="block text-xs font-sans font-bold tracking-wide text-[#075AAA] uppercase">
              BRITISH AIRWAYS
            </span>
          </div>
        </div>
      );

    case "lufthansa":
      return (
        <div className="flex items-center gap-2">
          <div className="flex size-7 items-center justify-center rounded-full border-2 border-[#05164D] bg-[#FFAD00] text-[#05164D] font-black text-xs">
            LH
          </div>
          <div className="text-left">
            <span className="block text-xs font-bold text-[#05164D] tracking-tight">
              Lufthansa
            </span>
          </div>
        </div>
      );

    case "klm":
      return (
        <div className="flex items-center gap-2">
          <div className="flex size-7 items-center justify-center rounded-sm bg-[#00A1DE] text-white font-bold text-xs">
            👑
          </div>
          <div className="text-left">
            <span className="block text-base font-black tracking-widest text-[#00A1DE]">
              KLM
            </span>
          </div>
        </div>
      );

    case "cathay":
      return (
        <div className="flex items-center gap-2">
          <div className="flex size-7 items-center justify-center rounded-sm bg-[#006564] text-white font-bold text-xs">
            CX
          </div>
          <div className="text-left">
            <span className="block text-xs font-bold text-[#006564] tracking-wider uppercase">
              CATHAY PACIFIC
            </span>
          </div>
        </div>
      );

    case "qantas":
      return (
        <div className="flex items-center gap-2">
          <div className="flex size-7 items-center justify-center rounded-sm bg-[#E40000] text-white font-bold text-xs">
            QF
          </div>
          <div className="text-left">
            <span className="block text-sm font-black italic tracking-tight text-[#E40000]">
              QANTAS
            </span>
          </div>
        </div>
      );

    case "american":
      return (
        <div className="flex items-center gap-2">
          <div className="flex size-7 items-center justify-center rounded-sm bg-[#0078D2] text-white font-bold text-xs">
            AA
          </div>
          <div className="text-left">
            <span className="block text-xs font-bold text-slate-800 tracking-tight">
              American Airlines
            </span>
          </div>
        </div>
      );

    case "pia":
      return (
        <div className="flex items-center gap-2">
          <div className="flex size-7 items-center justify-center rounded-sm bg-[#02492F] text-[#F3C300] font-bold text-xs">
            PK
          </div>
          <div className="text-left">
            <span className="block text-base font-black tracking-widest text-[#02492F]">
              PIA
            </span>
            <span className="block text-[8px] text-slate-500 font-medium">Pakistan Int. Airlines</span>
          </div>
        </div>
      );

    default:
      return <span>{airline.name}</span>;
  }
}

export function AirlineCarousel() {
  // Double list for seamless infinite loop
  const list = [...airlines, ...airlines];

  return (
    <section id="airlines" className="bg-gradient-to-b from-sky-50/40 via-white to-sky-50/30 py-14 sm:py-16 text-slate-800 overflow-hidden border-y border-slate-200 scroll-mt-24">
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

      {/* Infinite Smooth Carousel */}
      <div className="mt-8 sm:mt-10 relative w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
        <div className="animate-marquee gap-3 sm:gap-5 py-2">
          {list.map((airline, idx) => (
            <div
              key={`${airline.code}-${idx}`}
              className="flex h-14 sm:h-16 min-w-[175px] sm:min-w-[210px] shrink-0 items-center justify-center rounded-md border border-slate-200 bg-white px-3.5 sm:px-5 shadow-xs transition-all hover:scale-105 hover:border-blue-500 hover:shadow-md"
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

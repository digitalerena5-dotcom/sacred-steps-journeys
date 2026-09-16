import { useState } from "react";
import { Plane, ArrowRightLeft, Calendar, Users, Briefcase, Search, ArrowRight } from "lucide-react";

export function FlightSearch() {
  const [tripType, setTripType] = useState<"round" | "oneway" | "multi">("round");
  const [fromCity, setFromCity] = useState("Lahore (LHE)");
  const [toCity, setToCity] = useState("Jeddah (JED)");
  const [departureDate, setDepartureDate] = useState("2026-10-15");
  const [returnDate, setReturnDate] = useState("2026-10-25");
  const [travellers, setTravellers] = useState("2 Adults");
  const [cabinClass, setCabinClass] = useState("Economy");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    // Pre-fill parameters and smooth scroll to quote inquiry section
    const quoteSection = document.getElementById("quote");
    if (quoteSection) {
      quoteSection.scrollIntoView({ behavior: "smooth" });
      const serviceSelect = document.getElementById("quote-service") as HTMLSelectElement | null;
      if (serviceSelect) {
        serviceSelect.value = "flights";
      }
      const notesField = document.getElementById("quote-message") as HTMLTextAreaElement | null;
      if (notesField && !notesField.value) {
        notesField.value = `Flight Search Request: ${fromCity} to ${toCity} (${tripType.toUpperCase()}) | Dept: ${departureDate}${tripType === "round" ? ` | Return: ${returnDate}` : ""} | Travellers: ${travellers} | Class: ${cabinClass}`;
      }
    }
  };

  const swapCities = () => {
    const temp = fromCity;
    setFromCity(toCity);
    setToCity(temp);
  };

  return (
    <div id="flight-search" className="w-full max-w-5xl mx-auto scroll-mt-28">
      <div className="rounded-[18px] border border-slate-200/90 bg-white/95 backdrop-blur-md p-5 sm:p-7 shadow-lg transition-all duration-300">
        {/* Top Header: Flight Booking Title & Trip Type Tabs */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-slate-100 pb-4">
          <div className="flex items-center gap-2">
            <div className="flex size-7 items-center justify-center rounded-full bg-[#071B36] text-white">
              <Plane className="size-3.5" />
            </div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#071B36]">
              Book Flights &amp; Group Ticketing
            </span>
          </div>

          {/* Trip Type Selector */}
          <div className="inline-flex rounded-lg bg-slate-100/90 p-1 text-xs font-semibold">
            <button
              type="button"
              onClick={() => setTripType("round")}
              className={`rounded-md px-3 py-1.5 transition-all ${
                tripType === "round"
                  ? "bg-[#071B36] text-white shadow-xs font-bold"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              Round Trip
            </button>
            <button
              type="button"
              onClick={() => setTripType("oneway")}
              className={`rounded-md px-3 py-1.5 transition-all ${
                tripType === "oneway"
                  ? "bg-[#071B36] text-white shadow-xs font-bold"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              One Way
            </button>
            <button
              type="button"
              onClick={() => setTripType("multi")}
              className={`rounded-md px-3 py-1.5 transition-all ${
                tripType === "multi"
                  ? "bg-[#071B36] text-white shadow-xs font-bold"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              Multi City
            </button>
          </div>
        </div>

        {/* Flight Search Form Grid */}
        <form onSubmit={handleSearch} className="mt-5 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3">
            {/* From City */}
            <div className="lg:col-span-3 relative">
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                From
              </label>
              <div className="relative">
                <select
                  value={fromCity}
                  onChange={(e) => setFromCity(e.target.value)}
                  className="w-full rounded-lg border border-slate-200 bg-slate-50/60 px-3 py-2.5 text-xs font-bold text-[#071B36] focus:border-[#1455A0] focus:bg-white focus:outline-hidden transition-colors"
                >
                  <option value="Lahore (LHE)">Lahore (LHE)</option>
                  <option value="Karachi (KHI)">Karachi (KHI)</option>
                  <option value="Islamabad (ISB)">Islamabad (ISB)</option>
                  <option value="Peshawar (PEW)">Peshawar (PEW)</option>
                  <option value="Multan (MUX)">Multan (MUX)</option>
                  <option value="Sialkot (SKT)">Sialkot (SKT)</option>
                </select>
              </div>
            </div>

            {/* Swap Button (desktop) */}
            <div className="hidden lg:flex lg:col-span-1 items-end justify-center pb-2">
              <button
                type="button"
                onClick={swapCities}
                aria-label="Swap origin and destination"
                className="flex size-8 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-500 hover:bg-slate-100 hover:text-[#1455A0] transition-colors shadow-2xs"
              >
                <ArrowRightLeft className="size-3.5" />
              </button>
            </div>

            {/* To Destination */}
            <div className="lg:col-span-3">
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                To Destination
              </label>
              <div className="relative">
                <select
                  value={toCity}
                  onChange={(e) => setToCity(e.target.value)}
                  className="w-full rounded-lg border border-slate-200 bg-slate-50/60 px-3 py-2.5 text-xs font-bold text-[#071B36] focus:border-[#1455A0] focus:bg-white focus:outline-hidden transition-colors"
                >
                  <option value="Jeddah (JED)">Jeddah (JED) — Makkah</option>
                  <option value="Madinah (MED)">Madinah (MED)</option>
                  <option value="Dubai (DXB)">Dubai (DXB) — UAE</option>
                  <option value="Istanbul (IST)">Istanbul (IST) — Turkey</option>
                  <option value="Baku (GYD)">Baku (GYD) — Azerbaijan</option>
                  <option value="London (LHR)">London Heathrow (LHR) — UK</option>
                  <option value="Toronto (YYZ)">Toronto (YYZ) — Canada</option>
                </select>
              </div>
            </div>

            {/* Departure Date */}
            <div className="lg:col-span-2">
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                Departure
              </label>
              <div className="relative">
                <input
                  type="date"
                  value={departureDate}
                  onChange={(e) => setDepartureDate(e.target.value)}
                  className="w-full rounded-lg border border-slate-200 bg-slate-50/60 px-3 py-2 text-xs font-semibold text-[#071B36] focus:border-[#1455A0] focus:bg-white focus:outline-hidden transition-colors"
                />
              </div>
            </div>

            {/* Return Date */}
            <div className="lg:col-span-2">
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                Return
              </label>
              <div className="relative">
                <input
                  type="date"
                  value={returnDate}
                  disabled={tripType === "oneway"}
                  onChange={(e) => setReturnDate(e.target.value)}
                  className={`w-full rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-[#071B36] focus:border-[#1455A0] focus:bg-white focus:outline-hidden transition-colors ${
                    tripType === "oneway" ? "bg-slate-100 text-slate-400 cursor-not-allowed" : "bg-slate-50/60"
                  }`}
                />
              </div>
            </div>

            {/* Travellers & Class */}
            <div className="lg:col-span-2">
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                Travellers &amp; Class
              </label>
              <select
                value={`${travellers} • ${cabinClass}`}
                onChange={(e) => {
                  const [tr, cl] = e.target.value.split(" • ");
                  if (tr && cl) {
                    setTravellers(tr);
                    setCabinClass(cl);
                  }
                }}
                className="w-full rounded-lg border border-slate-200 bg-slate-50/60 px-2.5 py-2.5 text-xs font-bold text-[#071B36] focus:border-[#1455A0] focus:bg-white focus:outline-hidden transition-colors truncate"
              >
                <option value="1 Adult • Economy">1 Adult • Economy</option>
                <option value="2 Adults • Economy">2 Adults • Economy</option>
                <option value="Family (2+2) • Economy">Family (2+2) • Economy</option>
                <option value="Group (5+) • Economy">Group (5+) • Economy</option>
                <option value="2 Adults • Business">2 Adults • Business</option>
                <option value="1 Adult • Business">1 Adult • Business</option>
              </select>
            </div>
          </div>

          {/* Bottom Bar: Search Flights Button & Fast Tags */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2 border-t border-slate-100">
            <div className="flex items-center gap-2 text-xs text-slate-500">
              <span className="font-semibold text-slate-700">Guaranteed Fares:</span>
              <span className="truncate">Saudia • PIA • Emirates • Qatar • flydubai • Turkish</span>
            </div>

            <button
              type="submit"
              className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-lg bg-[#071B36] px-6 py-3 text-xs font-bold text-white shadow-md hover:bg-[#1455A0] active:scale-98 transition-all"
            >
              <Search className="size-3.5" />
              <span>Search Flights</span>
              <ArrowRight className="size-3.5" />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

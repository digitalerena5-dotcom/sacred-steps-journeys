import { trustStats } from "@/data/agencyData";

export function TrustStats() {
  return (
    <section className="bg-slate-50 py-12 sm:py-16 border-b border-slate-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-6 sm:gap-8 lg:grid-cols-4">
          {trustStats.map((stat, idx) => (
            <div
              key={stat.label}
              className="flex flex-col border-l-2 border-blue-600 pl-4 sm:pl-6"
            >
              <div className="font-serif text-3xl font-bold tracking-tight text-[#0c2340] sm:text-4xl lg:text-5xl">
                {stat.value}
              </div>
              <p className="mt-2 text-sm font-bold text-slate-800 sm:text-base">
                {stat.label}
              </p>
              <p className="mt-1 text-xs text-slate-500">
                {stat.note}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

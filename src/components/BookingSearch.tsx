import { Search } from "lucide-react";
import { cityName } from "@/lib/site";
import { availableCities, durationBuckets, type Filters } from "@/lib/filters";
import type { UmrahPackage } from "@/data/packages";

const occupancies = [
  { key: "sharing", label: "Sharing" },
  { key: "quad", label: "Quad" },
  { key: "triple", label: "Triple" },
  { key: "double", label: "Double" },
];

function monthOptions(list: UmrahPackage[]) {
  const set = Array.from(new Set(list.map((p) => p.departDate.slice(0, 7)))).sort();
  return set.map((m) => ({
    value: m,
    label: new Date(`${m}-01T00:00:00`).toLocaleDateString("en-GB", {
      month: "long",
      year: "numeric",
    }),
  }));
}

const fieldClass =
  "mt-2 h-12 w-full appearance-none border border-border bg-white px-4 text-sm font-semibold text-ink outline-none focus:border-emerald-royal";

export function BookingSearch({
  filters,
  onChange,
  packages,
  resultCount,
}: {
  filters: Filters;
  onChange: (f: Partial<Filters>) => void;
  packages: UmrahPackage[];
  resultCount: number;
}) {
  const months = monthOptions(packages);
  const cities = availableCities(packages);

  return (
    <section className="relative z-10 mx-auto -mt-8 max-w-[88rem] px-4 sm:-mt-16 sm:px-8">
      <div className="border border-border bg-white p-4 shadow-panel sm:p-7">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <p className="eyebrow text-emerald-royal">Find your group departure</p>
          <p className="text-xs font-semibold text-ink-soft">
            {resultCount} package{resultCount === 1 ? "" : "s"} matching
          </p>
        </div>

        <div className="mt-5 grid gap-4 md:grid-cols-2 lg:grid-cols-[repeat(4,minmax(0,1fr))_auto]">
          <label className="block">
            <span className="text-xs font-bold tracking-wide text-ink-soft uppercase">
              Departure city
            </span>
            <select
              className={fieldClass}
              value={filters.city}
              onChange={(e) => onChange({ city: e.target.value })}
            >
              <option value="all">All cities</option>
              {cities.map((c) => (
                <option key={c} value={c}>
                  {cityName(c)} ({c})
                </option>
              ))}
            </select>
          </label>

          <label className="block">
            <span className="text-xs font-bold tracking-wide text-ink-soft uppercase">
              Travel month
            </span>
            <select
              className={fieldClass}
              value={filters.month}
              onChange={(e) => onChange({ month: e.target.value })}
            >
              <option value="all">Any month</option>
              {months.map((m) => (
                <option key={m.value} value={m.value}>
                  {m.label}
                </option>
              ))}
            </select>
          </label>

          <label className="block">
            <span className="text-xs font-bold tracking-wide text-ink-soft uppercase">
              Room occupancy
            </span>
            <select
              className={fieldClass}
              value={filters.travelers}
              onChange={(e) => onChange({ travelers: e.target.value })}
            >
              {occupancies.map((o) => (
                <option key={o.key} value={o.key}>
                  {o.label}
                </option>
              ))}
            </select>
          </label>

          <label className="block">
            <span className="text-xs font-bold tracking-wide text-ink-soft uppercase">
              Package length
            </span>
            <select
              className={fieldClass}
              value={filters.duration}
              onChange={(e) => onChange({ duration: e.target.value })}
            >
              {durationBuckets.map((d) => (
                <option key={d.key} value={d.key}>
                  {d.label}
                </option>
              ))}
            </select>
          </label>

          <a
            href="#packages"
            className="mt-2 inline-flex min-h-12 w-full items-center justify-center gap-2 bg-emerald-deep px-7 text-sm font-bold text-white transition-transform hover:-translate-y-0.5 lg:w-auto lg:self-end"
          >
            <Search className="size-4" aria-hidden />
            Find My Package
          </a>
        </div>
      </div>
    </section>
  );
}

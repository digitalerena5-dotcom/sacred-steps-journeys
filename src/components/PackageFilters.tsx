import { SlidersHorizontal } from "lucide-react";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { durationBuckets, defaultFilters, type Filters } from "@/lib/filters";
import { cityName, formatPKR } from "@/lib/site";
import { cn } from "@/lib/utils";

function Chip({
  active,
  children,
  onClick,
}: {
  active: boolean;
  children: React.ReactNode;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "border px-3.5 py-2 text-xs font-bold transition-colors",
        active
          ? "border-emerald-deep bg-emerald-deep text-white"
          : "border-border bg-white text-ink hover:border-emerald-royal",
      )}
    >
      {children}
    </button>
  );
}

function Controls({
  filters,
  onChange,
  airlines,
  cities,
}: {
  filters: Filters;
  onChange: (f: Partial<Filters>) => void;
  airlines: string[];
  cities: string[];
}) {
  return (
    <div className="space-y-6">
      <div>
        <p className="eyebrow mb-3 text-ink-soft">Departure city</p>
        <div className="flex flex-wrap gap-2">
          <Chip active={filters.city === "all"} onClick={() => onChange({ city: "all" })}>
            All
          </Chip>
          {cities.map((c) => (
            <Chip key={c} active={filters.city === c} onClick={() => onChange({ city: c })}>
              {cityName(c)}
            </Chip>
          ))}
        </div>
      </div>

      <div>
        <p className="eyebrow mb-3 text-ink-soft">Duration</p>
        <div className="flex flex-wrap gap-2">
          {durationBuckets.map((d) => (
            <Chip
              key={d.key}
              active={filters.duration === d.key}
              onClick={() => onChange({ duration: d.key })}
            >
              {d.label}
            </Chip>
          ))}
        </div>
      </div>

      <div>
        <p className="eyebrow mb-3 text-ink-soft">Airline</p>
        <div className="flex flex-wrap gap-2">
          <Chip active={filters.airline === "all"} onClick={() => onChange({ airline: "all" })}>
            All
          </Chip>
          {airlines.map((a) => (
            <Chip
              key={a}
              active={filters.airline === a}
              onClick={() => onChange({ airline: a })}
            >
              {a}
            </Chip>
          ))}
        </div>
      </div>

      <div>
        <p className="eyebrow mb-3 text-ink-soft">
          Max price · PKR {formatPKR(filters.maxPrice)}
        </p>
        <input
          type="range"
          min={150000}
          max={400000}
          step={5000}
          value={filters.maxPrice}
          onChange={(e) => onChange({ maxPrice: Number(e.target.value) })}
          aria-label="Maximum price per person"
          className="h-1 w-full cursor-pointer appearance-none bg-border accent-[oklch(0.3304_0.0579_177.25)]"
        />
      </div>

      <button
        type="button"
        onClick={() => onChange(defaultFilters)}
        className="text-xs font-bold text-emerald-royal underline underline-offset-4"
      >
        Reset all filters
      </button>
    </div>
  );
}

export function PackageFilters({
  filters,
  onChange,
  airlines,
  cities,
  count,
}: {
  filters: Filters;
  onChange: (f: Partial<Filters>) => void;
  airlines: string[];
  cities: string[];
  count: number;
}) {
  return (
    <>
      <div className="hidden border border-border bg-white p-6 lg:block">
        <Controls filters={filters} onChange={onChange} airlines={airlines} cities={cities} />
      </div>

      <div className="lg:hidden">
        <Sheet>
          <SheetTrigger asChild>
            <button
              type="button"
              className="flex w-full items-center justify-center gap-2 border border-emerald-deep py-3.5 text-sm font-bold text-emerald-deep"
            >
              <SlidersHorizontal className="size-4" aria-hidden />
              Filter Packages · {count} results
            </button>
          </SheetTrigger>
          <SheetContent side="bottom" className="max-h-[85vh] overflow-y-auto rounded-none bg-ivory">
            <SheetHeader className="px-0">
              <SheetTitle className="font-serif text-2xl text-emerald-deep">
                Filter Packages
              </SheetTitle>
            </SheetHeader>
            <div className="pb-8">
              <Controls filters={filters} onChange={onChange} airlines={airlines} cities={cities} />
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </>
  );
}

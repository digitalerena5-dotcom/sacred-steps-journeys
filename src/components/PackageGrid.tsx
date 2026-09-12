import { useMemo, useState } from "react";
import { packages as allPackages, type UmrahPackage } from "@/data/packages";
import { applyFilters, availableCities, type Filters } from "@/lib/filters";
import { PackageCard } from "./PackageCard";
import { PackageFilters } from "./PackageFilters";
import { PackageDetail } from "./PackageDetail";
import { Reveal } from "./Reveal";

export function PackageGrid({
  filters,
  onChange,
  packages = allPackages,
}: {
  filters: Filters;
  onChange: (f: Partial<Filters>) => void;
  packages?: UmrahPackage[];
}) {
  const [visibleCount, setVisibleCount] = useState(9);
  const [selected, setSelected] = useState<UmrahPackage | null>(null);

  const airlines = useMemo(
    () => Array.from(new Set(packages.map((p) => p.airline))).sort(),
    [packages],
  );
  const cities = useMemo(() => availableCities(packages), [packages]);
  const results = useMemo(() => applyFilters(packages, filters), [packages, filters]);
  const shown = results.slice(0, visibleCount);

  return (
    <section id="packages" className="scroll-mt-24 bg-sand-soft py-16 sm:py-20 lg:py-28">
      <div className="mx-auto max-w-[88rem] px-4 sm:px-8">
        <Reveal className="max-w-2xl">
          <p className="eyebrow text-emerald-royal">Umrah Packages 2026</p>
          <h2 className="mt-3 text-[clamp(1.9rem,4.5vw,3.4rem)] leading-[1.06] text-emerald-deep sm:mt-4">
            Choose Your Umrah Package
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-ink-soft sm:mt-4 sm:text-base">
            Packages designed around your comfort, budget and travel preferences — with confirmed
            group flights, Haram-area hotels and complete visa support.
          </p>
        </Reveal>

        <div className="mt-8 grid gap-8 sm:mt-12 lg:grid-cols-[18rem_minmax(0,1fr)]">
          <div className="lg:sticky lg:top-24 lg:self-start">
            <PackageFilters
              filters={filters}
              onChange={onChange}
              airlines={airlines}
              cities={cities}
              count={results.length}
            />
          </div>

          <div>
            <p className="mb-5 hidden text-sm font-semibold text-ink-soft lg:block">
              Showing {shown.length} of {results.length} available packages
            </p>

            {results.length === 0 ? (
              <div className="border border-border bg-white p-8 text-center sm:p-12">
                <p className="font-serif text-xl text-emerald-deep sm:text-2xl">No packages match yet</p>
                <p className="mt-2 text-xs text-ink-soft sm:text-sm">
                  Try widening your budget or choosing another departure city.
                </p>
              </div>
            ) : (
              <div className="grid gap-6 lg:grid-cols-2">
                {shown.map((p, i) => (
                  <Reveal key={p.id} as="div" delay={(i % 3) * 80} className="h-full">
                    <PackageCard
                      pkg={p}
                      travelers={filters.travelers}
                      featured={i === 0}
                      onView={setSelected}
                    />
                  </Reveal>
                ))}
              </div>
            )}

            {visibleCount < results.length && (
              <div className="mt-8 text-center sm:mt-10">
                <button
                  type="button"
                  onClick={() => setVisibleCount((v) => v + 9)}
                  className="flex min-h-12 w-full items-center justify-center border border-emerald-deep px-8 py-3.5 text-sm font-bold text-emerald-deep transition-colors hover:bg-emerald-deep hover:text-white sm:inline-flex sm:w-auto"
                >
                  Show More Packages
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      <PackageDetail pkg={selected} onClose={() => setSelected(null)} />
    </section>
  );
}

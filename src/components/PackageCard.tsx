import { CalendarDays, MapPin, Plane, Moon, Users } from "lucide-react";
import type { UmrahPackage } from "@/data/packages";
import { cityName, formatDate, formatPKR, waLink } from "@/lib/site";
import { priceFor } from "@/lib/filters";
import { cn } from "@/lib/utils";

export function PackageCard({
  pkg,
  travelers,
  featured = false,
  onView,
}: {
  pkg: UmrahPackage;
  travelers: string;
  featured?: boolean;
  onView: (pkg: UmrahPackage) => void;
}) {
  const price = priceFor(pkg, travelers);
  const name = `${cityName(pkg.from)} · ${pkg.nights} Nights Umrah`;

  return (
    <article
      className={cn(
        "flex h-full flex-col border border-border bg-white transition-shadow duration-300 hover:shadow-card",
        featured && "border-emerald-deep lg:col-span-2 lg:flex-row",
      )}
    >
      <div className={cn("flex flex-1 flex-col p-4 sm:p-7", featured && "lg:max-w-[58%]")}>
        <div className="flex flex-wrap items-center gap-2">
          {featured && (
            <span className="eyebrow bg-gold px-2.5 py-1 text-emerald-deep">Featured</span>
          )}
          <span className="eyebrow border border-emerald-royal/40 px-2.5 py-1 text-emerald-royal">
            {pkg.status}
          </span>
          {pkg.seatsLeft != null && pkg.seatsLeft <= 6 && (
            <span className="text-xs font-bold text-gold">{pkg.seatsLeft} seats left</span>
          )}
        </div>

        <h3
          className={cn(
            "mt-3 font-serif text-xl leading-tight text-emerald-deep sm:mt-4 sm:text-2xl",
            featured && "text-[clamp(1.5rem,3vw,2.3rem)]",
          )}
        >
          {name}
        </h3>
        <p className="mt-1 text-xs font-semibold tracking-wide text-ink-soft">
          {pkg.code} &middot; Group {pkg.groupCode}
        </p>

        <dl className="mt-4 grid grid-cols-2 gap-x-3 gap-y-3 text-xs sm:mt-5 sm:gap-y-4 sm:text-sm">
          <div className="flex min-w-0 items-start gap-2">
            <Plane className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden />
            <div className="min-w-0">
              <dt className="text-xs text-ink-soft">Airline</dt>
              <dd className="truncate font-semibold">{pkg.airline}</dd>
            </div>
          </div>
          <div className="flex min-w-0 items-start gap-2">
            <CalendarDays className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden />
            <div className="min-w-0">
              <dt className="text-xs text-ink-soft">Departure</dt>
              <dd className="truncate font-semibold">{formatDate(pkg.departDate)}</dd>
            </div>
          </div>
          <div className="flex min-w-0 items-start gap-2">
            <Moon className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden />
            <div className="min-w-0">
              <dt className="text-xs text-ink-soft">Duration</dt>
              <dd className="font-semibold">{pkg.nights} nights</dd>
            </div>
          </div>
          <div className="flex min-w-0 items-start gap-2">
            <MapPin className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden />
            <div className="min-w-0">
              <dt className="text-xs text-ink-soft">Route</dt>
              <dd className="font-semibold">{pkg.route}</dd>
            </div>
          </div>
        </dl>

        <div className="mt-6 space-y-3 border-t border-border pt-5 text-sm">
          <div>
            <p className="text-xs font-bold tracking-wide text-emerald-royal uppercase">
              Makkah · {pkg.makkah.nights} nights
            </p>
            <p className="mt-1 font-semibold text-ink">{pkg.makkah.name}</p>
            <p className="text-xs text-ink-soft">{pkg.makkah.distance}</p>
          </div>
          <div>
            <p className="text-xs font-bold tracking-wide text-emerald-royal uppercase">
              Madinah · {pkg.madinah.nights} nights
            </p>
            <p className="mt-1 font-semibold text-ink">{pkg.madinah.name}</p>
            <p className="text-xs text-ink-soft">{pkg.madinah.distance}</p>
          </div>
        </div>

        {featured && pkg.ziyarat.length > 0 && (
          <ul className="mt-5 flex flex-wrap gap-2">
            {pkg.ziyarat.map((z) => (
              <li
                key={z}
                className="border border-border px-2.5 py-1 text-xs font-semibold text-ink-soft"
              >
                {z}
              </li>
            ))}
          </ul>
        )}
      </div>

      <div
        className={cn(
          "flex flex-col justify-between gap-5 border-t border-border bg-sand-soft p-4 sm:p-7",
          featured && "lg:w-[42%] lg:border-t-0 lg:border-l",
        )}
      >
        <div>
          <p className="text-xs font-bold tracking-wide text-ink-soft uppercase">
            Price per person (PKR)
          </p>
          <p className="mt-1.5 font-serif text-[2.1rem] leading-none text-emerald-deep sm:mt-2 sm:text-[2.6rem]">
            {formatPKR(price)}
          </p>
          <p className="mt-1.5 flex items-center gap-1.5 text-xs font-semibold text-ink-soft">
            <Users className="size-3.5 text-gold shrink-0" aria-hidden /> {travelers} room · visa, transport
            &amp; return ticket included
          </p>

          <ul className="mt-4 space-y-1 text-xs text-ink-soft">
            {(["quad", "triple", "double"] as const).map((k) =>
              pkg.prices[k] ? (
                <li key={k} className="flex justify-between border-b border-border/70 py-1">
                  <span className="capitalize">{k}</span>
                  <span className="font-bold text-ink">{formatPKR(pkg.prices[k])}</span>
                </li>
              ) : null,
            )}
            {pkg.prices.infant ? (
              <li className="flex justify-between py-1">
                <span>Infant</span>
                <span className="font-bold text-ink">{formatPKR(pkg.prices.infant)}</span>
              </li>
            ) : null}
          </ul>
        </div>

        <div className="space-y-2.5">
          <button
            type="button"
            onClick={() => onView(pkg)}
            className="flex min-h-12 w-full items-center justify-center bg-emerald-deep py-3.5 text-sm font-bold text-white transition-transform hover:-translate-y-0.5"
          >
            View Package
          </button>
          <a
            href={waLink(
              `Assalamualaikum, I am interested in the ${name} Umrah package (${pkg.code}, departing ${formatDate(pkg.departDate)}).`,
            )}
            target="_blank"
            rel="noreferrer"
            className="flex min-h-12 w-full items-center justify-center border border-emerald-deep py-3.5 text-center text-sm font-bold text-emerald-deep transition-colors hover:bg-emerald-deep hover:text-white"
          >
            Ask on WhatsApp
          </a>
        </div>
      </div>
    </article>
  );
}

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import type { UmrahPackage } from "@/data/packages";
import { cityName, formatDate, formatPKR, waLink } from "@/lib/site";

const included = ["Accommodation", "Transport", "Umrah visa", "Return ticket", "Premium support"];

export function PackageDetail({ pkg, onClose }: { pkg: UmrahPackage | null; onClose: () => void }) {
  return (
    <Dialog open={!!pkg} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="max-h-[88vh] w-[calc(100%-2rem)] max-w-2xl overflow-y-auto rounded-none border-border bg-ivory p-5 sm:p-6">
        {pkg && (
          <>
            <DialogHeader>
              <p className="eyebrow text-emerald-royal">{pkg.code}</p>
              <DialogTitle className="text-left font-serif text-3xl leading-tight text-emerald-deep">
                {cityName(pkg.from)} · {pkg.nights} Nights Umrah
              </DialogTitle>
            </DialogHeader>

            <dl className="grid grid-cols-1 gap-4 border-y border-border py-5 text-sm min-[420px]:grid-cols-2 sm:grid-cols-4">
              {[
                ["Airline", pkg.airline],
                ["Route", pkg.route],
                ["Departure", formatDate(pkg.departDate)],
                ["Seats left", pkg.seatsLeft != null ? String(pkg.seatsLeft) : "Ask us"],
              ].map(([k, v]) => (
                <div key={k}>
                  <dt className="text-xs text-ink-soft">{k}</dt>
                  <dd className="mt-1 font-bold text-ink">{v}</dd>
                </div>
              ))}
            </dl>

            <div className="grid gap-5 sm:grid-cols-2">
              {[pkg.makkah, pkg.madinah].map((h, i) => (
                <div key={i} className="border border-border bg-white p-5">
                  <p className="eyebrow text-gold">{i === 0 ? "Makkah" : "Madinah"}</p>
                  <p className="mt-2 font-semibold text-ink">{h.name}</p>
                  <p className="mt-1 text-sm text-ink-soft">{h.nights} nights</p>
                  <p className="mt-1 text-xs text-ink-soft">{h.distance}</p>
                </div>
              ))}
            </div>

            <div className="border border-border bg-white p-5">
              <p className="eyebrow text-ink-soft">Price per person (PKR)</p>
              <ul className="mt-3 space-y-1 text-sm">
                {(["sharing", "quad", "triple", "double", "infant"] as const).map((k) =>
                  pkg.prices[k] ? (
                    <li key={k} className="flex justify-between border-b border-border/70 py-1.5">
                      <span className="capitalize text-ink-soft">{k}</span>
                      <span className="font-bold text-emerald-deep">
                        {formatPKR(pkg.prices[k])}
                      </span>
                    </li>
                  ) : null,
                )}
              </ul>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <p className="eyebrow text-ink-soft">Included services</p>
                <ul className="mt-2 space-y-1 text-sm text-ink">
                  {included.map((i) => (
                    <li key={i}>· {i}</li>
                  ))}
                </ul>
              </div>
              {pkg.ziyarat.length > 0 && (
                <div>
                  <p className="eyebrow text-ink-soft">Complimentary ziyarat</p>
                  <ul className="mt-2 space-y-1 text-sm text-ink">
                    {pkg.ziyarat.map((z) => (
                      <li key={z}>· {z}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            <a
              href={waLink(
                `Assalamualaikum, I would like to book the ${cityName(pkg.from)} ${pkg.nights} nights Umrah package (${pkg.code}), departing ${formatDate(pkg.departDate)}.`,
              )}
              target="_blank"
              rel="noreferrer"
              className="flex min-h-12 items-center justify-center bg-emerald-deep py-4 text-center text-sm font-bold text-white"
            >
              Book This Package on WhatsApp
            </a>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}

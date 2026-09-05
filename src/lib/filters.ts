import type { UmrahPackage } from "@/data/packages";

export type Filters = {
  city: string; // "all" or airport code
  duration: string; // "all" | "short" | "mid" | "long"
  airline: string; // "all" or airline name
  maxPrice: number; // PKR
  month: string; // "all" or YYYY-MM
  travelers: string; // occupancy key
};

export const defaultFilters: Filters = {
  city: "all",
  duration: "all",
  airline: "all",
  maxPrice: 400000,
  month: "all",
  travelers: "sharing",
};

export const durationBuckets = [
  { key: "all", label: "Any duration" },
  { key: "short", label: "Up to 14 nights" },
  { key: "mid", label: "15 – 20 nights" },
  { key: "long", label: "21+ nights" },
];

export function matchesDuration(nights: number, key: string) {
  if (key === "short") return nights <= 14;
  if (key === "mid") return nights >= 15 && nights <= 20;
  if (key === "long") return nights >= 21;
  return true;
}

export function priceFor(pkg: UmrahPackage, travelers: string) {
  const p = pkg.prices as Record<string, number | null>;
  return p[travelers] ?? pkg.prices.sharing;
}

export function applyFilters(list: UmrahPackage[], f: Filters) {
  return list.filter((p) => {
    if (f.city !== "all" && p.from !== f.city) return false;
    if (f.airline !== "all" && p.airline !== f.airline) return false;
    if (!matchesDuration(p.nights, f.duration)) return false;
    if (f.month !== "all" && !p.departDate.startsWith(f.month)) return false;
    const price = priceFor(p, f.travelers);
    if (price != null && price > f.maxPrice) return false;
    return true;
  });
}

export function availableCities(list: UmrahPackage[]) {
  return Array.from(new Set(list.map((p) => p.from))).sort();
}

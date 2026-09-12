// Central business information. Replace the placeholder contact details below
// with the company's real phone, WhatsApp and email before going live.
export const site = {
  name: "Sacred Steps Journeys",
  subname: "Full Umrah Package",
  tagline: "Your Sacred Journey, Beautifully Planned",
  phone: "+92 315 4534652",
  whatsapp: "923154534652", // digits only, international format
  email: "info@fullumrahpackage.com",
  address:
    "Office 1, Ground Floor Street 19 Ghani Masjid Road Near Bismillah Shifa Khana Sant Nager Lahore",
  leadership: [
    { name: "Sumiya Malik", title: "CEO" },
    { name: "Shahid Malik", title: "Director Operations" },
  ],
};

export function waLink(message: string) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}

export const departureCities = [
  { code: "KHI", name: "Karachi" },
  { code: "LHE", name: "Lahore" },
  { code: "ISB", name: "Islamabad" },
  { code: "MUX", name: "Multan" },
  { code: "PEW", name: "Peshawar" },
  { code: "SKT", name: "Sialkot" },
];

export function cityName(code: string) {
  return departureCities.find((c) => c.code === code)?.name ?? code;
}

export function formatPKR(value: number | null) {
  if (value == null) return "On request";
  return new Intl.NumberFormat("en-PK").format(value);
}

export function formatDate(iso: string) {
  return new Date(`${iso}T00:00:00`).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

// Central business information. Replace the placeholder contact details below
// with the company's real phone, WhatsApp and email before going live.
export const site = {
  name: "Full Umrah Package",
  tagline: "Premium Umrah travel from Pakistan",
  phone: "+92 300 0000000",
  whatsapp: "923000000000", // digits only, international format
  email: "info@fullumrahpackage.com",
  address: "Head Office, Lahore, Pakistan",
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

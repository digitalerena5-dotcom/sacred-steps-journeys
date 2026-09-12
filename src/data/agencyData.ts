// Central business configuration for Sacred Steps Journeys.
// All content, contact numbers, packages, visa descriptions, FAQs,
// and statistics can be easily modified here without altering UI code.

export interface CompanyInfo {
  name: string;
  tagline: string;
  description: string;
  phone: string;
  phoneRaw: string;
  whatsapp: string; // digits only with international code e.g. 923154534652
  whatsappMessage: string;
  email: string;
  address: string;
  city: string;
  country: string;
  officeHours: string;
}

export const companyInfo: CompanyInfo = {
  name: "Navafly Travels",
  tagline: "Your Trusted Partner for Hajj, Umrah & Air Ticketing",
  description:
    "Navafly Travels is a premier travel agency providing Hajj, Umrah, air ticketing on all major international airlines, and complete travel guidance from Pakistan.",
  phone: "+92 310 3923976",
  phoneRaw: "+923103923976",
  whatsapp: "923103923976",
  whatsappMessage: "Hello, I would like information about your Hajj, Umrah or Air Ticketing services.",
  email: "info@navaflytravels.com",
  address: "Office 1, Ground Floor, Ghani Masjid Road, Sant Nagar, Lahore",
  city: "Lahore",
  country: "Pakistan",
  officeHours: "Monday - Saturday: 10:00 AM - 08:00 PM (PKT)",
};

export function getWhatsAppUrl(customMessage?: string): string {
  const msg = customMessage || companyInfo.whatsappMessage;
  return `https://wa.me/${companyInfo.whatsapp}?text=${encodeURIComponent(msg)}`;
}

export interface QuickService {
  id: string;
  title: string;
  description: string;
  link: string;
  badge?: string;
}

export const quickServices: QuickService[] = [
  {
    id: "hajj",
    title: "Hajj Packages",
    description: "Complete Hajj travel arrangements with accommodation, transportation and visa assistance.",
    link: "/hajj-packages",
    badge: "Sacred Journey",
  },
  {
    id: "umrah",
    title: "Umrah Packages",
    description: "Affordable and comfortable Umrah packages designed for individuals, families and groups.",
    link: "/umrah-packages",
    badge: "Year-Round",
  },
  {
    id: "saudi-visa",
    title: "Saudi Visa",
    description: "Visa assistance for Saudi Arabia with complete travel guidance.",
    link: "/visa/saudi",
    badge: "Visa Assistance",
  },
  {
    id: "international-visas",
    title: "International Visas",
    description: "Short-stay and tourist visa assistance for popular international destinations.",
    link: "/visa-services",
    badge: "Tourist & Visit",
  },
  {
    id: "flight-booking",
    title: "Flight Booking",
    description: "Domestic and international flight booking assistance.",
    link: "/contact?service=flight-booking",
    badge: "Airlines Support",
  },
  {
    id: "hotel-booking",
    title: "Hotel Booking",
    description: "Hotel reservations near your destination with suitable options for every budget.",
    link: "/contact?service=hotel-booking",
    badge: "Verified Stays",
  },
];

export interface HajjUmrahCategory {
  title: string;
  summary: string;
  points: string[];
  ctaText: string;
  ctaLink: string;
}

export const hajjUmrahServices: { hajj: HajjUmrahCategory; umrah: HajjUmrahCategory } = {
  hajj: {
    title: "Hajj Packages",
    summary:
      "Comprehensive, hassle-free pilgrimage arrangements for Pakistani pilgrims following Ministry of Religious Affairs (MORA) & Saudi Nusuk guidelines.",
    points: [
      "Hajj visa assistance",
      "Flights",
      "Hotel accommodation",
      "Transportation",
      "Ziyarat arrangements",
      "Group and family packages",
      "Complete travel support",
    ],
    ctaText: "View Hajj Packages",
    ctaLink: "/hajj-packages",
  },
  umrah: {
    title: "Umrah Packages",
    summary:
      "Tailored spiritual journeys throughout the Islamic calendar with trusted hotel placements close to Haram in Makkah and Masjid an-Nabawi in Madinah.",
    points: [
      "Umrah visa assistance",
      "Flight booking",
      "Makkah accommodation",
      "Madinah accommodation",
      "Transportation",
      "Ziyarat",
      "Family/group packages",
    ],
    ctaText: "View Umrah Packages",
    ctaLink: "/umrah-packages",
  },
};

export interface VisaDestination {
  id: string;
  country: string;
  slug: string;
  tagline: string;
  shortDescription: string;
  ctaText: string;
  ctaLink: string;
  processingTime: string;
  stayDuration: string;
  commonRequirements: string[];
  notes: string;
  heroImage: string;
}

export const visaDestinations: VisaDestination[] = [
  {
    id: "baku",
    country: "Azerbaijan – Baku",
    slug: "baku",
    tagline: "Short-stay & ASAN electronic tourist visa assistance",
    shortDescription: "Short-stay and tourist visa assistance for travelers visiting Baku and Azerbaijan.",
    ctaText: "Get Visa Assistance",
    ctaLink: "/visa/baku",
    processingTime: "3 to 5 working days (Standard) / 3 to 5 hours (Express)",
    stayDuration: "Up to 30 days single entry (90 days validity)",
    commonRequirements: [
      "Valid Pakistani passport (minimum 6 months validity)",
      "Scanned copy of passport bio page in high resolution",
      "Confirmed flight itinerary & hotel reservation details",
      "Contact phone number & residential address in Pakistan",
    ],
    notes:
      "Azerbaijan e-visa (ASAN Visa) is processed electronically. Final approval remains under the jurisdiction of the State Migration Service of Azerbaijan.",
    heroImage: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "turkey",
    country: "Turkey",
    slug: "turkey",
    tagline: "Tourist & short-stay visa file preparation & guidance",
    shortDescription: "Tourist and short-stay visa assistance for travelers planning to explore Turkey.",
    ctaText: "Get Visa Assistance",
    ctaLink: "/visa/turkey",
    processingTime: "15 to 21 working days (Sticker) / Instant (Conditional e-Visa)",
    stayDuration: "As granted by the Turkish Embassy / Consulate",
    commonRequirements: [
      "Original passport with at least 6 months validity",
      "Bank statement for the last 6 months with account maintenance letter",
      "Two passport-sized biometric photographs (5x5 cm white background)",
      "National Identity Card (CNIC) copy",
      "Job letter / Salary slips or Business registration documents (NTN, tax returns)",
      "Confirmed flight reservation & hotel booking",
    ],
    notes:
      "Pakistani passport holders with valid USA, UK, Ireland or Schengen visas may qualify for Turkish conditional e-Visa. For others, full file preparation for Anatolia visa submission is provided.",
    heroImage: "https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "dubai",
    country: "Dubai / UAE",
    slug: "dubai",
    tagline: "Tourist & visit visa solutions for families & solo travelers",
    shortDescription: "Visit visa solutions for Dubai and the UAE for tourism, family visits and short stays.",
    ctaText: "Get Visa Assistance",
    ctaLink: "/visa/dubai",
    processingTime: "2 to 4 working days",
    stayDuration: "30 Days or 60 Days Single / Multiple Entry",
    commonRequirements: [
      "Original passport bio-page scan with minimum 6 months validity",
      "Passport size photograph with white background",
      "Valid CNIC copy (both sides)",
      "Hotel reservation or host residency details in the UAE",
      "Mandatory COVID / Travel insurance coverage",
    ],
    notes:
      "UAE immigration authorities review and approve visit visas. All files are submitted through accredited UAE immigration portals.",
    heroImage: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "saudi",
    country: "Saudi Arabia",
    slug: "saudi",
    tagline: "Umrah, tourist e-visa & family visit visa support",
    shortDescription: "Visa assistance for travelers visiting Saudi Arabia for Umrah, tourism and other permitted purposes.",
    ctaText: "Get Visa Assistance",
    ctaLink: "/visa/saudi",
    processingTime: "24 to 72 hours (e-Visa / Nusuk Umrah)",
    stayDuration: "Up to 90 days (Tourist e-Visa) or standard Umrah permit window",
    commonRequirements: [
      "Valid Pakistani passport with at least 6 months validity",
      "Digital passport photograph with white background",
      "CNIC copy",
      "Confirmed round-trip flight booking & licensed hotel booking in Makkah/Madinah",
      "Nusuk account details for prayer/Rawdah appointment guidance",
    ],
    notes:
      "Umrah visa requires compliant hotel and transport booking under licensed Saudi Ministry of Hajj & Umrah operators.",
    heroImage: "https://images.unsplash.com/photo-1591604129939-f1efa4d9f7fa?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "other",
    country: "Other Destinations",
    slug: "other",
    tagline: "Guidance for Malaysia, Thailand, Egypt, UK & Schengen visits",
    shortDescription: "Visa assistance for selected international destinations.",
    ctaText: "Ask About Visa",
    ctaLink: "/contact?service=international-visas",
    processingTime: "Varies by country and embassy schedule",
    stayDuration: "Subject to embassy review and applicant credentials",
    commonRequirements: [
      "Passport with at least 6 months validity",
      "Financial stability proofs (Bank statements, tax returns)",
      "Purpose of travel documentation and accommodation bookings",
      "Complete application form submission guidance",
    ],
    notes:
      "We provide visa consultation, document verification, appointment assistance, and file organization for eligible destinations.",
    heroImage: "https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=1200&q=80",
  },
];

export interface TourDestination {
  id: string;
  name: string;
  country: string;
  image: string;
  shortDescription: string;
  link: string;
}

export const featuredDestinations: TourDestination[] = [
  {
    id: "baku",
    name: "Baku",
    country: "Azerbaijan",
    image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=800&q=80",
    shortDescription: "Experience the historic Old City Icherisheher, modern Flame Towers, and Caspian Sea boulevard.",
    link: "/visa/baku",
  },
  {
    id: "istanbul",
    name: "Istanbul",
    country: "Turkey",
    image: "https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?auto=format&fit=crop&w=800&q=80",
    shortDescription: "Where East meets West: Explore the Blue Mosque, Hagia Sophia, Grand Bazaar, and Bosphorus cruises.",
    link: "/visa/turkey",
  },
  {
    id: "cappadocia",
    name: "Cappadocia",
    country: "Turkey",
    image: "https://images.unsplash.com/photo-1641128324972-af3212f0f6bd?auto=format&fit=crop&w=800&q=80",
    shortDescription: "Famous fairy chimneys, hot air balloon sunrises, cave hotels, and ancient underground cities.",
    link: "/tour-packages",
  },
  {
    id: "dubai",
    name: "Dubai",
    country: "United Arab Emirates",
    image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=800&q=80",
    shortDescription: "World-class shopping, Burj Khalifa views, desert safaris, and family-friendly theme parks.",
    link: "/visa/dubai",
  },
  {
    id: "makkah",
    name: "Makkah",
    country: "Saudi Arabia",
    image: "https://images.unsplash.com/photo-1591604129939-f1efa4d9f7fa?auto=format&fit=crop&w=800&q=80",
    shortDescription: "The holy sanctuary: perform Tawaf around the sacred Kaaba with verified hotels near Masjid al-Haram.",
    link: "/umrah-packages",
  },
  {
    id: "madinah",
    name: "Madinah",
    country: "Saudi Arabia",
    image: "https://images.unsplash.com/photo-1564769625905-50e93615e769?auto=format&fit=crop&w=800&q=80",
    shortDescription: "The City of the Prophet (PBUH): find peace at Masjid an-Nabawi, Rawdah ash-Sharifah, and historic ziyarat.",
    link: "/umrah-packages",
  },
];

export interface PackageItem {
  id: string;
  name: string;
  category: "umrah" | "hajj" | "tour";
  pricePlaceholder: string; // "PKR XX,XXX" as requested
  inclusions: string[];
  idealFor: string;
  duration: string;
  link: string;
}

export const popularPackages: PackageItem[] = [
  {
    id: "umrah-pkg",
    name: "Umrah Package",
    category: "umrah",
    pricePlaceholder: "PKR XX,XXX",
    duration: "14 – 21 Days Options",
    idealFor: "Individuals, couples & families seeking verified hotels near the Haramain.",
    inclusions: ["Visa Assistance", "Return Flight", "Hotel", "Transportation"],
    link: "/umrah-packages",
  },
  {
    id: "hajj-pkg",
    name: "Hajj Package",
    category: "hajj",
    pricePlaceholder: "PKR XX,XXX",
    duration: "Shifting & Non-Shifting Options",
    idealFor: "Pilgrims seeking comprehensive guidance, comfortable Maktab & VIP transfers.",
    inclusions: ["Visa Assistance", "Accommodation", "Transportation", "Travel Support"],
    link: "/hajj-packages",
  },
  {
    id: "baku-pkg",
    name: "Baku Short Stay",
    category: "tour",
    pricePlaceholder: "PKR XX,XXX",
    duration: "4 Days / 3 Nights",
    idealFor: "Quick weekend breaks and romantic city tours with seamless ASAN e-visa.",
    inclusions: ["Visa Assistance", "Travel Guidance", "Hotel Options"],
    link: "/visa/baku",
  },
  {
    id: "turkey-pkg",
    name: "Turkey Tour",
    category: "tour",
    pricePlaceholder: "PKR XX,XXX",
    duration: "7 Days / 6 Nights",
    idealFor: "Istanbul historic sightseeing, Bosphorus cruise & optional Cappadocia flight.",
    inclusions: ["Visa Assistance", "Hotel", "Travel Guidance"],
    link: "/visa/turkey",
  },
];

export interface TrustStat {
  value: string;
  label: string;
  note: string;
}

export const trustStats: TrustStat[] = [
  {
    value: "500+",
    label: "Happy Travelers",
    note: "Pilgrims and tourists assisted from all across Pakistan",
  },
  {
    value: "1000+",
    label: "Visa Applications Assisted",
    note: "Properly prepared and submitted visa files",
  },
  {
    value: "10+",
    label: "Years of Experience",
    note: "Dedicated travel consultants and Saudi logistics team",
  },
  {
    value: "50+",
    label: "Travel Packages",
    note: "Curated itineraries for budget, executive and family travel",
  },
];

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  location: string;
  service: string;
  rating: number;
}

export const testimonials: TestimonialItem[] = [
  {
    id: "1",
    quote: "Excellent service and very helpful throughout our Umrah planning.",
    author: "Tariq Mahmood & Family",
    location: "Lahore, Pakistan",
    service: "Family Umrah Package",
    rating: 5,
  },
  {
    id: "2",
    quote: "Very professional assistance with our Turkey visa process.",
    author: "Zainab Farooq",
    location: "Islamabad, Pakistan",
    service: "Turkey Tourist Visa Assistance",
    rating: 5,
  },
  {
    id: "3",
    quote: "Smooth travel arrangements and excellent communication.",
    author: "Muhammad Bilal",
    location: "Karachi, Pakistan",
    service: "Baku Tour & Short Stay",
    rating: 5,
  },
];

export interface FAQItem {
  question: string;
  answer: string;
}

export const faqs: FAQItem[] = [
  {
    question: "What documents are required for Umrah?",
    answer:
      "Generally, you need an original Pakistani passport with at least 6 months validity from your travel date, valid computerized national identity card (CNIC/NICOP), recent passport-sized color photographs with a white background, and confirmed round-trip flights and licensed hotel accommodations. Saudi Nusuk regulatory guidelines are followed for all travelers.",
  },
  {
    question: "How can I apply for a tourist visa?",
    answer:
      "You can choose your intended destination and submit your passport bio-page scan and preliminary information via our website or WhatsApp. Our travel consultants will review your travel history and specific embassy guidelines, provide you with an exact document checklist, and assist with application form completion, appointment booking, and submission.",
  },
  {
    question: "Do you provide Hajj packages?",
    answer:
      "Yes. We offer complete Hajj travel assistance adhering to the Ministry of Religious Affairs (Pakistan) and Saudi Nusuk portal regulations. Packages include shifting or non-shifting hotel accommodations, camp/Maktab categories in Mina and Arafat, return air tickets, intercity transportation, and experienced religious guidance.",
  },
  {
    question: "Do you arrange flights and hotels?",
    answer:
      "Yes, we arrange domestic and international flights on all major carriers (including PIA, Saudi Arabian Airlines, Airblue, Serene, flydubai, Emirates, and Qatar Airways) as well as certified hotel reservations ranging from budget 3-star properties to luxury 5-star hotels near the holy sites.",
  },
  {
    question: "Do you provide Baku visa assistance?",
    answer:
      "Yes. We provide complete application assistance for the Azerbaijan ASAN electronic visa (standard 3-5 days or urgent 3-5 hours processing) along with flight ticketing and hotel booking options across Baku.",
  },
  {
    question: "Do you provide Turkey visa assistance?",
    answer:
      "Yes. We guide Pakistani travelers through the Turkey visa procedure. If you hold a valid USA, UK, Ireland, or Schengen visa, we assist with immediate conditional e-Visa processing. For standard sticker visas, we prepare your complete appointment dossier for submission through the official Anatolia Visa centers.",
  },
  {
    question: "How long does visa processing take?",
    answer:
      "Visa processing times depend strictly on the respective embassy, consulate, or immigration authority. Electronic visas (such as Azerbaijan or UAE) typically take 24 to 72 hours, while sticker visas (such as Turkey or Schengen) generally require 15 to 25 working days. We always advise planning well ahead of your intended departure date.",
  },
  {
    question: "Can families book together?",
    answer:
      "Absolutely. We specialize in customized family packages with quadruple, triple, and double room configurations in Makkah and Madinah, private family airport transfers, and coordinated group visa assistance.",
  },
  {
    question: "Do you provide transportation?",
    answer:
      "Yes. In Saudi Arabia, we arrange luxury private GMCs, Toyota Coasters, and HiAce buses, as well as high-speed Haramain train tickets connecting Makkah, Jeddah, and Madinah. Transportation for international city tours can also be arranged with private chauffeurs or group coaches.",
  },
  {
    question: "How can I get a customized travel package?",
    answer:
      "You can use our online 'Request a Quote' form, call our Lahore office directly, or message us on WhatsApp with your travel dates, preferred hotel category, number of passengers, and budget. Our travel consultant will craft a bespoke itinerary tailored to your schedule.",
  },
];

export const whyChooseUsPoints = [
  {
    title: "Experienced Travel Assistance",
    description:
      "Over a decade of hands-on expertise assisting thousands of Pakistani pilgrims and leisure travelers with verified advice.",
  },
  {
    title: "Complete Visa Support",
    description:
      "Rigorous document verification, application file preparation, and transparent embassy compliance checks for every file.",
  },
  {
    title: "Hajj & Umrah Specialists",
    description:
      "Direct partnerships with licensed Saudi Umrah operators, verified Makkah and Madinah hotels, and dedicated ground support.",
  },
  {
    title: "Flight & Hotel Assistance",
    description:
      "Best available fares on leading international airlines paired with clean, accessible accommodations for every budget.",
  },
  {
    title: "Personalized Customer Service",
    description:
      "Direct access to your dedicated travel consultant from initial inquiry until you safely return home.",
  },
];

export const howItWorksSteps = [
  {
    step: "01",
    title: "Choose Your Service",
    description:
      "Select your required Hajj, Umrah, international tour, or visa assistance destination from our portfolio.",
  },
  {
    step: "02",
    title: "Contact Our Travel Consultant",
    description:
      "Reach out via our simple online quote form, direct phone call, or quick WhatsApp chat for an immediate consultation.",
  },
  {
    step: "03",
    title: "Submit Required Information",
    description:
      "Provide your passport copies and required trip details for thorough verification and file preparation.",
  },
  {
    step: "04",
    title: "Travel With Confidence",
    description:
      "Receive your confirmed travel documents, e-visas, hotel vouchers, and 24/7 helpline contacts before departure.",
  },
];

export const visaDisclaimerText =
  "Visa approval and processing times are subject to the relevant embassy, immigration authority and applicable regulations. Our services provide application assistance and travel guidance and do not guarantee visa approval.";

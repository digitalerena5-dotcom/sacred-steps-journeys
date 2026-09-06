import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { BookingSearch } from "@/components/BookingSearch";
import { TrustStats } from "@/components/TrustStats";
import { PackageGrid } from "@/components/PackageGrid";
import { DestinationSection } from "@/components/DestinationSection";
import { ServicesBento } from "@/components/ServicesBento";
import { WhyChooseUs } from "@/components/WhyChooseUs";
import { JourneySteps } from "@/components/JourneySteps";
import { Testimonials } from "@/components/Testimonials";
import { FAQ, faqs } from "@/components/FAQ";
import { FinalCTA } from "@/components/FinalCTA";
import { Footer } from "@/components/Footer";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { packages } from "@/data/packages";
import { applyFilters, defaultFilters, type Filters } from "@/lib/filters";
import { site } from "@/lib/site";

const title = "Umrah Packages 2026 from Pakistan | Full Umrah Package";
const description =
  "Premium Umrah packages 2026 from Karachi, Lahore, Islamabad and Multan. Verified Makkah and Madinah hotels, Umrah visa, transport and return tickets included.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const [filters, setFilters] = useState<Filters>(defaultFilters);
  const update = (f: Partial<Filters>) => setFilters((prev) => ({ ...prev, ...f }));
  const resultCount = useMemo(() => applyFilters(packages, filters).length, [filters]);

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "TravelAgency",
        name: site.name,
        description,
        telephone: site.phone,
        email: site.email,
        address: { "@type": "PostalAddress", addressCountry: "PK", streetAddress: site.address },
        areaServed: "Pakistan",
        founder: { "@type": "Person", name: "Sumiya Malik", jobTitle: "CEO" },
        employee: site.leadership.map((l) => ({
          "@type": "Person",
          name: l.name,
          jobTitle: l.title,
        })),
      },
      {
        "@type": "FAQPage",
        mainEntity: faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };

  return (
    <div className="min-h-screen bg-ivory">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <Header />
      <main>
        <Hero />
        <BookingSearch
          filters={filters}
          onChange={update}
          packages={packages}
          resultCount={resultCount}
        />
        <TrustStats />
        <PackageGrid filters={filters} onChange={update} />
        <DestinationSection />
        <ServicesBento />
        <WhyChooseUs />
        <JourneySteps />
        <Testimonials />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}

import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { QuickServices } from "@/components/QuickServices";
import { HajjUmrahSection } from "@/components/HajjUmrahSection";
import { PopularPackagesSection } from "@/components/PopularPackagesSection";
import { InternationalToursSection } from "@/components/InternationalToursSection";
import { AirlineCarousel } from "@/components/AirlineCarousel";
import { PromotionalAdCarousel } from "@/components/PromotionalAdCarousel";
import { UmrahFlyerCarousel } from "@/components/UmrahFlyerCarousel";
import { WhyChooseUs } from "@/components/WhyChooseUs";
import { HowItWorksSection } from "@/components/HowItWorksSection";
import { AboutSection } from "@/components/AboutSection";
import { TrustStats } from "@/components/TrustStats";
import { Testimonials } from "@/components/Testimonials";
import { FAQ } from "@/components/FAQ";
import { QuoteContactSection } from "@/components/QuoteContactSection";
import { Footer } from "@/components/Footer";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { companyInfo, faqs } from "@/data/agencyData";

const title = `${companyInfo.name} | Hajj & Umrah Travel Agency Pakistan`;
const description =
  "Your trusted partner for Hajj and Umrah travel from Pakistan. Complete pilgrimage solutions with verified Makkah and Madinah hotels, flights on all major airlines, and dedicated ground assistance.";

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
  component: IndexPage,
});

function IndexPage() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "TravelAgency",
        name: companyInfo.name,
        description,
        telephone: companyInfo.phone,
        email: companyInfo.email,
        address: {
          "@type": "PostalAddress",
          addressCountry: "PK",
          addressLocality: companyInfo.city,
          streetAddress: companyInfo.address,
        },
        areaServed: "Pakistan",
      },
      {
        "@type": "FAQPage",
        mainEntity: faqs.map((f) => ({
          "@type": "Question",
          name: f.question,
          acceptedAnswer: { "@type": "Answer", text: f.answer },
        })),
      },
    ],
  };

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-white text-slate-900 scroll-smooth">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <Header />
      <main>
        <Hero />
        <QuickServices />
        <UmrahFlyerCarousel />
        <PromotionalAdCarousel />
        <HajjUmrahSection />
        <PopularPackagesSection />
        <InternationalToursSection />
        <AirlineCarousel />
        <WhyChooseUs />
        <HowItWorksSection />
        <AboutSection />
        <TrustStats />
        <Testimonials />
        <FAQ />
        <QuoteContactSection />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}

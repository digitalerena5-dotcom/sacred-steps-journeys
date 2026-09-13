import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { companyInfo } from "@/data/agencyData";

export const Route = createFileRoute("/privacy-policy")({
  head: () => ({
    meta: [
      { title: `Privacy Policy | ${companyInfo.name}` },
      {
        name: "description",
        content: `Privacy Policy and passenger data protection statement of ${companyInfo.name}.`,
      },
    ],
  }),
  component: PrivacyPolicyPage,
});

function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans">
      <Header />
      <main className="pt-24 sm:pt-32 font-sans">
        <section className="bg-gradient-to-b from-sky-50/80 via-white to-slate-50 py-14 sm:py-20 text-slate-900 border-b border-slate-200 font-sans">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="font-sans text-3xl font-bold tracking-tight sm:text-4xl text-[#0c2340]">
              Privacy Policy
            </h1>
            <p className="mt-3 text-sm text-slate-600 font-sans">
              Last updated: January 2026 • {companyInfo.name}
            </p>
          </div>
        </section>

        <section className="py-14 sm:py-20 border-b border-slate-200 font-sans">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 prose prose-slate">
            <h2 className="font-sans text-xl font-bold text-[#0c2340]">1. Introduction</h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              At {companyInfo.name}, we hold the privacy and trust of our clients, pilgrims, and website visitors with paramount respect. This Privacy Policy details how we collect, handle, utilize, and protect personal and identification information collected for Hajj, Umrah, flight bookings, hotel reservations, and visa assistance.
            </p>

            <h2 className="font-serif text-xl font-bold text-[#0c2340] mt-8">2. Information We Collect</h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              To process travel bookings and assist with visa file preparation, we may request:
            </p>
            <ul className="text-sm text-slate-600 space-y-1 list-disc pl-5">
              <li>Full names, dates of birth, and nationality as stated on official passports.</li>
              <li>Scanned copies of original Pakistani passports and CNIC/NICOP.</li>
              <li>Contact telephone numbers, email addresses, and residential addresses.</li>
              <li>Emergency contact information and family relationship documentation (where required by pilgrimage authorities).</li>
              <li>Financial documentation (e.g. bank statements) when specifically required by relevant embassies for visa filing.</li>
            </ul>

            <h2 className="font-serif text-xl font-bold text-[#0c2340] mt-8">3. How Your Information Is Used</h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Collected information is strictly utilized for:
            </p>
            <ul className="text-sm text-slate-600 space-y-1 list-disc pl-5">
              <li>Issuing confirmed flight reservations and hotel vouchers.</li>
              <li>Filing electronic visa applications through official government portals (e.g., Nusuk, ASAN, GDRFA).</li>
              <li>Direct customer communication regarding itinerary updates, flight timings, and ground transfers.</li>
            </ul>

            <h2 className="font-serif text-xl font-bold text-[#0c2340] mt-8">4. Data Security</h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              We implement industry-standard physical, electronic, and managerial safeguards to protect client documents against unauthorized access, theft, or disclosure. We do not sell, rent, or trade client personal information to third-party marketing companies.
            </p>

            <h2 className="font-serif text-xl font-bold text-[#0c2340] mt-8">5. Contact Information</h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              For any questions regarding your data or to request deletion of your contact records after travel completion, please reach out to our privacy officer at{" "}
              <a href={`mailto:${companyInfo.email}`} className="text-[#0c2340] font-semibold underline">
                {companyInfo.email}
              </a>.
            </p>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}

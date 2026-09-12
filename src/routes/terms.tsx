import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { companyInfo } from "@/data/agencyData";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: `Terms & Conditions | ${companyInfo.name}` },
      {
        name: "description",
        content: `Terms and Conditions for booking travel packages and visa assistance with ${companyInfo.name}.`,
      },
    ],
  }),
  component: TermsPage,
});

function TermsPage() {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Header />
      <main className="pt-24 sm:pt-32">
        <section className="bg-[#0c2340] py-14 sm:py-16 text-white">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="font-serif text-3xl font-bold tracking-tight sm:text-4xl">
              Terms &amp; Conditions
            </h1>
            <p className="mt-3 text-sm text-slate-200">
              Booking policies, ticketing terms, and service conditions • {companyInfo.name}
            </p>
          </div>
        </section>

        <section className="py-16 sm:py-20 border-b border-slate-200">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 prose prose-slate">
            <h2 className="font-serif text-xl font-bold text-[#0c2340]">1. Booking &amp; Reservations</h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              All bookings for Hajj, Umrah, holiday packages, and airline flights are subject to confirmation upon receipt of agreed advance payments and passport documents. Initial package quotes remain subject to airline tariff adjustments and currency exchange fluctuation until final ticketing.
            </p>

            <h2 className="font-serif text-xl font-bold text-[#0c2340] mt-8">2. Scope of Visa Services</h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              {companyInfo.name} provides professional visa application assistance, document evaluation, and appointment booking support. We do not act as an embassy or immigration department. Visa granting authority rests solely with the competent embassy or immigration authority.
            </p>

            <h2 className="font-serif text-xl font-bold text-[#0c2340] mt-8">3. Cancellations &amp; Refunds</h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Cancellations are governed by the respective airline, hotel, and Saudi ministry regulations. Visa application processing fees paid to government portals or embassy centers are strictly non-refundable under all circumstances once submitted.
            </p>

            <h2 className="font-serif text-xl font-bold text-[#0c2340] mt-8">4. Passenger Responsibilities</h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Travelers are responsible for ensuring that their passports hold at least six (6) months of remaining validity from their travel date, and that all provided personal credentials and travel declarations are true, accurate, and genuine.
            </p>

            <h2 className="font-serif text-xl font-bold text-[#0c2340] mt-8">5. Governing Law</h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              These terms are interpreted and enforced under the applicable laws and consumer protections of the Islamic Republic of Pakistan. Any dispute shall be submitted to the competent courts of Lahore, Pakistan.
            </p>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}

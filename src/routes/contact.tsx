import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { QuoteContactSection } from "@/components/QuoteContactSection";
import { companyInfo, getWhatsAppUrl } from "@/data/agencyData";
import { Phone, MessageSquare, Mail, MapPin, Clock, ShieldCheck } from "lucide-react";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: `Contact Us & Get a Quote | ${companyInfo.name}` },
      {
        name: "description",
        content: `Contact ${companyInfo.name} in Lahore, Pakistan. Speak with our travel consultants for Hajj, Umrah, and international visa assistance.`,
      },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Header />
      <main className="pt-24 sm:pt-32 font-sans">
        {/* Banner */}
        <section className="bg-gradient-to-b from-sky-50/80 via-white to-slate-50 py-14 sm:py-20 text-slate-900 border-b border-slate-200 font-sans">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
            <span className="text-xs font-bold uppercase tracking-wider text-blue-600 font-sans">
              Get In Touch
            </span>
            <h1 className="mt-2 font-sans text-3xl font-bold tracking-tight sm:text-5xl text-[#0c2340]">
              Contact Our Travel Consultants
            </h1>
            <p className="mt-4 mx-auto max-w-2xl text-base text-slate-600 sm:text-lg font-sans">
              Have questions about your Hajj registration, Umrah hotel distance, or international visa requirements? Our consultants are here to guide you.
            </p>
          </div>
        </section>

        {/* Contact Info Cards */}
        <section className="py-12 bg-slate-50 border-b border-slate-200 font-sans">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="rounded-sm border border-slate-200 bg-white p-6 shadow-xs font-sans">
                <Phone className="size-6 text-blue-600" />
                <h3 className="mt-4 font-sans text-lg font-bold text-slate-900">Phone</h3>
                <p className="mt-1 text-xs text-slate-500">Call during working hours</p>
                <a
                  href={`tel:${companyInfo.phoneRaw}`}
                  className="mt-3 block text-sm font-bold text-[#0c2340] hover:underline"
                >
                  {companyInfo.phone}
                </a>
              </div>

              <div className="rounded-sm border border-slate-200 bg-white p-6 shadow-xs font-sans">
                <MessageSquare className="size-6 text-[#25D366]" />
                <h3 className="mt-4 font-sans text-lg font-bold text-slate-900">WhatsApp</h3>
                <p className="mt-1 text-xs text-slate-500">Quick document assessment</p>
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-3 block text-sm font-bold text-[#25D366] hover:underline"
                >
                  {companyInfo.phone}
                </a>
              </div>

              <div className="rounded-sm border border-slate-200 bg-white p-6 shadow-xs font-sans">
                <Mail className="size-6 text-blue-600" />
                <h3 className="mt-4 font-sans text-lg font-bold text-slate-900">Email</h3>
                <p className="mt-1 text-xs text-slate-500">Official inquiries</p>
                <a
                  href={`mailto:${companyInfo.email}`}
                  className="mt-3 block text-sm font-bold text-[#0c2340] hover:underline break-all"
                >
                  {companyInfo.email}
                </a>
              </div>

              <div className="rounded-sm border border-slate-200 bg-white p-6 shadow-xs font-sans">
                <Clock className="size-6 text-blue-600" />
                <h3 className="mt-4 font-sans text-lg font-bold text-slate-900">Working Hours</h3>
                <p className="mt-1 text-xs text-slate-500">Monday to Saturday</p>
                <p className="mt-3 text-xs font-semibold text-slate-800">
                  {companyInfo.officeHours}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Form */}
        <QuoteContactSection />

        {/* Office Location */}
        <section className="py-14 border-b border-slate-200 bg-white font-sans">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="rounded-sm border border-slate-200 p-6 sm:p-8 bg-slate-50">
              <div className="flex items-start gap-4">
                <div className="flex size-12 shrink-0 items-center justify-center rounded-sm bg-[#0c2340] text-sky-400">
                  <MapPin className="size-6" />
                </div>
                <div>
                  <h3 className="font-sans text-xl font-bold text-[#0c2340]">
                    Head Office &amp; Pilgrim Service Desk
                  </h3>
                  <p className="mt-2 text-sm text-slate-700 font-medium">
                    {companyInfo.address}, {companyInfo.city}, {companyInfo.country}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    Consultations in person are warmly welcomed. Please call or WhatsApp ahead to schedule dedicated time with your travel consultant.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}

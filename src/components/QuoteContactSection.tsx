import { useState } from "react";
import { MessageSquare, Phone, Mail, MapPin, Send, CheckCircle2 } from "lucide-react";
import { companyInfo, getWhatsAppUrl } from "@/data/agencyData";

export function QuoteContactSection({ initialService }: { initialService?: string }) {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    fullName: "",
    phoneNumber: "",
    email: "",
    serviceRequired: initialService || "Umrah Package",
    destination: "Saudi Arabia",
    travelDate: "",
    numberOfTravelers: "2",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
  };

  return (
    <section id="contact" className="relative bg-white py-16 sm:py-24 border-b border-slate-200 scroll-mt-20">
      <div id="quote" className="absolute -top-20" aria-hidden="true" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-bold uppercase tracking-wider text-blue-600">
            Begin Your Consultation
          </p>
          <h2 className="mt-2 font-serif text-3xl font-bold tracking-tight text-[#0c2340] sm:text-4xl">
            Planning Your Next Journey?
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
            Speak with our travel consultant and get a customized package or visa assistance.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Form Side */}
          <div className="rounded-sm border border-slate-200 bg-slate-50/50 p-6 sm:p-8 lg:col-span-7">
            {formSubmitted ? (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <div className="flex size-14 items-center justify-center rounded-full bg-[#0c2340] text-sky-400">
                  <CheckCircle2 className="size-8" />
                </div>
                <h3 className="mt-5 font-serif text-2xl font-bold text-[#0c2340]">
                  Quote Request Received
                </h3>
                <p className="mt-3 max-w-md text-sm text-slate-600">
                  JazakAllah Khair! Our travel consultant will review your details and contact you via phone or WhatsApp shortly.
                </p>
                <button
                  type="button"
                  onClick={() => setFormSubmitted(false)}
                  className="mt-6 text-xs font-bold text-[#0c2340] underline hover:text-blue-600"
                >
                  Submit another request
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Muhammad Usman"
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      className="mt-1.5 w-full rounded-sm border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#0c2340] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="e.g. +92 300 1234567"
                      value={formData.phoneNumber}
                      onChange={(e) => setFormData({ ...formData, phoneNumber: e.target.value })}
                      className="mt-1.5 w-full rounded-sm border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#0c2340] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="e.g. usman@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="mt-1.5 w-full rounded-sm border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#0c2340] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700">
                      Service Required *
                    </label>
                    <select
                      value={formData.serviceRequired}
                      onChange={(e) => setFormData({ ...formData, serviceRequired: e.target.value })}
                      className="mt-1.5 w-full rounded-sm border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#0c2340] focus:outline-none"
                    >
                      <option value="Hajj Package">Hajj Package</option>
                      <option value="Umrah Package">Umrah Package</option>
                      <option value="Saudi Visa Assistance">Saudi Visa Assistance</option>
                      <option value="Baku / Azerbaijan Visa">Baku / Azerbaijan Visa</option>
                      <option value="Turkey Tourist Visa">Turkey Tourist Visa</option>
                      <option value="Dubai / UAE Visit Visa">Dubai / UAE Visit Visa</option>
                      <option value="International Visas (Other)">International Visas (Other)</option>
                      <option value="Flight Booking">Flight Booking</option>
                      <option value="Hotel Booking">Hotel Booking</option>
                      <option value="Complete Travel Assistance">Complete Travel Assistance</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700">
                      Destination
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Makkah & Madinah / Baku"
                      value={formData.destination}
                      onChange={(e) => setFormData({ ...formData, destination: e.target.value })}
                      className="mt-1.5 w-full rounded-sm border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#0c2340] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700">
                      Travel Date
                    </label>
                    <input
                      type="date"
                      value={formData.travelDate}
                      onChange={(e) => setFormData({ ...formData, travelDate: e.target.value })}
                      className="mt-1.5 w-full rounded-sm border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#0c2340] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700">
                      Number of Travelers
                    </label>
                    <input
                      type="number"
                      min="1"
                      max="100"
                      value={formData.numberOfTravelers}
                      onChange={(e) => setFormData({ ...formData, numberOfTravelers: e.target.value })}
                      className="mt-1.5 w-full rounded-sm border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#0c2340] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700">
                    Message / Special Requests
                  </label>
                  <textarea
                    rows={4}
                    placeholder="Provide additional details regarding preferred airlines, hotel proximity, room sharing or visa history..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="mt-1.5 w-full rounded-sm border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#0c2340] focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-sm bg-[#0c2340] px-6 py-3.5 text-sm font-bold text-white shadow-xs hover:bg-[#07182d] transition-colors"
                >
                  <Send className="size-4" />
                  <span>Request a Quote</span>
                </button>
              </form>
            )}
          </div>

          {/* Contact Details Side */}
          <div className="flex flex-col justify-between rounded-sm border border-slate-200 bg-white p-6 sm:p-8 lg:col-span-5">
            <div>
              <h3 className="font-serif text-2xl font-bold text-[#0c2340]">
                Direct Contact
              </h3>
              <p className="mt-2 text-sm text-slate-600">
                You can also reach out directly to our consultants via WhatsApp, phone, or visit our office.
              </p>

              <div className="mt-8 space-y-6">
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-start gap-3.5 group"
                >
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-sm bg-[#25D366]/10 text-[#25D366] group-hover:bg-[#25D366] group-hover:text-white transition-colors">
                    <MessageSquare className="size-5" />
                  </div>
                  <div>
                    <span className="block text-xs font-semibold text-slate-500 uppercase tracking-wider">
                      WhatsApp Quick Chat
                    </span>
                    <span className="text-sm font-bold text-slate-800 group-hover:text-[#0c2340]">
                      {companyInfo.phone}
                    </span>
                    <span className="block text-xs text-slate-500">Fastest response for visa checks</span>
                  </div>
                </a>

                <a
                  href={`tel:${companyInfo.phoneRaw}`}
                  className="flex items-start gap-3.5 group"
                >
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-sm bg-[#0c2340]/10 text-[#0c2340] group-hover:bg-[#0c2340] group-hover:text-white transition-colors">
                    <Phone className="size-5" />
                  </div>
                  <div>
                    <span className="block text-xs font-semibold text-slate-500 uppercase tracking-wider">
                      Office Telephone
                    </span>
                    <span className="text-sm font-bold text-slate-800 group-hover:text-[#0c2340]">
                      {companyInfo.phone}
                    </span>
                    <span className="block text-xs text-slate-500">Call during regular hours</span>
                  </div>
                </a>

                <a
                  href={`mailto:${companyInfo.email}`}
                  className="flex items-start gap-3.5 group"
                >
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-sm bg-[#0c2340]/10 text-[#0c2340] group-hover:bg-[#0c2340] group-hover:text-white transition-colors">
                    <Mail className="size-5" />
                  </div>
                  <div>
                    <span className="block text-xs font-semibold text-slate-500 uppercase tracking-wider">
                      Email Inquiries
                    </span>
                    <span className="text-sm font-bold text-slate-800 group-hover:text-[#0c2340]">
                      {companyInfo.email}
                    </span>
                    <span className="block text-xs text-slate-500">Send documents for evaluation</span>
                  </div>
                </a>

                <div className="flex items-start gap-3.5">
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-sm bg-[#0c2340]/10 text-[#0c2340]">
                    <MapPin className="size-5" />
                  </div>
                  <div>
                    <span className="block text-xs font-semibold text-slate-500 uppercase tracking-wider">
                      Office Address
                    </span>
                    <span className="text-sm font-bold text-slate-800">
                      {companyInfo.address}
                    </span>
                    <span className="block text-xs text-slate-500">{companyInfo.city}, {companyInfo.country}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 border-t border-slate-200 pt-6">
              <div className="rounded-sm bg-slate-50 p-3.5 border border-slate-100">
                <span className="block text-xs font-semibold text-slate-700">Office Working Hours</span>
                <span className="text-xs text-slate-600">{companyInfo.officeHours}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

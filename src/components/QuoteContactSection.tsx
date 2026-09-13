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
    umrahType: "15 Days Umrah", // "15 Days Umrah" | "21 Days Umrah" | "Customized Umrah"
    departureCity: "Lahore",
    customDepartureCity: "",
    destination: "Makkah & Madinah (Saudi Arabia)",
    customDestination: "",
    departureDate: "",
    arrivalDate: "",
    numberOfTravelers: "2",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
  };

  const isUmrah = formData.serviceRequired === "Umrah Package";

  return (
    <section id="contact" className="relative bg-white py-14 sm:py-20 border-b border-slate-200 scroll-mt-20">
      <div id="quote" className="absolute -top-20" aria-hidden="true" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-bold uppercase tracking-wider text-blue-600 font-sans">
            Begin Your Consultation
          </p>
          <h2 className="mt-2 text-2xl sm:text-4xl font-bold tracking-tight text-[#0c2340] font-sans">
            Planning Your Next Journey?
          </h2>
          <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-600 font-sans">
            Speak with our pilgrimage consultants for tailored Hajj, Umrah, and international flight &amp; visa solutions.
          </p>
        </div>

        <div className="mt-10 sm:mt-14 grid grid-cols-1 gap-8 lg:gap-10 lg:grid-cols-12">
          {/* Form Side */}
          <div className="rounded-sm border border-slate-200 bg-slate-50/60 p-4 sm:p-6 lg:p-8 lg:col-span-7">
            {formSubmitted ? (
              <div className="flex flex-col items-center justify-center py-10 sm:py-12 text-center">
                <div className="flex size-14 items-center justify-center rounded-full bg-[#0c2340] text-sky-400">
                  <CheckCircle2 className="size-8" />
                </div>
                <h3 className="mt-4 text-xl sm:text-2xl font-bold text-[#0c2340] font-sans">
                  Quote Request Received
                </h3>
                <p className="mt-2.5 max-w-md text-xs sm:text-sm text-slate-600 leading-relaxed font-sans">
                  JazakAllah Khair, {formData.fullName || "Traveler"}! Our dedicated consultant will review your itinerary from {formData.departureCity === "Other" ? formData.customDepartureCity : formData.departureCity} to {formData.destination} and contact you via WhatsApp / phone with a tailored proposal.
                </p>
                <button
                  type="button"
                  onClick={() => setFormSubmitted(false)}
                  className="mt-5 text-xs font-bold text-[#0c2340] underline hover:text-blue-600 font-sans"
                >
                  Submit another inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 font-sans">
                {/* Full Name & Phone */}
                <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 sm:gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Muhammad Usman"
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      className="mt-1.5 w-full rounded-sm border border-slate-300 bg-white px-3.5 py-2.5 text-base sm:text-sm text-slate-900 focus:border-[#0c2340] focus:ring-1 focus:ring-[#0c2340] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700">
                      Phone / WhatsApp *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="e.g. +92 300 1234567"
                      value={formData.phoneNumber}
                      onChange={(e) => setFormData({ ...formData, phoneNumber: e.target.value })}
                      className="mt-1.5 w-full rounded-sm border border-slate-300 bg-white px-3.5 py-2.5 text-base sm:text-sm text-slate-900 focus:border-[#0c2340] focus:ring-1 focus:ring-[#0c2340] focus:outline-none"
                    />
                  </div>
                </div>

                {/* Email & Service Required */}
                <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 sm:gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="e.g. usman@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="mt-1.5 w-full rounded-sm border border-slate-300 bg-white px-3.5 py-2.5 text-base sm:text-sm text-slate-900 focus:border-[#0c2340] focus:ring-1 focus:ring-[#0c2340] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700">
                      Service Required *
                    </label>
                    <select
                      value={formData.serviceRequired}
                      onChange={(e) => setFormData({ ...formData, serviceRequired: e.target.value })}
                      className="mt-1.5 w-full rounded-sm border border-slate-300 bg-white px-3.5 py-2.5 text-base sm:text-sm text-slate-900 focus:border-[#0c2340] focus:ring-1 focus:ring-[#0c2340] focus:outline-none"
                    >
                      <option value="Umrah Package">Umrah Package</option>
                      <option value="Hajj Package">Hajj Package</option>
                      <option value="Flight Booking">Flight Booking</option>
                      <option value="Hotel Booking">Hotel Booking</option>
                      <option value="Saudi Visa Assistance">Saudi Visa Assistance</option>
                      <option value="Baku / Azerbaijan Visa">Baku / Azerbaijan Visa</option>
                      <option value="Turkey Tourist Visa">Turkey Tourist Visa</option>
                      <option value="Dubai / UAE Visit Visa">Dubai / UAE Visit Visa</option>
                      <option value="Complete Travel Assistance">Complete Travel Assistance</option>
                    </select>
                  </div>
                </div>

                {/* Umrah Package Types: 15 Days, 21 Days, or Customized */}
                {isUmrah && (
                  <div className="rounded-sm border border-blue-200 bg-blue-50/40 p-3.5 sm:p-4">
                    <label className="block text-xs font-bold text-[#0c2340] mb-2">
                      Umrah Package Type *
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                      {[
                        { id: "15 Days Umrah", title: "15 Days Umrah", note: "Economy / Premium" },
                        { id: "21 Days Umrah", title: "21 Days Umrah", note: "Extended VIP Stay" },
                        { id: "Customized Umrah", title: "Customized Option", note: "Flexible Days & Hotels" },
                      ].map((type) => {
                        const active = formData.umrahType === type.id;
                        return (
                          <button
                            key={type.id}
                            type="button"
                            onClick={() => setFormData({ ...formData, umrahType: type.id })}
                            className={`flex flex-col items-start rounded-sm p-3 text-left transition-all border ${
                              active
                                ? "bg-[#0c2340] text-white border-[#0c2340] shadow-xs"
                                : "bg-white text-slate-800 border-slate-200 hover:border-blue-300"
                            }`}
                          >
                            <span className="text-xs font-bold">{type.title}</span>
                            <span className={`text-[10px] mt-0.5 ${active ? "text-sky-200" : "text-slate-500"}`}>
                              {type.note}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Departure City & Destination */}
                <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 sm:gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700">
                      Departure City (Pakistan) *
                    </label>
                    <select
                      value={formData.departureCity}
                      onChange={(e) => setFormData({ ...formData, departureCity: e.target.value })}
                      className="mt-1.5 w-full rounded-sm border border-slate-300 bg-white px-3.5 py-2.5 text-base sm:text-sm text-slate-900 focus:border-[#0c2340] focus:ring-1 focus:ring-[#0c2340] focus:outline-none"
                    >
                      <option value="Lahore">Lahore (LHE)</option>
                      <option value="Karachi">Karachi (KHI)</option>
                      <option value="Islamabad / Rawalpindi">Islamabad / Rawalpindi (ISB)</option>
                      <option value="Peshawar">Peshawar (PEW)</option>
                      <option value="Multan">Multan (MUX)</option>
                      <option value="Sialkot">Sialkot (SKT)</option>
                      <option value="Faisalabad">Faisalabad (LYP)</option>
                      <option value="Quetta">Quetta (UET)</option>
                      <option value="Other">Other City (Specify)</option>
                    </select>
                    {formData.departureCity === "Other" && (
                      <input
                        type="text"
                        placeholder="Enter your departure city"
                        value={formData.customDepartureCity}
                        onChange={(e) => setFormData({ ...formData, customDepartureCity: e.target.value })}
                        className="mt-2 w-full rounded-sm border border-slate-300 bg-white px-3 py-2 text-base sm:text-sm text-slate-900 focus:border-[#0c2340] focus:outline-none"
                      />
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700">
                      Destination *
                    </label>
                    <select
                      value={formData.destination}
                      onChange={(e) => setFormData({ ...formData, destination: e.target.value })}
                      className="mt-1.5 w-full rounded-sm border border-slate-300 bg-white px-3.5 py-2.5 text-base sm:text-sm text-slate-900 focus:border-[#0c2340] focus:ring-1 focus:ring-[#0c2340] focus:outline-none"
                    >
                      <option value="Makkah & Madinah (Saudi Arabia)">Makkah &amp; Madinah (Saudi Arabia)</option>
                      <option value="Makkah Only (Saudi Arabia)">Makkah Only (Saudi Arabia)</option>
                      <option value="Madinah Only (Saudi Arabia)">Madinah Only (Saudi Arabia)</option>
                      <option value="Baku (Azerbaijan)">Baku (Azerbaijan)</option>
                      <option value="Dubai / UAE">Dubai / UAE</option>
                      <option value="Turkey (Istanbul)">Turkey (Istanbul)</option>
                      <option value="Other Destination">Other International Destination</option>
                    </select>
                    {formData.destination === "Other Destination" && (
                      <input
                        type="text"
                        placeholder="Enter custom destination"
                        value={formData.customDestination}
                        onChange={(e) => setFormData({ ...formData, customDestination: e.target.value })}
                        className="mt-2 w-full rounded-sm border border-slate-300 bg-white px-3 py-2 text-base sm:text-sm text-slate-900 focus:border-[#0c2340] focus:outline-none"
                      />
                    )}
                  </div>
                </div>

                {/* Departure Date & Arrival Date */}
                <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-3 sm:gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700">
                      Departure Date *
                    </label>
                    <input
                      type="date"
                      required
                      value={formData.departureDate}
                      onChange={(e) => setFormData({ ...formData, departureDate: e.target.value })}
                      className="mt-1.5 w-full min-h-[42px] rounded-sm border border-slate-300 bg-white px-3 py-2 text-base sm:text-sm text-slate-900 focus:border-[#0c2340] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700">
                      Arrival / Return Date *
                    </label>
                    <input
                      type="date"
                      required
                      value={formData.arrivalDate}
                      onChange={(e) => setFormData({ ...formData, arrivalDate: e.target.value })}
                      className="mt-1.5 w-full min-h-[42px] rounded-sm border border-slate-300 bg-white px-3 py-2 text-base sm:text-sm text-slate-900 focus:border-[#0c2340] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700">
                      Travelers *
                    </label>
                    <input
                      type="number"
                      min="1"
                      max="100"
                      required
                      value={formData.numberOfTravelers}
                      onChange={(e) => setFormData({ ...formData, numberOfTravelers: e.target.value })}
                      className="mt-1.5 w-full rounded-sm border border-slate-300 bg-white px-3 py-2.5 text-base sm:text-sm text-slate-900 focus:border-[#0c2340] focus:outline-none"
                    />
                  </div>
                </div>

                {/* Message / Special Requests */}
                <div>
                  <label className="block text-xs font-bold text-slate-700">
                    Special Requests / Room Preferences
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Specify hotel proximity (walking distance), preferred airlines (Saudi / PIA / Emirates), quad/sharing room details, or customized itinerary notes..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="mt-1.5 w-full rounded-sm border border-slate-300 bg-white px-3.5 py-2.5 text-base sm:text-sm text-slate-900 focus:border-[#0c2340] focus:outline-none"
                  />
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-sm bg-[#0c2340] px-6 py-3.5 text-sm font-bold text-white shadow-xs active:bg-[#07182d] hover:bg-[#07182d] transition-colors"
                >
                  <Send className="size-4" />
                  <span>Request a Free Quote</span>
                </button>
              </form>
            )}
          </div>

          {/* Contact Details Side */}
          <div className="flex flex-col justify-between rounded-sm border border-slate-200 bg-white p-5 sm:p-8 lg:col-span-5">
            <div>
              <h3 className="text-xl sm:text-2xl font-bold text-[#0c2340] font-sans">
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

import { Link } from "@tanstack/react-router";
import { Check, ArrowRight, ShieldCheck } from "lucide-react";
import { companyInfo } from "@/data/agencyData";

export function AboutSection() {
  const highlights = [
    "Professional travel consultants",
    "Visa assistance",
    "Hajj & Umrah services",
    "International travel support",
  ];

  return (
    <section id="about" className="bg-white py-16 sm:py-24 border-b border-slate-200 scroll-mt-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
          {/* Left: Text */}
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-[#0c2340]/10 px-3 py-1 text-xs font-semibold text-[#0c2340]">
              <ShieldCheck className="size-3.5" />
              <span>Dedicated To Excellence</span>
            </div>

            <h2 className="mt-4 font-sans text-2xl sm:text-4xl font-bold tracking-tight text-[#0c2340]">
              About {companyInfo.name}
            </h2>

            <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg font-sans">
              {companyInfo.name} is a professional travel and visa services company providing Hajj, Umrah and international travel assistance. Our goal is to make travel planning simple, transparent and convenient for our customers.
            </p>

            <ul className="mt-6 space-y-3 font-sans">
              {highlights.map((item) => (
                <li key={item} className="flex items-center gap-3 text-sm font-medium text-slate-800">
                  <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-[#0c2340] text-sky-400">
                    <Check className="size-3 font-bold" />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8">
              <Link
                to="/about"
                className="inline-flex items-center justify-center gap-2 rounded-sm bg-[#0c2340] px-6 py-3.5 text-sm font-bold text-white shadow-xs hover:bg-[#07182d] transition-colors font-sans"
              >
                <span>Learn More</span>
                <ArrowRight className="size-4" />
              </Link>
            </div>
          </div>

          {/* Right: Clean Company Info Card */}
          <div className="rounded-sm border-2 border-slate-200 bg-slate-50 p-6 sm:p-10 font-sans">
            <h3 className="font-sans text-2xl font-bold text-[#0c2340]">
              Our Ethical Standard
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              We hold ourselves to the highest standards of Islamic hospitality, honest travel guidance, and transparent pricing. No hidden surcharges, no misleading visa claims, and direct assistance at every step.
            </p>

            <div className="mt-8 space-y-4 border-t border-slate-200 pt-6 text-sm">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                <span className="text-slate-500 font-medium">Head Office</span>
                <span className="font-semibold text-slate-800">{companyInfo.city}, Pakistan</span>
              </div>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                <span className="text-slate-500 font-medium">Specialization</span>
                <span className="font-semibold text-slate-800">Hajj, Umrah &amp; Visit Visas</span>
              </div>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                <span className="text-slate-500 font-medium">Consultation Hours</span>
                <span className="font-semibold text-slate-800">{companyInfo.officeHours}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

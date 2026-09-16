import { ShieldCheck, ArrowRight, CheckCircle2 } from "lucide-react";
import { companyInfo } from "@/data/agencyData";

export function AboutSection() {
  const points = [
    "Experienced team of senior travel counselors & pilgrimage coordinators",
    "Direct contracting with verified 4★ & 5★ Makkah and Madinah hotels",
    "Official airline ticketing partner for major domestic and international carriers",
    "Full adherence to Saudi Nusuk and Pakistan Ministry of Religious Affairs guidelines",
    "24/7 dedicated customer assistance before, during, and after travel",
  ];

  return (
    <section id="about" className="bg-[#F7F9FC] py-16 sm:py-24 border-b border-slate-200/70 scroll-mt-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Professional Travel Image with subtle border and badge */}
          <div className="lg:col-span-5 relative">
            <div className="overflow-hidden rounded-[18px] border border-slate-200/90 bg-white p-2 shadow-md">
              <img
                src="/hero-madinah-majestic.jpg"
                alt="Navafly Travels - Sacred Pilgrimage and Air Ticketing"
                width={600}
                height={750}
                className="size-full rounded-xl object-cover object-center aspect-4/5"
              />
            </div>

            {/* Floating Experience Badge */}
            <div className="absolute -bottom-5 -right-3 sm:-right-5 rounded-xl border border-slate-200/90 bg-white p-4 shadow-lg">
              <div className="flex items-center gap-3">
                <div className="flex size-10 items-center justify-center rounded-lg bg-[#071B36] text-[#C9A227]">
                  <ShieldCheck className="size-5" />
                </div>
                <div>
                  <div className="text-lg font-black text-[#071B36]">10+ Years</div>
                  <div className="text-[11px] font-semibold text-slate-500">Trusted Travel Excellence</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Company Introduction */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#1455A0]">
              <span>About Our Company</span>
            </div>

            <h2 className="mt-3 text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-[#071B36] leading-tight">
              A Trusted Partner for Sacred Pilgrimages &amp; Global Travel
            </h2>

            <p className="mt-4 text-sm sm:text-base text-[#64748B] leading-relaxed">
              At {companyInfo.name}, we believe that sacred pilgrimage and international travel should be planned with absolute confidence, clarity, and peace of mind. Founded with a vision to deliver transparent travel services from Pakistan, our agency has earned a distinguished reputation for reliability and personalized client care.
            </p>

            <p className="mt-3 text-sm sm:text-base text-[#64748B] leading-relaxed">
              Whether arranging confirmed group allocations on top-tier global airlines or securing walking-distance accommodations overlooking the Holy Kaaba and Masjid an-Nabawi, our seasoned travel experts handle every detail with diligence.
            </p>

            {/* Key Bullet Highlights */}
            <div className="mt-6 space-y-2.5">
              {points.map((pt, i) => (
                <div key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700">
                  <CheckCircle2 className="size-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{pt}</span>
                </div>
              ))}
            </div>

            {/* Single CTA */}
            <div className="mt-8">
              <a
                href="/about"
                className="inline-flex items-center gap-2 rounded-lg bg-[#071B36] px-6 py-3.5 text-xs sm:text-sm font-bold text-white shadow-xs hover:bg-[#1455A0] active:scale-98 transition-all"
              >
                <span>About Our Company</span>
                <ArrowRight className="size-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

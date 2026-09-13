import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { companyInfo, visaDisclaimerText } from "@/data/agencyData";
import { ShieldAlert, Info, Scale, CheckCircle2 } from "lucide-react";

export const Route = createFileRoute("/visa-disclaimer")({
  head: () => ({
    meta: [
      { title: `Visa Disclaimer | ${companyInfo.name}` },
      {
        name: "description",
        content: `Official Visa Disclaimer and application assistance transparency statement of ${companyInfo.name}.`,
      },
    ],
  }),
  component: VisaDisclaimerPage,
});

function VisaDisclaimerPage() {
  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans">
      <Header />
      <main className="pt-24 sm:pt-32 font-sans">
        {/* Banner */}
        <section className="bg-gradient-to-b from-sky-50/80 via-white to-slate-50 py-14 sm:py-20 text-slate-900 border-b border-slate-200 font-sans">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
            <span className="text-xs font-bold uppercase tracking-wider text-blue-600 font-sans">
              Transparency &amp; Consumer Trust
            </span>
            <h1 className="mt-2 font-sans text-3xl font-bold tracking-tight sm:text-4xl text-[#0c2340]">
              Official Visa Disclaimer
            </h1>
            <p className="mt-3 text-sm text-slate-600 font-sans">
              Clear disclosure regarding visa application assistance and government authority.
            </p>
          </div>
        </section>

        {/* Primary Statement Box */}
        <section className="py-12 border-b border-blue-200 bg-blue-50/60 font-sans">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <div className="rounded-sm border border-blue-300 bg-white p-6 sm:p-8 shadow-xs">
              <div className="flex items-start gap-4">
                <ShieldAlert className="size-8 text-blue-700 shrink-0 mt-1" />
                <div>
                  <h2 className="font-sans text-xl font-bold text-[#0c2340]">
                    Mandatory Regulatory Notice
                  </h2>
                  <p className="mt-3 text-base text-slate-800 font-medium leading-relaxed">
                    &ldquo;{visaDisclaimerText}&rdquo;
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Detailed Explanation */}
        <section className="py-16 sm:py-20 border-b border-slate-200">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-8">
            <div>
              <h3 className="font-serif text-2xl font-bold text-[#0c2340]">
                1. Nature of Our Services
              </h3>
              <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                {companyInfo.name} operates as a private travel management consultancy in Pakistan. We provide application form completion, document compilation, translation coordination, appointment scheduling, and procedural guidance for international travel and pilgrimage.
              </p>
            </div>

            <div>
              <h3 className="font-serif text-2xl font-bold text-[#0c2340]">
                2. No Guarantee of Approval
              </h3>
              <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                Neither {companyInfo.name} nor any of its consultants has the authority to issue, approve, or guarantee any visa or electronic entry permit. Decisions regarding the grant, delay, or refusal of a visa are made solely and exclusively by the respective consular officers, embassies, high commissions, or immigration departments of the destination country.
              </p>
            </div>

            <div>
              <h3 className="font-serif text-2xl font-bold text-[#0c2340]">
                3. Variable Processing Timelines
              </h3>
              <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                Any timelines mentioned on our website or communicated by our staff (such as 3–5 working days for Azerbaijan or 15–21 working days for Turkey) represent general historical estimations based on standard embassy schedules. Actual processing duration may vary due to technical portal maintenance, public holidays, seasonal peak demands, or individualized security checks by immigration authorities.
              </p>
            </div>

            <div>
              <h3 className="font-serif text-2xl font-bold text-[#0c2340]">
                4. Non-Refundable Government Charges
              </h3>
              <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                Fees collected on behalf of embassies, consulates, drop-box centers (such as Anatolia or VFS), and government electronic systems are paid directly to the destination authority at the time of submission and are strictly non-refundable regardless of the application outcome.
              </p>
            </div>

            <div className="rounded-sm border border-slate-200 bg-slate-50 p-6">
              <div className="flex items-center gap-3">
                <Scale className="size-5 text-[#0c2340]" />
                <h4 className="font-serif text-base font-bold text-slate-900">
                  Commitment to Honest Travel Guidance
                </h4>
              </div>
              <p className="mt-2 text-xs text-slate-600 leading-relaxed">
                We take immense pride in maintaining an ethical, transparent standard. If our consultants assess that an applicant does not meet standard prerequisites for a specific visa category, we advise them openly before any submission fees are incurred.
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}

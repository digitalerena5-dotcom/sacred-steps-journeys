import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { faqs, companyInfo } from "@/data/agencyData";

export function FAQ() {
  return (
    <section id="faq" className="bg-slate-50 py-16 sm:py-24 border-b border-slate-200">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-xs font-bold uppercase tracking-wider text-blue-600">
            Got Questions?
          </p>
          <h2 className="mt-2 font-serif text-3xl font-bold tracking-tight text-[#0c2340] sm:text-4xl">
            Frequently Asked Questions
          </h2>
          <p className="mt-3 text-sm text-slate-600 sm:text-base">
            Essential information regarding Hajj &amp; Umrah documentation, travel timelines, and visa assistance.
          </p>
        </div>

        <div className="mt-12 rounded-sm border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
          <Accordion type="single" collapsible className="w-full divide-y divide-slate-100">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`} className="border-none py-2">
                <AccordionTrigger className="text-left font-serif text-base font-bold text-[#0c2340] hover:text-blue-600 py-3">
                  <span className="flex items-center gap-3">
                    <span className="text-xs font-sans text-slate-400 font-bold">
                      {String(index + 1).padStart(2, "0")}.
                    </span>
                    <span>{faq.question}</span>
                  </span>
                </AccordionTrigger>
                <AccordionContent className="pt-2 pb-4 text-sm leading-relaxed text-slate-600 pl-8">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

        <div className="mt-8 text-center">
          <p className="text-xs text-slate-500">
            Have a question not listed here? Call our Lahore desk at{" "}
            <a href={`tel:${companyInfo.phoneRaw}`} className="font-semibold text-[#0c2340] underline">
              {companyInfo.phone}
            </a>{" "}
            or speak with a consultant on WhatsApp.
          </p>
        </div>
      </div>
    </section>
  );
}

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Reveal } from "./Reveal";

export const faqs = [
  {
    q: "What is included in the Umrah package?",
    a: "Every group package includes accommodation in Makkah and Madinah, return air ticket, Umrah visa, ground transport and premium support. Selected groups also include complimentary Makkah, Madinah and Taif ziyarat.",
  },
  {
    q: "How does the Umrah visa process work?",
    a: "You share your passport and required documents with our team, and we handle the full application. Visa processing is included in the package price and our team follows the application until it is issued.",
  },
  {
    q: "Which hotels are included?",
    a: "Each package lists the exact Makkah and Madinah hotel with the number of nights and its distance from the Haram, for example 850 metres on Ibrahim Khalil Road or 350–400 metres on Shahrah Salam side. Hotels are shown as named property or similar category.",
  },
  {
    q: "Is transport included?",
    a: "Yes. Jeddah airport transfers and Makkah–Madinah intercity transport are part of every package. Ziyarat transport is included where it is listed on the package.",
  },
  {
    q: "Can I customize my package?",
    a: "Yes. Room occupancy, hotel category and duration can be adjusted. Message our team on WhatsApp with your preferred departure city and dates and we will quote a customised package.",
  },
  {
    q: "Can families travel together?",
    a: "Yes. Sharing, quad, triple and double rooms are available, and infant pricing is listed separately on each package so families can travel together in the same group.",
  },
  {
    q: "What documents are required?",
    a: "A passport valid for at least six months, recent photographs, CNIC copy and vaccination records as required by Saudi authorities at the time of travel.",
  },
  {
    q: "How can I book?",
    a: "Choose a package, then use View Package or Ask on WhatsApp. Our team confirms seat availability, shares the payment details and secures your booking.",
  },
];

export function FAQ() {
  return (
    <section id="faq" className="scroll-mt-24 bg-ivory py-20 lg:py-28">
      <div className="mx-auto grid max-w-[88rem] gap-12 px-5 sm:px-8 lg:grid-cols-[minmax(0,22rem)_minmax(0,1fr)] lg:gap-20">
        <Reveal>
          <p className="eyebrow text-emerald-royal">Questions</p>
          <h2 className="mt-4 text-[clamp(2rem,4.5vw,3.4rem)] leading-[1.06] text-emerald-deep">
            Before you book.
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-ink-soft">
            Still unsure about something? Our Umrah team answers on WhatsApp every day.
          </p>
        </Reveal>

        <Reveal delay={100}>
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((f, i) => (
              <AccordionItem key={f.q} value={`item-${i}`} className="border-border">
                <AccordionTrigger className="py-5 text-left font-serif text-lg text-emerald-deep hover:no-underline sm:text-xl">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="max-w-2xl pb-6 text-sm leading-relaxed text-ink-soft">
                  {f.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </div>
    </section>
  );
}

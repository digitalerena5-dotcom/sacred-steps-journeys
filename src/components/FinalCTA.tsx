import { waLink } from "@/lib/site";
import { Reveal } from "./Reveal";

export function FinalCTA() {
  return (
    <section id="contact" className="scroll-mt-24 bg-emerald-deep py-20 lg:py-28">
      <div className="mx-auto max-w-[88rem] px-5 sm:px-8">
        <Reveal className="max-w-3xl">
          <span className="rule-gold block w-16" aria-hidden />
          <h2 className="mt-8 text-[clamp(2.1rem,5vw,4rem)] leading-[1.03] text-white">
            Ready to Begin Your Umrah Journey?
          </h2>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg">
            Let our team help you plan a comfortable and memorable journey — from visa and tickets
            to hotels beside the Haram.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a
              href="#packages"
              className="bg-white px-7 py-4 text-center text-sm font-bold text-emerald-deep transition-transform hover:-translate-y-0.5"
            >
              Explore Packages
            </a>
            <a
              href={waLink("Assalamualaikum, I would like to speak with an Umrah expert about the 2026 packages.")}
              target="_blank"
              rel="noreferrer"
              className="border border-gold px-7 py-4 text-center text-sm font-bold text-gold transition-colors hover:bg-gold hover:text-emerald-deep"
            >
              Speak With an Expert
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

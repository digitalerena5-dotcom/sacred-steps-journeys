import { Reveal } from "./Reveal";

const steps = [
  {
    n: "01",
    t: "Choose Your Package",
    b: "Compare group departures by city, date, hotel and price.",
  },
  {
    n: "02",
    t: "Confirm Your Booking",
    b: "Share documents, pay the confirmation amount and secure your seats.",
  },
  {
    n: "03",
    t: "Prepare For Your Journey",
    b: "We process your visa and tickets, and brief you before departure.",
  },
  {
    n: "04",
    t: "Begin Your Umrah",
    b: "Arrive in Jeddah to a waiting transfer and your confirmed hotel.",
  },
];

export function JourneySteps() {
  return (
    <section id="journey" className="scroll-mt-24 bg-ivory py-16 sm:py-20 lg:py-28">
      <div className="mx-auto max-w-[88rem] px-4 sm:px-8">
        <Reveal className="max-w-2xl">
          <p className="eyebrow text-emerald-royal">The Journey</p>
          <h2 className="mt-3 text-[clamp(1.9rem,4.5vw,3.4rem)] leading-[1.06] text-emerald-deep sm:mt-4">
            Four steps from intention to Ihram.
          </h2>
        </Reveal>

        <ol className="mt-8 grid gap-px bg-border sm:mt-12 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <Reveal as="li" key={s.n} delay={i * 80} className="bg-ivory p-5 sm:p-7 lg:p-8">
              <span className="font-serif text-[2.8rem] leading-none text-sand sm:text-[3.4rem]">{s.n}</span>
              <h3 className="mt-3 text-lg font-serif text-emerald-deep sm:mt-4 sm:text-xl">{s.t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{s.b}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

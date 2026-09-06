import { Reveal } from "./Reveal";

const reasons = [
  { n: "01", t: "Experienced Umrah Specialists", b: "A decade of arranging group departures from Karachi, Lahore, Islamabad and Multan." },
  { n: "02", t: "Carefully Selected Hotels", b: "Every hotel listed with its real distance from the Haram — no vague promises." },
  { n: "03", t: "Reliable Transportation", b: "Airport transfers, Makkah–Madinah transport and ziyarat, all pre-arranged." },
  { n: "04", t: "Dedicated Customer Support", b: "One point of contact from booking until you return home." },
  { n: "05", t: "Transparent Packages", b: "Sharing, quad, triple, double and infant pricing shown upfront in PKR." },
  { n: "06", t: "Complete Travel Assistance", b: "Visa, tickets, accommodation and guidance — handled as one package." },
];

export function WhyChooseUs() {
  return (
    <section className="bg-emerald-deep py-20 lg:py-28">
      <div className="mx-auto max-w-[88rem] px-5 sm:px-8">
        <Reveal className="max-w-2xl">
          <p className="eyebrow text-sand">Why Pilgrims Choose Us</p>
          <h2 className="mt-4 text-[clamp(2rem,4.5vw,3.4rem)] leading-[1.06] text-white">
            Travel With Confidence.
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-x-12 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
          {reasons.map((r, i) => (
            <Reveal key={r.n} delay={(i % 3) * 80} className="border-t border-white/20 pt-6">
              <span className="font-serif text-2xl text-gold">{r.n}</span>
              <h3 className="mt-3 text-xl text-white">{r.t}</h3>
              <p className="mt-2 max-w-sm text-sm leading-relaxed text-white/75">{r.b}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

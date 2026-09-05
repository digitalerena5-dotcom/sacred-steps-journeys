import { useEffect, useState } from "react";
import { useReveal } from "@/hooks/use-reveal";

const stats = [
  { value: 10, suffix: "+", label: "Years of Umrah experience" },
  { value: 12000, suffix: "+", label: "Pilgrims assisted" },
  { value: 40, suffix: "+", label: "Trusted hotel partners" },
  { value: 24, suffix: "/7", label: "Dedicated travel support" },
];

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const { ref, visible } = useReveal<HTMLSpanElement>(0.4);
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!visible) return;
    const start = performance.now();
    const dur = 1100;
    let raf = 0;
    const tick = (now: number) => {
      const p = Math.min((now - start) / dur, 1);
      setN(Math.round(value * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [visible, value]);

  return (
    <span ref={ref} className="font-serif text-[clamp(2.4rem,5vw,3.5rem)] leading-none">
      {n.toLocaleString("en-PK")}
      <span className="text-gold">{suffix}</span>
    </span>
  );
}

export function TrustStats() {
  return (
    <section className="border-b border-border bg-ivory">
      <div className="mx-auto grid max-w-[88rem] grid-cols-2 gap-y-10 px-5 py-14 sm:px-8 lg:grid-cols-4 lg:py-16">
        {stats.map((s) => (
          <div key={s.label} className="px-1 lg:border-l lg:border-border lg:first:border-l-0 lg:pl-8">
            <div className="text-emerald-deep">
              <Counter value={s.value} suffix={s.suffix} />
            </div>
            <p className="mt-3 max-w-[14rem] text-sm leading-snug text-ink-soft">{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

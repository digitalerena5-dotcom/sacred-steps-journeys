import { howItWorksSteps } from "@/data/agencyData";

export function HowItWorksSection() {
  return (
    <section className="bg-white py-16 sm:py-24 border-b border-slate-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-bold uppercase tracking-wider text-blue-600">
            Simple &amp; Clear Process
          </p>
          <h2 className="mt-2 font-serif text-3xl font-bold tracking-tight text-[#0c2340] sm:text-4xl">
            How It Works
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
            Our straightforward 4-step consultation ensures effortless planning from your first inquiry to your journey's end.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {howItWorksSteps.map((step) => (
            <div
              key={step.step}
              className="relative flex flex-col justify-between rounded-sm border border-slate-200 bg-slate-50/60 p-6"
            >
              <div>
                <span className="font-serif text-4xl font-bold tracking-tight text-blue-600">
                  {step.step}
                </span>

                <h3 className="mt-4 font-serif text-lg font-bold text-[#0c2340]">
                  {step.title}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

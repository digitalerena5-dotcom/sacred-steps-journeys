export function HowItWorksSection() {
  const steps = [
    {
      number: "01",
      title: "Choose Your Service",
      description: "Select Hajj, Umrah, international flights, visa assistance, or a customized family travel itinerary.",
    },
    {
      number: "02",
      title: "Get Your Personalized Quote",
      description: "Our senior travel consultants review your travel dates, preferred hotels, and airline requirements to prepare a transparent proposal.",
    },
    {
      number: "03",
      title: "Confirm Your Booking",
      description: "Secure your confirmed flight tickets, verified Haramain hotel vouchers, and visa approval with safe payment options.",
    },
    {
      number: "04",
      title: "Travel With Confidence",
      description: "Enjoy stress-free travel with pre-departure briefing, airport meet-and-assist, and 24/7 dedicated ground assistance.",
    },
  ];

  return (
    <section id="how-it-works" className="bg-white py-16 sm:py-24 border-b border-slate-200/70 scroll-mt-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-2xl text-left sm:text-center sm:mx-auto">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#071B36]">
            <span>Clear &amp; Simple Journey</span>
          </div>

          <h2 className="mt-3 text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-[#071B36]">
            How It Works
          </h2>

          <p className="mt-2 text-sm sm:text-base text-[#64748B] leading-relaxed">
            Four simple steps from your initial inquiry to your blessed arrival and return.
          </p>
        </div>

        {/* Desktop Horizontal Timeline / Mobile Vertical Timeline */}
        <div className="mt-14 relative">
          {/* Connecting line on desktop */}
          <div className="hidden lg:block absolute top-7 inset-x-12 h-0.5 bg-slate-200 z-0" aria-hidden="true" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
            {steps.map((step, idx) => (
              <div key={idx} className="flex flex-col items-start lg:items-center text-left lg:text-center">
                {/* Step Circle */}
                <div className="flex size-14 items-center justify-center rounded-2xl bg-[#071B36] text-white shadow-md border-4 border-white mb-4">
                  <span className="font-sans text-sm font-black tracking-wider text-[#C9A227]">
                    {step.number}
                  </span>
                </div>

                <h3 className="text-base font-bold text-[#071B36]">
                  {step.title}
                </h3>

                <p className="mt-2 text-xs sm:text-sm text-[#64748B] leading-relaxed max-w-xs">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

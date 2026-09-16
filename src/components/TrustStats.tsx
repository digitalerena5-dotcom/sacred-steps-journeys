export function TrustStats() {
  const stats = [
    { value: "500+", label: "Happy Travelers", sub: "Guided pilgrimage journeys" },
    { value: "1000+", label: "Tickets & Bookings", sub: "Issued with top airlines" },
    { value: "10+", label: "Years of Experience", sub: "Continuous trusted service" },
    { value: "50+", label: "Travel Partners", sub: "Airlines & verified hotels" },
  ];

  return (
    <section className="bg-white py-10 sm:py-14 border-b border-slate-200/70">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 divide-y sm:divide-y-0 sm:divide-x divide-slate-100">
          {stats.map((st, idx) => (
            <div key={idx} className="text-center pt-4 sm:pt-0 px-2">
              <div className="font-sans text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#071B36] tracking-tight">
                {st.value}
              </div>
              <div className="mt-1 text-xs sm:text-sm font-bold text-[#071B36]">
                {st.label}
              </div>
              <div className="text-[11px] text-[#64748B] mt-0.5">
                {st.sub}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

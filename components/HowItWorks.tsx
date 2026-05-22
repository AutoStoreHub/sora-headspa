const STEPS = [
  {
    number: "01",
    name: "Comb",
    duration: "3 min",
    desc: "Use the Jade Comb with light upward strokes from nape to crown. This activates lymphatic drainage and prepares the scalp for oil absorption.",
  },
  {
    number: "02",
    name: "Oil",
    duration: "1 min",
    desc: "Apply 5 drops of SORA Scalp Elixir directly to the roots in sections. The rosemary and peppermint blend starts working on contact.",
  },
  {
    number: "03",
    name: "Massage",
    duration: "10 min",
    desc: "Set the SORA Pro to heat + vibration mode. Work in slow circular motions from hairline to crown. The 42°C heat drives the elixir deep into the follicle.",
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 md:py-36 bg-surface-dark text-white">
      <div className="max-w-6xl mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 md:grid-cols-[1fr_2fr] gap-12 md:gap-24 mb-16">
          <div>
            <p className="text-[0.65rem] tracking-[0.22em] uppercase text-white/35 font-medium mb-5">
              The ritual
            </p>
            <h2 className="text-4xl md:text-[3.2rem] font-bold tracking-[-0.025em] leading-[0.95] text-white">
              15 minutes.
              <br />
              <span className="text-white/30">Three steps.</span>
            </h2>
          </div>
          <p className="text-base md:text-lg text-white/40 leading-relaxed self-end max-w-[58ch]">
            The Japanese head spa protocol has been refined over decades. We distilled it into three steps you can do in any bathroom — shower, bath, or dry. No appointment. No commute.
          </p>
        </div>

        <div className="divide-y divide-white/[0.07]">
          {STEPS.map((step) => (
            <div
              key={step.number}
              className="grid grid-cols-1 md:grid-cols-[56px_160px_1fr_80px] gap-4 md:gap-10 py-8 items-center"
            >
              <span className="font-mono text-sm text-accent">{step.number}</span>
              <h3 className="text-base font-bold text-white">{step.name}</h3>
              <p className="text-sm text-white/40 leading-relaxed max-w-[50ch]">{step.desc}</p>
              <span className="text-xs font-mono text-white/25 md:text-right">{step.duration}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

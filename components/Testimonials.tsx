const REVIEWS = [
  {
    name: "Camille R.",
    location: "New York",
    text: "I was sceptical — $47 for a scalp massager felt steep. Three weeks in, my hairdresser asked what I was doing differently. My hair is noticeably thicker at the roots.",
    product: "SORA Pro Massager",
  },
  {
    name: "Juno T.",
    location: "London",
    text: "The heat function is what makes this different from every other scalp massager I've tried. It's genuinely relaxing in a way that feels therapeutic, not gimmicky.",
    product: "Ritual Set",
  },
  {
    name: "Priya M.",
    location: "Toronto",
    text: "I have postpartum hair loss and nothing has worked. Two months with the SORA Pro and Elixir, and I'm seeing baby hairs along my hairline for the first time.",
    product: "Ritual Set",
  },
  {
    name: "Mia D.",
    location: "Los Angeles",
    text: "The Jade Comb sounds unnecessary but it's become my favourite step. The cool jade on my scalp after a long day is genuinely stress-relieving.",
    product: "SORA Jade Comb",
  },
];

export function Testimonials() {
  return (
    <section className="py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-6 md:px-10">
        <div className="flex items-end justify-between gap-6 mb-14">
          <div>
            <p className="text-[0.65rem] tracking-[0.22em] uppercase text-ink-muted font-medium mb-4">
              Real results
            </p>
            <h2 className="text-3xl md:text-4xl font-bold tracking-[-0.025em] leading-none text-ink">
              They noticed
              <br />
              <span className="text-ink-muted">the difference.</span>
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-border">
          {REVIEWS.map((r) => (
            <div key={r.name} className="bg-canvas p-8 md:p-10">
              <p className="text-sm text-ink leading-relaxed mb-6 max-w-[52ch]">
                &ldquo;{r.text}&rdquo;
              </p>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold text-ink">{r.name}</p>
                  <p className="text-[0.65rem] text-ink-muted">{r.location}</p>
                </div>
                <span className="text-[0.6rem] text-ink-muted border border-border rounded-full px-2.5 py-1">
                  {r.product}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

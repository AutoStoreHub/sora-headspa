const ITEMS = [
  "Japanese head spa protocol",
  "42°C therapeutic heat",
  "IPX7 waterproof",
  "Rosemary + peppermint elixir",
  "60-day returns",
  "Genuine nephrite jade",
  "USB-C rechargeable",
  "Free shipping over $75",
  "Medical-grade silicone",
  "Clinically-studied ingredients",
];

const repeated = [...ITEMS, ...ITEMS];

export function MarqueeStrip() {
  return (
    <div className="py-5 border-y border-border overflow-hidden">
      <div className="flex gap-10 animate-marquee whitespace-nowrap" style={{ width: "max-content" }}>
        {repeated.map((text, i) => (
          <span key={i} className="text-[0.65rem] tracking-[0.22em] uppercase text-ink-muted font-medium flex-shrink-0 flex items-center gap-10">
            {text}
            <span className="w-1 h-1 rounded-full bg-accent flex-shrink-0" />
          </span>
        ))}
      </div>
    </div>
  );
}

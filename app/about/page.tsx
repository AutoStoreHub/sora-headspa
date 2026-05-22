import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { EmailCapture } from "@/components/EmailCapture";

const VALUES = [
  {
    number: "01",
    name: "Science, not hype",
    desc: "We built SORA around ingredients and protocols with peer-reviewed evidence — rosemary oil, peppermint, mechanical stimulation via heat and vibration. No proprietary blends, no mystery compounds.",
  },
  {
    number: "02",
    name: "The complete ritual",
    desc: "Scalp care works as a system. Lymphatic drainage first, then oil, then heat-assisted absorption. We designed the Pro, Elixir, and Jade Comb to work together — each step amplifies the next.",
  },
  {
    number: "03",
    name: "Honest results",
    desc: "Hair growth takes 3–6 months of consistent use to see. We don't promise overnight miracles. We promise a tool that, used consistently, gives your scalp the stimulation it needs to do its job.",
  },
];

export default function AboutPage() {
  return (
    <>
      <Nav />
      <main className="pt-20">
        <div className="bg-surface-dark min-h-[55vh] flex items-end">
          <div className="max-w-6xl mx-auto px-6 md:px-10 pb-16 pt-28">
            <p className="text-[0.65rem] tracking-[0.22em] uppercase text-white/35 font-medium mb-5">
              About SORA
            </p>
            <h1 className="text-5xl md:text-7xl font-bold tracking-[-0.03em] leading-none text-white max-w-2xl">
              The salon
              <br />
              <span className="text-white/25">came to you.</span>
            </h1>
          </div>
        </div>

        <div className="max-w-6xl mx-auto px-6 md:px-10 py-20 md:py-28">
          <div className="grid grid-cols-1 md:grid-cols-[2fr_3fr] gap-12 md:gap-24">
            <div>
              <p className="text-[0.65rem] tracking-[0.22em] uppercase text-ink-muted font-medium mb-6">
                Why we exist
              </p>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight leading-none text-ink">
                A $120 head spa.
                <br />
                <span className="text-ink-muted">Once a week.</span>
              </h2>
            </div>
            <div className="space-y-5 text-base text-ink-muted leading-relaxed">
              <p>
                Japanese head spas have a waitlist. A single session costs $120–180 and takes 90 minutes out of your day. The results are real — improved scalp circulation, reduced tension, visibly healthier hair — but the access isn&apos;t.
              </p>
              <p>
                SORA is the same protocol: lymphatic drainage, scalp oil, heat-assisted massage. The same ingredients. The same sequence. In your bathroom, in 15 minutes, three times a week.
              </p>
              <p>
                We designed every product to work together. The Jade Comb primes the scalp, the Elixir nourishes the follicle, and the Pro drives absorption with therapeutic heat. Separately they work. Together they&apos;re the full ritual.
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-border">
          <div className="max-w-6xl mx-auto px-6 md:px-10 py-20 md:py-28">
            <p className="text-[0.65rem] tracking-[0.22em] uppercase text-ink-muted font-medium mb-12">
              Our principles
            </p>
            <div className="divide-y divide-border">
              {VALUES.map((v) => (
                <div key={v.number} className="grid grid-cols-1 md:grid-cols-[56px_1fr_1fr] gap-4 md:gap-12 py-8 items-start">
                  <span className="font-mono text-sm text-accent">{v.number}</span>
                  <h3 className="text-base font-bold text-ink">{v.name}</h3>
                  <p className="text-sm text-ink-muted leading-relaxed">{v.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <EmailCapture />
      </main>
      <Footer />
    </>
  );
}

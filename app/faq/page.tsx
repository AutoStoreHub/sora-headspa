"use client";

import { useState } from "react";
import Link from "next/link";
import { Plus, Minus } from "@phosphor-icons/react";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";

const FAQS = [
  { q: "Does the SORA Pro actually help with hair growth?", a: "The SORA Pro works by improving scalp blood circulation and follicle health through mechanical stimulation and therapeutic heat. Studies on scalp massage (4 minutes daily, 24 weeks) showed measurable increases in hair thickness. Used with the Scalp Elixir — which contains rosemary oil, shown to match 2% minoxidil in one 6-month study — the combination creates an environment that supports healthier hair growth. Results vary; most users notice a change in hair texture and scalp health at 4–6 weeks." },
  { q: "Can I use the SORA Pro in the shower?", a: "Yes. The SORA Pro is waterproof to IPX7, meaning it can be fully submerged in up to 1 metre of water for 30 minutes. Use it with or without the Scalp Elixir, on wet or dry hair, in the shower or bath." },
  { q: "How long does the battery last?", a: "The SORA Pro charges fully in 90 minutes via USB-C and lasts approximately 3 hours of continuous use. This is roughly 18 full head spa sessions per charge." },
  { q: "What's in the Scalp Elixir?", a: "The Scalp Elixir contains rosemary leaf extract (clinically linked to improved hair density at 6 months), peppermint oil (increases dermal thickness and follicle number in research), castor oil (coats and strengthens the hair shaft), biotin (follicle nutrition), and jojoba as the carrier oil. It is fragrance-free and formulated for sensitive scalps." },
  { q: "Is the Jade Comb real jade?", a: "Yes. The SORA Jade Comb is carved from Grade-A nephrite jade. You can verify by feel — real jade is naturally cold to the touch and stays cool even with extended use. We source our jade ethically from certified suppliers." },
  { q: "How often should I do the ritual?", a: "We recommend 3–5 sessions per week for best results. Each session takes 12–15 minutes. Consistency over 8–12 weeks is where the majority of users see meaningful change. Daily use is safe." },
  { q: "What is your returns policy?", a: "60-day returns on all products, no questions asked. Contact returns@sorahair.co with your order number. Items must be unused and in original packaging. We'll send a prepaid label." },
  { q: "How long does shipping take?", a: "Orders placed before 2pm ET on weekdays ship same day. Standard delivery is 3–5 business days. Free shipping on all orders over $75. Expedited 1–2 day shipping is available at checkout." },
];

function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-border">
      <button onClick={() => setOpen((v) => !v)} className="w-full flex items-start justify-between gap-6 py-5 text-left cursor-pointer group">
        <p className="text-sm md:text-base font-semibold text-ink group-hover:text-accent transition-colors duration-200">{q}</p>
        <span className="flex-shrink-0 mt-0.5">
          {open ? <Minus size={15} className="text-accent" /> : <Plus size={15} className="text-ink-muted" />}
        </span>
      </button>
      {open && (
        <div className="pb-5 pr-10">
          <p className="text-sm text-ink-muted leading-relaxed">{a}</p>
        </div>
      )}
    </div>
  );
}

export default function FaqPage() {
  return (
    <>
      <Nav />
      <main className="pt-20">
        <div className="max-w-6xl mx-auto px-6 md:px-10 pt-12 pb-6 border-b border-border">
          <p className="text-[0.65rem] tracking-[0.22em] uppercase text-ink-muted font-medium mb-3">Questions</p>
          <h1 className="text-4xl md:text-5xl font-bold tracking-[-0.025em] leading-none text-ink">FAQ</h1>
        </div>
        <div className="max-w-6xl mx-auto px-6 md:px-10">
          <div className="max-w-3xl py-10">
            {FAQS.map((item) => <FaqItem key={item.q} q={item.q} a={item.a} />)}
          </div>
          <div className="py-12 border-t border-border">
            <p className="text-base font-semibold text-ink mb-2">Still have a question?</p>
            <p className="text-sm text-ink-muted mb-5">
              Email <a href="mailto:hello@sorahair.co" className="text-accent hover:underline">hello@sorahair.co</a> — we reply within one business day.
            </p>
            <Link href="/products" className="inline-flex h-10 px-6 rounded-full bg-accent text-canvas text-sm font-semibold hover:bg-accent-hover active:scale-[0.97] transition-all items-center">
              Shop SORA
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}

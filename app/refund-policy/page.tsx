import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";

const SECTIONS = [
  { title: "60-day returns", content: "We offer 60-day returns from the date of delivery. If you're not satisfied for any reason, email returns@sorahair.co with your order number. We'll send a prepaid label within one business day." },
  { title: "Condition", content: "Items must be unused and in original packaging. Used or damaged items are not eligible for return. If a returned item arrives in ineligible condition, we'll ship it back at your expense." },
  { title: "Refund processing", content: "Once we receive and inspect your return (2–3 business days), we'll process your refund to the original payment method. Allow 5–10 business days for it to appear on your statement." },
  { title: "Defective items", content: "If your item arrives defective or we shipped the wrong product, email hello@sorahair.co with a photo and order number. We'll send a replacement at no cost, no return required. Defective items can be reported up to 90 days from delivery." },
  { title: "Exchanges", content: "We don't process direct exchanges. Return the original item for a refund and place a new order. This ensures you get the fastest possible turnaround." },
];

export const metadata = { title: "Returns & Refunds — SORA" };

export default function RefundPolicyPage() {
  return (
    <>
      <Nav />
      <main className="pt-20">
        <div className="max-w-6xl mx-auto px-6 md:px-10 pt-12 pb-8 border-b border-border">
          <p className="text-[0.65rem] tracking-[0.22em] uppercase text-ink-muted font-medium mb-3">Policies</p>
          <h1 className="text-4xl font-bold tracking-[-0.025em] leading-none text-ink">Returns &amp; refunds</h1>
          <p className="text-sm text-ink-muted mt-3">Last updated: May 2026</p>
        </div>
        <div className="max-w-2xl mx-auto px-6 md:px-10 py-12">
          <div className="space-y-8">
            {SECTIONS.map((s) => (
              <div key={s.title}>
                <h2 className="text-sm font-bold text-ink mb-3">{s.title}</h2>
                <p className="text-sm text-ink-muted leading-relaxed">{s.content}</p>
              </div>
            ))}
          </div>
          <div className="mt-10 pt-8 border-t border-border">
            <p className="text-sm text-ink-muted">Questions? Email <a href="mailto:returns@sorahair.co" className="text-accent hover:underline">returns@sorahair.co</a> — we reply within one business day.</p>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}

import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import Link from "next/link";

const SECTIONS = [
  { title: "Processing", content: "Orders placed before 2:00 PM Eastern Time (Monday–Friday) ship the same business day. Orders after 2pm ET or on weekends ship the next business day. You'll receive a tracking number by email within 24 hours of dispatch." },
  { title: "Domestic shipping (US)", content: "Standard shipping: 3–5 business days · Free on orders over $75\nExpedited: 1–2 business days · Rate calculated at checkout\n\nAll orders under $75 carry a flat $6.99 standard shipping fee." },
  { title: "Canada & UK", content: "We ship to Canada and the United Kingdom. International delivery typically takes 7–14 business days. Customs duties and import taxes may apply depending on your location — these are the customer's responsibility." },
  { title: "Lost or delayed shipments", content: "If tracking hasn't updated in 5+ business days, or your order shows delivered but hasn't arrived, contact hello@sorahair.co within 30 days of the estimated delivery date. We'll work with the carrier to resolve it." },
];

export const metadata = { title: "Shipping Policy — SORA" };

export default function ShippingPage() {
  return (
    <>
      <Nav />
      <main className="pt-20">
        <div className="max-w-6xl mx-auto px-6 md:px-10 pt-12 pb-8 border-b border-border">
          <p className="text-[0.65rem] tracking-[0.22em] uppercase text-ink-muted font-medium mb-3">Policies</p>
          <h1 className="text-4xl font-bold tracking-[-0.025em] leading-none text-ink">Shipping policy</h1>
          <p className="text-sm text-ink-muted mt-3">Last updated: May 2026</p>
        </div>
        <div className="max-w-2xl mx-auto px-6 md:px-10 py-12">
          <div className="space-y-10">
            {SECTIONS.map((s) => (
              <div key={s.title}>
                <h2 className="text-sm font-bold text-ink mb-3">{s.title}</h2>
                {s.content.split("\n\n").map((p, i) => (
                  <p key={i} className="text-sm text-ink-muted leading-relaxed mb-3">{p}</p>
                ))}
              </div>
            ))}
          </div>
          <div className="mt-10 pt-8 border-t border-border">
            <p className="text-sm text-ink-muted mb-4">Questions? Email <a href="mailto:hello@sorahair.co" className="text-accent hover:underline">hello@sorahair.co</a></p>
            <Link href="/track" className="inline-flex h-10 px-6 rounded-full bg-accent text-canvas text-sm font-semibold hover:bg-accent-hover active:scale-[0.97] transition-all items-center">Track your order</Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}

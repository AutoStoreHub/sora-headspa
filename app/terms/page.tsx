import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";

const SECTIONS = [
  { title: "About SORA", content: "SORA is a direct-to-consumer wellness brand selling scalp health products. By using this site, you agree to these terms." },
  { title: "Eligibility", content: "You must be 18 or older to purchase. By placing an order, you confirm you meet this requirement." },
  { title: "Product descriptions", content: "We describe all products accurately to the best of our knowledge. Hair growth results vary by individual. Our benefit claims are supported by published research on the individual ingredients used." },
  { title: "Orders and payment", content: "By placing an order, you offer to purchase at the stated price. We may decline orders at our discretion. Payment is processed by Stripe. All prices are in USD." },
  { title: "Returns", content: "Covered in full by our Returns & Refund Policy." },
  { title: "Limitation of liability", content: "To the maximum extent permitted by law, SORA is not liable for indirect, incidental, or consequential damages. Our total liability for any claim is limited to the amount you paid for the relevant order." },
  { title: "Changes", content: "We may update these terms. Continued use of the site after changes constitutes acceptance." },
  { title: "Contact", content: "hello@sorahair.co" },
];

export const metadata = { title: "Terms of Service — SORA" };

export default function TermsPage() {
  return (
    <>
      <Nav />
      <main className="pt-20">
        <div className="max-w-6xl mx-auto px-6 md:px-10 pt-12 pb-8 border-b border-border">
          <p className="text-[0.65rem] tracking-[0.22em] uppercase text-ink-muted font-medium mb-3">Legal</p>
          <h1 className="text-4xl font-bold tracking-[-0.025em] leading-none text-ink">Terms of service</h1>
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
        </div>
      </main>
      <Footer />
    </>
  );
}

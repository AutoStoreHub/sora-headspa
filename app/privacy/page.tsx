import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";

const SECTIONS = [
  { title: "What we collect", content: "When you place an order: name, email, shipping address, and payment info (processed by Stripe — never stored by us). When you browse: standard analytics data via privacy-respecting tools. If you subscribe to our email list: your email address." },
  { title: "How we use it", content: "To fulfil and communicate about your orders, respond to support enquiries, send marketing emails (opt-in only), and improve our site. We do not sell, rent, or share your data with third parties for marketing." },
  { title: "Third-party services", content: "Stripe (payment processing), Klaviyo (email marketing), Vercel (hosting). Each operates under its own privacy policy." },
  { title: "Your rights", content: "You may request a copy of your data, ask us to delete it, or opt out of marketing at any time using the unsubscribe link in any email. To exercise these rights, email hello@sorahair.co." },
  { title: "Contact", content: "For privacy questions: hello@sorahair.co" },
];

export const metadata = { title: "Privacy Policy — SORA" };

export default function PrivacyPage() {
  return (
    <>
      <Nav />
      <main className="pt-20">
        <div className="max-w-6xl mx-auto px-6 md:px-10 pt-12 pb-8 border-b border-border">
          <p className="text-[0.65rem] tracking-[0.22em] uppercase text-ink-muted font-medium mb-3">Legal</p>
          <h1 className="text-4xl font-bold tracking-[-0.025em] leading-none text-ink">Privacy policy</h1>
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

import Link from "next/link";
import { InstagramLogo, TiktokLogo, PinterestLogo } from "@phosphor-icons/react/dist/ssr";

const NAV = {
  Shop: [
    { label: "All products", href: "/products" },
    { label: "SORA Pro Massager", href: "/products/sora-pro-massager" },
    { label: "Scalp Elixir", href: "/products/sora-scalp-elixir" },
    { label: "Ritual Set", href: "/products/sora-ritual-set" },
  ],
  Learn: [
    { label: "How it works", href: "/#how-it-works" },
    { label: "About SORA", href: "/about" },
    { label: "Blog", href: "/blog" },
    { label: "FAQ", href: "/faq" },
  ],
  Support: [
    { label: "Track your order", href: "/track" },
    { label: "Shipping policy", href: "/shipping" },
    { label: "Returns & refunds", href: "/refund-policy" },
    { label: "Contact us", href: "mailto:hello@sorahair.co" },
  ],
  Legal: [
    { label: "Privacy policy", href: "/privacy" },
    { label: "Terms of service", href: "/terms" },
  ],
};

export function Footer() {
  return (
    <footer className="bg-surface-dark text-white">
      <div className="max-w-6xl mx-auto px-6 md:px-10 pt-16 md:pt-20 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-[2fr_1fr_1fr_1fr_1fr] gap-10 mb-14">
          <div>
            <p className="text-sm font-bold tracking-[0.2em] uppercase mb-4">SORA</p>
            <p className="text-sm text-white/40 leading-relaxed max-w-[28ch] mb-6">
              The at-home head spa. Scalp health, stress relief, and hair growth — in 15 minutes.
            </p>
            <div className="flex gap-4">
              <a href="#" aria-label="Instagram" className="text-white/30 hover:text-white transition-colors">
                <InstagramLogo size={18} />
              </a>
              <a href="#" aria-label="TikTok" className="text-white/30 hover:text-white transition-colors">
                <TiktokLogo size={18} />
              </a>
              <a href="#" aria-label="Pinterest" className="text-white/30 hover:text-white transition-colors">
                <PinterestLogo size={18} />
              </a>
            </div>
          </div>

          {Object.entries(NAV).map(([cat, items]) => (
            <div key={cat}>
              <p className="text-[0.6rem] tracking-[0.22em] uppercase text-white/30 font-medium mb-4">{cat}</p>
              <ul className="space-y-2.5">
                {items.map((item) => (
                  <li key={item.label}>
                    <Link href={item.href} className="text-sm text-white/50 hover:text-white transition-colors duration-200">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-white/[0.07] pt-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <p className="text-xs text-white/25">
            &copy; {new Date().getFullYear()} SORA. All rights reserved.
          </p>
          <div className="flex gap-3 flex-wrap">
            {["Visa", "Mastercard", "Amex", "PayPal", "Shop Pay"].map((p) => (
              <span key={p} className="text-[0.6rem] font-mono text-white/20 border border-white/10 px-1.5 py-0.5 rounded">
                {p}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

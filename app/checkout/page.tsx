"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, LockSimple, CheckCircle } from "@phosphor-icons/react";
import { Nav } from "@/components/Nav";
import { useCart } from "@/context/CartContext";

const FREE_SHIPPING = 75;

export default function CheckoutPage() {
  const { items, total, clear } = useCart();
  const [done, setDone] = useState(false);
  const [email, setEmail] = useState("");

  const shipping = total >= FREE_SHIPPING ? 0 : 6.99;
  const tax = +(total * 0.08).toFixed(2);
  const orderTotal = +(total + shipping + tax).toFixed(2);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setDone(true);
    clear();
  }

  if (done) {
    return (
      <>
        <Nav />
        <main className="pt-20 min-h-[80vh] flex items-center justify-center px-6">
          <div className="text-center max-w-sm">
            <div className="w-16 h-16 rounded-full bg-accent-sub flex items-center justify-center mx-auto mb-6">
              <CheckCircle size={28} weight="fill" className="text-accent" />
            </div>
            <h1 className="text-3xl font-bold text-ink mb-3">Order confirmed</h1>
            <p className="text-sm text-ink-muted mb-2">
              Confirmation sent to <strong>{email}</strong>.
            </p>
            <p className="text-sm text-ink-muted mb-8">
              Orders placed before 2pm ET ship same day. Tracking number within 24 hours.
            </p>
            <Link href="/products" className="inline-flex h-11 px-7 rounded-full bg-accent text-canvas text-sm font-semibold hover:bg-accent-hover active:scale-[0.97] transition-all items-center">
              Continue shopping
            </Link>
          </div>
        </main>
      </>
    );
  }

  if (items.length === 0) {
    return (
      <>
        <Nav />
        <main className="pt-20 min-h-[80vh] flex items-center justify-center px-6">
          <div className="text-center">
            <p className="text-xl font-bold text-ink mb-4">Your bag is empty</p>
            <Link href="/products" className="text-sm text-accent hover:underline">Browse products</Link>
          </div>
        </main>
      </>
    );
  }

  return (
    <>
      <Nav />
      <main className="pt-20">
        <div className="max-w-5xl mx-auto px-6 md:px-10 py-10 md:py-14 grid grid-cols-1 md:grid-cols-[1fr_360px] gap-10 md:gap-16">
          <div>
            <Link href="/cart" className="inline-flex items-center gap-1.5 text-xs text-ink-muted hover:text-ink transition-colors mb-8">
              <ArrowLeft size={12} /> Back to cart
            </Link>
            <h1 className="text-2xl font-bold text-ink mb-8">Checkout</h1>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <p className="text-xs font-semibold text-ink tracking-wide uppercase mb-3">Contact</p>
                <input type="email" placeholder="Email address" value={email} onChange={(e) => setEmail(e.target.value)} required
                  className="w-full h-11 px-4 rounded-xl border border-border bg-surface text-sm text-ink placeholder:text-ink-muted focus:outline-none focus:ring-2 focus:ring-accent/30" />
              </div>
              <div>
                <p className="text-xs font-semibold text-ink tracking-wide uppercase mb-3">Shipping address</p>
                <div className="space-y-3">
                  <input type="text" placeholder="Full name" required className="w-full h-11 px-4 rounded-xl border border-border bg-surface text-sm text-ink placeholder:text-ink-muted focus:outline-none focus:ring-2 focus:ring-accent/30" />
                  <input type="text" placeholder="Street address" required className="w-full h-11 px-4 rounded-xl border border-border bg-surface text-sm text-ink placeholder:text-ink-muted focus:outline-none focus:ring-2 focus:ring-accent/30" />
                  <div className="grid grid-cols-2 gap-3">
                    <input type="text" placeholder="City" required className="w-full h-11 px-4 rounded-xl border border-border bg-surface text-sm text-ink placeholder:text-ink-muted focus:outline-none focus:ring-2 focus:ring-accent/30" />
                    <input type="text" placeholder="ZIP code" required className="w-full h-11 px-4 rounded-xl border border-border bg-surface text-sm text-ink placeholder:text-ink-muted focus:outline-none focus:ring-2 focus:ring-accent/30" />
                  </div>
                </div>
              </div>
              <div>
                <p className="text-xs font-semibold text-ink tracking-wide uppercase mb-3">Payment</p>
                <div className="space-y-3">
                  <input type="text" placeholder="Card number" maxLength={19} required className="w-full h-11 px-4 rounded-xl border border-border bg-surface text-sm text-ink placeholder:text-ink-muted focus:outline-none focus:ring-2 focus:ring-accent/30 font-mono" />
                  <div className="grid grid-cols-2 gap-3">
                    <input type="text" placeholder="MM / YY" maxLength={7} required className="w-full h-11 px-4 rounded-xl border border-border bg-surface text-sm text-ink placeholder:text-ink-muted focus:outline-none focus:ring-2 focus:ring-accent/30 font-mono" />
                    <input type="text" placeholder="CVC" maxLength={4} required className="w-full h-11 px-4 rounded-xl border border-border bg-surface text-sm text-ink placeholder:text-ink-muted focus:outline-none focus:ring-2 focus:ring-accent/30 font-mono" />
                  </div>
                </div>
              </div>
              <button type="submit" className="w-full h-12 rounded-full bg-accent text-canvas text-sm font-semibold inline-flex items-center justify-center gap-2 hover:bg-accent-hover active:scale-[0.97] transition-all cursor-pointer">
                <LockSimple size={14} weight="bold" />
                Place order — ${orderTotal.toFixed(2)}
              </button>
              <p className="text-xs text-ink-muted text-center">Secure checkout. Card details are never stored.</p>
            </form>
          </div>

          {/* Summary */}
          <div>
            <div className="bg-surface rounded-2xl p-6 sticky top-24">
              <p className="text-sm font-bold text-ink mb-5">Order summary</p>
              <div className="space-y-3 mb-4 max-h-52 overflow-y-auto">
                {items.map((item) => (
                  <div key={item.id} className="flex justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-ink truncate">{item.title}</p>
                      <p className="text-[0.65rem] text-ink-muted">{item.variant} · Qty {item.quantity}</p>
                    </div>
                    <p className="text-xs font-semibold text-ink flex-shrink-0">${(item.price * item.quantity).toFixed(2)}</p>
                  </div>
                ))}
              </div>
              <div className="border-t border-border pt-4 space-y-2">
                <div className="flex justify-between text-xs text-ink-muted"><span>Subtotal</span><span>${total.toFixed(2)}</span></div>
                <div className="flex justify-between text-xs text-ink-muted"><span>Shipping</span><span>{shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`}</span></div>
                <div className="flex justify-between text-xs text-ink-muted"><span>Est. tax</span><span>${tax.toFixed(2)}</span></div>
                <div className="flex justify-between text-sm font-bold text-ink border-t border-border pt-3"><span>Total</span><span>${orderTotal.toFixed(2)}</span></div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}

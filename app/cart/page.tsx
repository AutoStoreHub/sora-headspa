"use client";

import Link from "next/link";
import { Trash, Minus, Plus, ShoppingBag, ArrowRight } from "@phosphor-icons/react";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { useCart } from "@/context/CartContext";

const FREE_SHIPPING = 75;

export default function CartPage() {
  const { items, remove, updateQty, total, freeShippingRemaining } = useCart();
  const shipping = total >= FREE_SHIPPING ? 0 : 6.99;
  const orderTotal = +(total + shipping).toFixed(2);

  return (
    <>
      <Nav />
      <main className="pt-20 min-h-[80vh]">
        <div className="max-w-6xl mx-auto px-6 md:px-10 pt-10 pb-6 border-b border-border">
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-ink">Your bag</h1>
        </div>

        {items.length === 0 ? (
          <div className="max-w-6xl mx-auto px-6 md:px-10 py-28 flex flex-col items-center text-center gap-4">
            <ShoppingBag size={40} className="text-border" />
            <p className="text-xl font-bold text-ink">Your bag is empty</p>
            <p className="text-sm text-ink-muted">Add the SORA Pro to start your head spa ritual.</p>
            <Link href="/products" className="mt-4 inline-flex h-11 px-7 rounded-full bg-accent text-canvas text-sm font-semibold hover:bg-accent-hover active:scale-[0.97] transition-all items-center gap-2">
              Shop now <ArrowRight size={14} weight="bold" />
            </Link>
          </div>
        ) : (
          <div className="max-w-6xl mx-auto px-6 md:px-10 py-10 grid grid-cols-1 md:grid-cols-[1fr_340px] gap-10">
            {/* Items */}
            <div>
              {freeShippingRemaining > 0 && (
                <div className="bg-accent-sub rounded-xl px-4 py-3 mb-6">
                  <p className="text-xs text-accent font-semibold">
                    Add ${freeShippingRemaining.toFixed(2)} more for free shipping
                  </p>
                  <div className="mt-2 h-1 bg-border rounded-full overflow-hidden">
                    <div className="h-full bg-accent rounded-full" style={{ width: `${Math.min(100, (total / FREE_SHIPPING) * 100)}%` }} />
                  </div>
                </div>
              )}

              <div className="space-y-5">
                {items.map((item) => (
                  <div key={item.id} className="flex gap-4 items-start border-b border-border pb-5">
                    <div className="w-20 h-24 rounded-xl bg-surface-dark flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-ink">{item.title}</p>
                      <p className="text-xs text-ink-muted mb-3">{item.variant}</p>
                      <div className="flex items-center gap-3">
                        <div className="flex items-center border border-border rounded-full">
                          <button onClick={() => updateQty(item.id, item.quantity - 1)} className="w-8 h-9 flex items-center justify-center text-ink-muted hover:text-ink cursor-pointer">
                            <Minus size={11} weight="bold" />
                          </button>
                          <span className="w-6 text-center text-sm font-semibold">{item.quantity}</span>
                          <button onClick={() => updateQty(item.id, item.quantity + 1)} className="w-8 h-9 flex items-center justify-center text-ink-muted hover:text-ink cursor-pointer">
                            <Plus size={11} weight="bold" />
                          </button>
                        </div>
                        <button onClick={() => remove(item.id)} className="text-ink-muted hover:text-ink transition-colors cursor-pointer">
                          <Trash size={14} />
                        </button>
                      </div>
                    </div>
                    <p className="text-sm font-bold text-ink">${(item.price * item.quantity).toFixed(2)}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Summary */}
            <div>
              <div className="bg-surface rounded-2xl p-6 sticky top-24">
                <p className="text-sm font-bold text-ink mb-5">Order summary</p>
                <div className="space-y-3 mb-5">
                  <div className="flex justify-between text-xs text-ink-muted">
                    <span>Subtotal</span><span>${total.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-xs text-ink-muted">
                    <span>Shipping</span><span>{shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`}</span>
                  </div>
                  <div className="flex justify-between text-xs text-ink-muted">
                    <span>Tax</span><span>Calculated at checkout</span>
                  </div>
                  <div className="flex justify-between text-sm font-bold text-ink border-t border-border pt-3">
                    <span>Estimated total</span><span>${orderTotal.toFixed(2)}</span>
                  </div>
                </div>
                <Link
                  href="/checkout"
                  className="flex items-center justify-center gap-2 w-full h-12 rounded-full bg-accent text-canvas text-sm font-semibold hover:bg-accent-hover active:scale-[0.97] transition-all"
                >
                  Proceed to checkout <ArrowRight size={14} weight="bold" />
                </Link>
              </div>
            </div>
          </div>
        )}
      </main>
      <Footer />
    </>
  );
}

"use client";

import { useEffect } from "react";
import Link from "next/link";
import { X, Trash, Plus, Minus, ArrowRight } from "@phosphor-icons/react";
import { useCart } from "@/context/CartContext";

const FREE_SHIPPING_THRESHOLD = 75;

export function CartDrawer() {
  const { items, drawerOpen, closeDrawer, remove, updateQty, total, freeShippingRemaining } =
    useCart();

  useEffect(() => {
    document.body.style.overflow = drawerOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [drawerOpen]);

  const pct = Math.min(100, (total / FREE_SHIPPING_THRESHOLD) * 100);

  return (
    <>
      {/* Backdrop */}
      <div
        onClick={closeDrawer}
        className={`fixed inset-0 z-[70] bg-ink/30 backdrop-blur-sm transition-opacity duration-300 ${
          drawerOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      />

      {/* Drawer */}
      <div
        className={`fixed top-0 right-0 h-full w-full max-w-sm z-[80] bg-canvas flex flex-col shadow-2xl transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          drawerOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-border">
          <p className="text-sm font-bold text-ink">
            Your bag {items.length > 0 && <span className="text-ink-muted font-normal">({items.length})</span>}
          </p>
          <button
            onClick={closeDrawer}
            className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-surface transition-colors cursor-pointer"
          >
            <X size={16} />
          </button>
        </div>

        {/* Free shipping bar */}
        <div className="px-6 py-3 bg-surface border-b border-border">
          {freeShippingRemaining === 0 ? (
            <p className="text-xs text-accent font-semibold">Free shipping unlocked</p>
          ) : (
            <p className="text-xs text-ink-muted">
              Add <span className="text-ink font-semibold">${freeShippingRemaining.toFixed(2)}</span> more for free shipping
            </p>
          )}
          <div className="mt-2 h-1 bg-border rounded-full overflow-hidden">
            <div
              className="h-full bg-accent rounded-full transition-all duration-500"
              style={{ width: `${pct}%` }}
            />
          </div>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-6 py-4">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center gap-4">
              <p className="text-base font-semibold text-ink">Your bag is empty</p>
              <p className="text-sm text-ink-muted">Add the SORA Pro to start your head spa ritual.</p>
              <button
                onClick={closeDrawer}
                className="mt-2 text-sm text-accent hover:underline cursor-pointer"
              >
                Continue shopping
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {items.map((item) => (
                <div key={item.id} className="flex gap-3 items-start">
                  <div className="w-16 h-20 rounded-xl bg-surface-dark flex-shrink-0 overflow-hidden" />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold text-ink truncate">{item.title}</p>
                    <p className="text-[0.65rem] text-ink-muted mb-2">{item.variant}</p>
                    <div className="flex items-center gap-2">
                      <div className="flex items-center border border-border rounded-full">
                        <button
                          onClick={() => updateQty(item.id, item.quantity - 1)}
                          className="w-6 h-7 flex items-center justify-center text-ink-muted hover:text-ink cursor-pointer"
                        >
                          <Minus size={10} weight="bold" />
                        </button>
                        <span className="w-5 text-center text-xs font-semibold">{item.quantity}</span>
                        <button
                          onClick={() => updateQty(item.id, item.quantity + 1)}
                          className="w-6 h-7 flex items-center justify-center text-ink-muted hover:text-ink cursor-pointer"
                        >
                          <Plus size={10} weight="bold" />
                        </button>
                      </div>
                      <button
                        onClick={() => remove(item.id)}
                        className="text-ink-muted hover:text-ink transition-colors cursor-pointer"
                      >
                        <Trash size={13} />
                      </button>
                    </div>
                  </div>
                  <p className="text-xs font-bold text-ink flex-shrink-0">
                    ${(item.price * item.quantity).toFixed(2)}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="px-6 py-5 border-t border-border space-y-3">
            <div className="flex justify-between text-sm">
              <span className="text-ink-muted">Subtotal</span>
              <span className="font-bold text-ink">${total.toFixed(2)}</span>
            </div>
            <Link
              href="/checkout"
              onClick={closeDrawer}
              className="flex items-center justify-center gap-2 w-full h-12 rounded-full bg-accent text-canvas text-sm font-semibold hover:bg-accent-hover active:scale-[0.97] transition-all"
            >
              Checkout
              <ArrowRight size={14} weight="bold" />
            </Link>
            <button
              onClick={closeDrawer}
              className="w-full text-xs text-ink-muted hover:text-ink transition-colors text-center cursor-pointer"
            >
              Continue shopping
            </button>
          </div>
        )}
      </div>
    </>
  );
}

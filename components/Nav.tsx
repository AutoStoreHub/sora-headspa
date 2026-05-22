"use client";

import Link from "next/link";
import { useState } from "react";
import { List, X, ShoppingBag } from "@phosphor-icons/react";
import { useCart } from "@/context/CartContext";

const LINKS = [
  { label: "Shop", href: "/products" },
  { label: "How it works", href: "/#how-it-works" },
  { label: "About", href: "/about" },
  { label: "FAQ", href: "/faq" },
];

export function Nav() {
  const [open, setOpen] = useState(false);
  const { itemCount, openDrawer } = useCart();

  return (
    <>
      <header className="fixed top-8 left-0 right-0 z-50 flex items-center justify-center px-6 pointer-events-none">
        <nav className="w-full max-w-4xl bg-canvas/90 backdrop-blur-xl border border-border rounded-full px-5 py-3 flex items-center justify-between pointer-events-auto shadow-sm">
          <Link href="/" className="text-sm font-bold tracking-[0.15em] uppercase text-ink">
            SORA
          </Link>

          <div className="hidden md:flex items-center gap-7">
            {LINKS.map((l) => (
              <Link
                key={l.label}
                href={l.href}
                className="text-xs text-ink-muted hover:text-ink transition-colors duration-200 font-medium"
              >
                {l.label}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={openDrawer}
              className="relative flex items-center justify-center w-9 h-9 rounded-full hover:bg-surface transition-colors duration-200 cursor-pointer"
              aria-label="Cart"
            >
              <ShoppingBag size={17} />
              {itemCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-accent text-canvas text-[0.55rem] font-bold rounded-full flex items-center justify-center">
                  {itemCount > 9 ? "9+" : itemCount}
                </span>
              )}
            </button>
            <button
              onClick={() => setOpen(true)}
              className="md:hidden flex items-center justify-center w-9 h-9 rounded-full hover:bg-surface transition-colors duration-200 cursor-pointer"
              aria-label="Menu"
            >
              <List size={17} />
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile menu */}
      {open && (
        <div className="fixed inset-0 z-[60] bg-canvas flex flex-col px-6 pt-8 pb-10">
          <div className="flex items-center justify-between mb-12">
            <Link href="/" className="text-sm font-bold tracking-[0.15em] uppercase text-ink">
              SORA
            </Link>
            <button
              onClick={() => setOpen(false)}
              className="w-9 h-9 flex items-center justify-center rounded-full hover:bg-surface cursor-pointer"
            >
              <X size={18} />
            </button>
          </div>
          <nav className="flex flex-col gap-6">
            {LINKS.map((l) => (
              <Link
                key={l.label}
                href={l.href}
                onClick={() => setOpen(false)}
                className="text-2xl font-bold text-ink hover:text-accent transition-colors duration-200"
              >
                {l.label}
              </Link>
            ))}
          </nav>
          <div className="mt-auto">
            <Link
              href="/products"
              onClick={() => setOpen(false)}
              className="inline-flex items-center h-12 px-8 rounded-full bg-accent text-canvas text-sm font-semibold hover:bg-accent-hover transition-all"
            >
              Shop all products
            </Link>
          </div>
        </div>
      )}
    </>
  );
}

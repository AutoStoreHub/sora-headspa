"use client";

import { use, useState } from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, Star, CheckCircle, ShoppingBag, Minus, Plus } from "@phosphor-icons/react";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { useCart } from "@/context/CartContext";
import { getProductById, PRODUCTS } from "@/lib/products";

export default function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const raw = getProductById(id);
  if (!raw) return notFound();
  const product = raw;

  const [activeImg, setActiveImg] = useState(0);
  const [colorIdx, setColorIdx] = useState(0);
  const [size, setSize] = useState(product.sizes[0]);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const { add } = useCart();

  function handleAdd() {
    for (let i = 0; i < qty; i++) {
      add({
        id: `${product.id}-${colorIdx}-${size}`,
        title: product.name,
        variant: `${product.colors[colorIdx]?.name ?? "Default"} / ${size}`,
        price: product.price,
        image: "",
      });
    }
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  }

  const related = PRODUCTS.filter((p) => p.id !== product.id && p.category === product.category).slice(0, 3);

  return (
    <>
      <Nav />
      <main className="pt-20">
        <div className="max-w-6xl mx-auto px-6 md:px-10 py-4 border-b border-border">
          <Link href="/products" className="inline-flex items-center gap-1.5 text-xs text-ink-muted hover:text-ink transition-colors">
            <ArrowLeft size={12} /> All products
          </Link>
        </div>

        <div className="max-w-6xl mx-auto px-6 md:px-10 py-10 md:py-16 grid grid-cols-1 md:grid-cols-[1fr_1fr] gap-10 md:gap-16">
          {/* Visual */}
          <div className="sticky top-24 self-start">
            {/* Main image */}
            <div className="relative overflow-hidden rounded-3xl aspect-square mb-3"
              style={{ background: `linear-gradient(145deg, ${product.cardGradient[0]} 0%, ${product.cardGradient[1]} 100%)` }}
            >
              <Image
                src={product.images[activeImg]}
                alt={product.name}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
                priority
              />
              {product.tag && (
                <span className="absolute top-4 left-4 z-10 text-[0.6rem] tracking-[0.12em] uppercase font-semibold bg-canvas/90 text-accent px-2.5 py-1 rounded-full">
                  {product.tag}
                </span>
              )}
            </div>

            {/* Thumbnails */}
            {product.images.length > 1 && (
              <div className="flex gap-2">
                {product.images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveImg(i)}
                    className={`relative w-16 h-16 rounded-xl overflow-hidden flex-shrink-0 transition-all cursor-pointer ${
                      activeImg === i ? "ring-2 ring-accent ring-offset-2" : "opacity-60 hover:opacity-100"
                    }`}
                  >
                    <Image src={img} alt={`${product.name} view ${i + 1}`} fill className="object-cover" sizes="64px" />
                  </button>
                ))}
              </div>
            )}

            {/* Rating */}
            <div className="flex items-center gap-2 mt-4">
              <div className="flex gap-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={14} weight={i < Math.floor(product.rating) ? "fill" : "regular"} className={i < Math.floor(product.rating) ? "text-accent" : "text-border"} />
                ))}
              </div>
              <span className="text-sm font-semibold text-ink">{product.rating}</span>
              <span className="text-xs text-ink-muted">({product.reviews.toLocaleString()} reviews)</span>
            </div>
          </div>

          {/* Info */}
          <div>
            <p className="text-xs text-ink-muted font-medium mb-2">SORA</p>
            <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-ink mb-1">{product.name}</h1>
            <p className="text-sm text-ink-muted italic mb-5">{product.tagline}</p>

            <div className="flex items-baseline gap-3 mb-6">
              <p className="text-3xl font-bold text-ink">${product.price}</p>
              {product.compareAt && (
                <p className="text-base text-ink-muted line-through">${product.compareAt}</p>
              )}
            </div>

            {/* Scarcity */}
            <div className="flex items-center gap-2 bg-accent-sub px-3 py-2 rounded-lg mb-6 w-fit">
              <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
              <span className="text-xs text-accent font-semibold">
                {5 + (product.id.charCodeAt(0) % 6)} left in stock
              </span>
            </div>

            {/* Colors */}
            {product.colors.length > 1 && (
              <div className="mb-6">
                <p className="text-xs font-semibold text-ink mb-3">
                  Color: <span className="font-normal text-ink-muted">{product.colors[colorIdx].name}</span>
                </p>
                <div className="flex gap-2.5">
                  {product.colors.map((c, i) => (
                    <button
                      key={c.name}
                      title={c.name}
                      onClick={() => setColorIdx(i)}
                      className="w-8 h-8 rounded-full cursor-pointer transition-all"
                      style={{
                        backgroundColor: c.hex,
                        border: "2px solid oklch(88% 0.008 80)",
                        boxShadow: colorIdx === i ? "0 0 0 2px var(--color-canvas), 0 0 0 4px var(--color-accent)" : undefined,
                      }}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Sizes */}
            {product.sizes.length > 1 && (
              <div className="mb-6">
                <p className="text-xs font-semibold text-ink mb-3">Size</p>
                <div className="flex gap-2 flex-wrap">
                  {product.sizes.map((s) => (
                    <button
                      key={s}
                      onClick={() => setSize(s)}
                      className={`h-9 px-4 rounded-lg text-sm font-medium transition-all cursor-pointer ${
                        size === s ? "bg-ink text-canvas" : "bg-surface border border-border text-ink-muted hover:border-ink/30"
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Qty + ATC */}
            <div className="flex gap-3 mb-8">
              <div className="flex items-center border border-border rounded-full">
                <button onClick={() => setQty((q) => Math.max(1, q - 1))} className="w-10 h-11 flex items-center justify-center text-ink-muted hover:text-ink cursor-pointer">
                  <Minus size={12} weight="bold" />
                </button>
                <span className="w-8 text-center text-sm font-semibold">{qty}</span>
                <button onClick={() => setQty((q) => q + 1)} className="w-10 h-11 flex items-center justify-center text-ink-muted hover:text-ink cursor-pointer">
                  <Plus size={12} weight="bold" />
                </button>
              </div>
              <button
                onClick={handleAdd}
                className={`flex-1 h-11 rounded-full text-sm font-semibold inline-flex items-center justify-center gap-2 active:scale-[0.97] transition-all cursor-pointer ${
                  added ? "bg-surface-dark text-white" : "bg-accent text-canvas hover:bg-accent-hover"
                }`}
              >
                {added ? (
                  <><CheckCircle size={15} weight="fill" /> Added to bag</>
                ) : (
                  <><ShoppingBag size={15} weight="light" /> Add to bag — ${(product.price * qty).toFixed(2)}</>
                )}
              </button>
            </div>

            <div className="flex flex-wrap gap-4 text-xs text-ink-muted pb-8 border-b border-border mb-8">
              {["Free shipping over $75", "60-day returns", "Secure checkout"].map((t) => (
                <span key={t}>{t}</span>
              ))}
            </div>

            {/* Benefits */}
            <div className="mb-8">
              <p className="text-xs font-semibold text-ink tracking-wide uppercase mb-4">Benefits</p>
              <ul className="space-y-3">
                {product.benefits.map((b) => (
                  <li key={b} className="flex items-start gap-3 text-sm text-ink-muted">
                    <CheckCircle size={15} weight="fill" className="text-accent flex-shrink-0 mt-0.5" />
                    {b}
                  </li>
                ))}
              </ul>
            </div>

            {/* How to use */}
            <div className="mb-8 bg-surface rounded-2xl p-6">
              <p className="text-xs font-semibold text-ink tracking-wide uppercase mb-3">How to use</p>
              <p className="text-sm text-ink-muted leading-relaxed">{product.howToUse}</p>
            </div>

            {/* Material */}
            <p className="text-xs text-ink-muted">
              <span className="font-semibold text-ink">Material: </span>{product.material}
            </p>
          </div>
        </div>

        {/* Related */}
        {related.length > 0 && (
          <div className="border-t border-border">
            <div className="max-w-6xl mx-auto px-6 md:px-10 py-14">
              <p className="text-xs font-semibold tracking-[0.22em] uppercase text-ink mb-8">You might also like</p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {related.map((p) => (
                  <Link key={p.id} href={`/products/${p.id}`} className="group flex gap-4 items-center p-4 rounded-xl hover:bg-surface transition-colors">
                    <div
                      className="w-14 h-18 rounded-lg flex-shrink-0"
                      style={{ background: `linear-gradient(145deg, ${p.cardGradient[0]}, ${p.cardGradient[1]})`, minHeight: "4.5rem" }}
                    />
                    <div>
                      <p className="text-xs text-ink-muted">SORA</p>
                      <p className="text-sm font-semibold text-ink group-hover:text-accent transition-colors">{p.name}</p>
                      <p className="text-sm text-ink-muted">${p.price}</p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        )}
      </main>
      <Footer />
    </>
  );
}

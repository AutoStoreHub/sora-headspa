"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { CaretDown } from "@phosphor-icons/react";
import { CATEGORIES, PRODUCTS, SORT_OPTIONS, filterAndSort, type CategoryFilter, type SortOption } from "@/lib/products";
import { ProductCard } from "@/components/ProductCard";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";

function ProductsClient() {
  const searchParams = useSearchParams();
  const urlCat = searchParams.get("category") as CategoryFilter | null;
  const [category, setCategory] = useState<CategoryFilter>(
    CATEGORIES.includes(urlCat as CategoryFilter) ? (urlCat as CategoryFilter) : "All"
  );
  const [sort, setSort] = useState<SortOption>("featured");

  useEffect(() => {
    if (urlCat && CATEGORIES.includes(urlCat as CategoryFilter)) setCategory(urlCat as CategoryFilter);
  }, [urlCat]);

  const visible = filterAndSort(PRODUCTS, category, sort);

  return (
    <>
      {/* Filter bar */}
      <div className="sticky top-0 z-40 bg-canvas/95 backdrop-blur-md border-b border-border">
        <div className="max-w-6xl mx-auto px-6 md:px-10 py-3.5 flex items-center justify-between gap-6">
          <div className="flex items-center gap-2 overflow-x-auto flex-shrink-0">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`h-8 px-4 rounded-full text-xs font-medium transition-all duration-200 cursor-pointer whitespace-nowrap flex-shrink-0 ${
                  category === cat ? "bg-ink text-canvas" : "bg-surface text-ink-muted hover:text-ink"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-3 flex-shrink-0 ml-auto">
            <p className="text-xs text-ink-muted whitespace-nowrap">{visible.length} products</p>
            <div className="relative">
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value as SortOption)}
                className="appearance-none h-8 pl-3 pr-7 rounded-full text-xs bg-surface text-ink border border-border cursor-pointer focus:outline-none focus:ring-2 focus:ring-accent/30"
              >
                {SORT_OPTIONS.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
              </select>
              <CaretDown size={11} weight="bold" className="absolute right-2.5 top-1/2 -translate-y-1/2 text-ink-muted pointer-events-none" />
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 md:px-10 py-12">
        <AnimatePresence mode="popLayout">
          {visible.length === 0 ? (
            <motion.div
              key="empty"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="py-28 text-center"
            >
              <p className="text-2xl font-bold text-ink mb-3">Nothing here.</p>
              <button onClick={() => setCategory("All")} className="text-sm text-accent hover:underline cursor-pointer">
                Clear filter
              </button>
            </motion.div>
          ) : (
            <motion.div key="grid" layout className="grid grid-cols-2 md:grid-cols-4 gap-x-5 gap-y-10">
              {visible.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </>
  );
}

export default function ProductsPage() {
  return (
    <>
      <Nav />
      <main className="pt-20">
        <div className="max-w-6xl mx-auto px-6 md:px-10 pt-12 pb-8 border-b border-border">
          <p className="text-[0.65rem] tracking-[0.22em] uppercase text-ink-muted font-medium mb-3">
            The collection
          </p>
          <h1 className="text-4xl md:text-5xl font-bold tracking-[-0.025em] leading-none text-ink">
            Shop SORA
          </h1>
        </div>

        <Suspense fallback={<div className="h-12 border-b border-border" />}>
          <ProductsClient />
        </Suspense>
      </main>
      <Footer />
    </>
  );
}

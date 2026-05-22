"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Star, ShoppingBag, CheckCircle } from "@phosphor-icons/react";
import { type Product } from "@/lib/products";
import { useCart } from "@/context/CartContext";

export function ProductCard({ product, index }: { product: Product; index: number }) {
  const [added, setAdded] = useState(false);
  const { add } = useCart();

  function handleAdd(e: React.MouseEvent) {
    e.preventDefault();
    e.stopPropagation();
    add({
      id: product.id,
      title: product.name,
      variant: product.colors[0]?.name ?? "Default",
      price: product.price,
      image: product.image,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: "spring", stiffness: 70, damping: 18, delay: index * 0.07 }}
      layout
    >
      <Link href={`/products/${product.id}`} className="group block">
        {/* Image */}
        <div
          className="relative overflow-hidden rounded-2xl aspect-[3/4] mb-4"
          style={{ background: `linear-gradient(145deg, ${product.cardGradient[0]} 0%, ${product.cardGradient[1]} 100%)` }}
        >
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(max-width: 768px) 50vw, 25vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />

          {/* Tag */}
          {product.tag && (
            <span className="absolute top-3 left-3 z-10 text-[0.6rem] tracking-[0.12em] uppercase font-semibold bg-canvas/90 text-accent px-2.5 py-1 rounded-full">
              {product.tag}
            </span>
          )}

          {/* Add to bag overlay */}
          <div className="absolute inset-x-0 bottom-0 z-10 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] p-3">
            <button
              onClick={handleAdd}
              className={`w-full h-10 rounded-full text-xs font-semibold inline-flex items-center justify-center gap-1.5 active:scale-[0.97] transition-all cursor-pointer ${
                added ? "bg-surface-dark text-white" : "bg-canvas text-ink hover:bg-surface"
              }`}
            >
              {added ? (
                <><CheckCircle size={14} weight="fill" className="text-accent" /> Added</>
              ) : (
                <><ShoppingBag size={13} /> Add to bag</>
              )}
            </button>
          </div>
        </div>

        {/* Info */}
        <div>
          <div className="flex items-start justify-between gap-2 mb-1">
            <p className="text-sm font-semibold text-ink group-hover:text-accent transition-colors duration-200">
              {product.name}
            </p>
            <p className="text-sm font-bold text-ink flex-shrink-0">${product.price}</p>
          </div>
          <p className="text-xs text-ink-muted mb-2">{product.tagline}</p>
          <div className="flex items-center gap-1">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                size={10}
                weight={i < Math.floor(product.rating) ? "fill" : "regular"}
                className={i < Math.floor(product.rating) ? "text-accent" : "text-border"}
              />
            ))}
            <span className="text-[0.65rem] text-ink-muted ml-1">({product.reviews.toLocaleString()})</span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

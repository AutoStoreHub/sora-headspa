"use client";

import { motion, type Variants } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Waves } from "@phosphor-icons/react";

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.1 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 70, damping: 18 } },
};

export function Hero() {
  return (
    <section className="min-h-[100dvh] grid grid-cols-1 md:grid-cols-[55fr_45fr] overflow-hidden">
      {/* Left: content */}
      <div className="flex flex-col justify-center px-6 md:px-14 lg:px-20 pt-32 pb-16">
        <motion.div variants={container} initial="hidden" animate="show" className="max-w-[560px]">
          <motion.p
            variants={item}
            className="inline-flex items-center gap-2 text-[0.65rem] tracking-[0.22em] uppercase text-accent font-semibold mb-8"
          >
            <Waves size={10} weight="fill" />
            Head spa, at home
          </motion.p>

          <motion.h1
            variants={item}
            className="text-[3.2rem] md:text-[5rem] lg:text-[5.5rem] font-bold tracking-[-0.03em] leading-[0.92] text-ink mb-7"
          >
            Your scalp
            <br />
            <span className="text-ink-muted">deserves</span>
            <br />
            this.
          </motion.h1>

          <motion.p variants={item} className="text-base md:text-lg text-ink-muted leading-relaxed max-w-[46ch] mb-8">
            The SORA Pro brings 42°C heat and dual-mode vibration to your shower — the exact protocol Japanese head spas use for scalp health and hair growth.
          </motion.p>

          <motion.div variants={item} className="flex flex-wrap gap-3 mb-8">
            <Link
              href="/products/sora-pro-massager"
              className="inline-flex items-center gap-2 h-12 px-7 bg-accent text-canvas text-sm font-semibold rounded-full hover:bg-accent-hover active:scale-[0.97] transition-all duration-200"
            >
              Shop the Pro — $47
              <ArrowRight size={14} weight="bold" />
            </Link>
            <Link
              href="/#how-it-works"
              className="inline-flex items-center h-12 px-7 border border-border text-ink text-sm font-medium rounded-full hover:bg-surface active:scale-[0.97] transition-all duration-200"
            >
              How it works
            </Link>
          </motion.div>

          <motion.div variants={item} className="flex flex-wrap gap-6 text-xs text-ink-muted">
            {["Free shipping over $75", "60-day returns", "IPX7 waterproof"].map((t) => (
              <span key={t} className="flex items-center gap-1.5">
                <span className="w-1 h-1 rounded-full bg-accent-sub border border-accent/30" />
                {t}
              </span>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Right: visual */}
      <div
        className="relative hidden md:flex flex-col justify-end overflow-hidden"
        style={{ background: "linear-gradient(160deg, #1E3A2F 0%, #2C5040 50%, #4A8C6F 100%)" }}
      >
        {/* Radial glow */}
        <div
          className="absolute inset-0"
          style={{
            background: "radial-gradient(ellipse at 60% 40%, rgba(74,140,111,0.35) 0%, transparent 65%)",
          }}
        />

        {/* Dot grid */}
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.4) 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
        />

        {/* Watermark */}
        <p
          className="absolute top-1/2 left-0 right-0 text-center -translate-y-1/2 select-none pointer-events-none font-black text-white/[0.04] tracking-widest"
          style={{ fontSize: "clamp(6rem, 16vw, 14rem)", letterSpacing: "-0.04em" }}
        >
          SORA
        </p>

        {/* Floating card */}
        <div className="relative z-10 m-10">
          <div className="bg-white/[0.07] backdrop-blur-xl border border-white/[0.1] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] rounded-2xl p-7">
            <div className="flex items-start justify-between mb-4">
              <div>
                <p className="text-[0.6rem] tracking-[0.2em] uppercase text-accent font-semibold mb-1.5">
                  #1 best seller
                </p>
                <p className="text-white text-xl font-bold tracking-tight">SORA Pro Massager</p>
              </div>
              <p className="text-white text-2xl font-bold">$47</p>
            </div>

            <p className="text-white/45 text-xs leading-relaxed mb-5">
              42°C heat · dual vibration · IPX7 · USB-C · 3hr battery
            </p>

            <div className="flex gap-2 mb-5">
              {["Forest", "Slate", "Cream"].map((c) => (
                <span key={c} className="text-white/50 text-[0.65rem] border border-white/[0.12] rounded-full px-2.5 py-0.5">
                  {c}
                </span>
              ))}
            </div>

            <div className="h-px bg-white/[0.08] mb-4" />

            <div className="flex items-center gap-3 text-[0.65rem] text-white/35">
              <span>4.8 stars</span>
              <span>·</span>
              <span>1,847 reviews</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

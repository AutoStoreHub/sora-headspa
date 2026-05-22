"use client";

import { useState } from "react";
import { ArrowRight } from "@phosphor-icons/react";

export function EmailCapture() {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "loading" | "done">("idle");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email.trim()) return;
    setState("loading");
    await new Promise((r) => setTimeout(r, 800));
    setState("done");
  }

  return (
    <section className="bg-surface-dark py-20 md:py-28">
      <div className="max-w-6xl mx-auto px-6 md:px-10 grid grid-cols-1 md:grid-cols-[1fr_1fr] gap-12 items-center">
        <div>
          <p className="text-[0.65rem] tracking-[0.22em] uppercase text-white/35 font-medium mb-4">
            Head spa secrets
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight leading-tight mb-4">
            Get the 5-minute
            <br />
            <span className="text-white/30">scalp care routine.</span>
          </h2>
          <p className="text-sm text-white/40 leading-relaxed max-w-[42ch]">
            Join 18,000+ people getting our weekly head spa tips, science-backed hair growth guides, and early access to new drops.
          </p>
        </div>

        <div>
          {state === "done" ? (
            <div className="bg-white/[0.06] border border-white/[0.1] rounded-2xl p-8 text-center">
              <p className="text-white font-semibold mb-1">You&apos;re in.</p>
              <p className="text-sm text-white/50">Your first guide is heading to your inbox now.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-3">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                required
                className="w-full h-12 px-5 rounded-full bg-white/[0.07] border border-white/[0.12] text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-accent/60 transition-colors"
              />
              <button
                type="submit"
                disabled={state === "loading"}
                className="w-full h-12 rounded-full bg-accent text-canvas text-sm font-semibold inline-flex items-center justify-center gap-2 hover:bg-accent-hover active:scale-[0.97] transition-all cursor-pointer disabled:opacity-60"
              >
                {state === "loading" ? "Subscribing…" : (
                  <>Get the free guide <ArrowRight size={14} weight="bold" /></>
                )}
              </button>
              <p className="text-[0.65rem] text-white/25 text-center">No spam. Unsubscribe anytime.</p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

"use client";

import { useState, useEffect } from "react";

const NAMES = ["Camille R.", "Juno T.", "Priya M.", "Soraya K.", "Leila N.", "Mia D.", "Hana V.", "Zoe W."];
const CITIES = ["New York", "Los Angeles", "Toronto", "London", "Chicago", "Austin", "Seattle", "Miami"];
const PRODUCTS = ["SORA Pro Massager", "Ritual Set", "Scalp Elixir", "Jade Comb"];

function rand<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

export function SocialProofToast() {
  const [visible, setVisible] = useState(false);
  const [data, setData] = useState({ name: "", city: "", product: "" });

  useEffect(() => {
    function show() {
      setData({ name: rand(NAMES), city: rand(CITIES), product: rand(PRODUCTS) });
      setVisible(true);
      setTimeout(() => setVisible(false), 4500);
    }

    const first = setTimeout(show, 12000 + Math.random() * 6000);
    const interval = setInterval(show, 32000 + Math.random() * 12000);
    return () => { clearTimeout(first); clearInterval(interval); };
  }, []);

  return (
    <div
      className="fixed bottom-6 left-6 z-[90] transition-all duration-400 pointer-events-none"
      style={{ opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(12px)" }}
    >
      {visible && (
        <div className="bg-canvas border border-border rounded-2xl px-4 py-3 shadow-lg flex items-center gap-3 max-w-[260px]">
          <div className="w-8 h-8 rounded-full bg-accent-sub flex-shrink-0 flex items-center justify-center text-accent text-xs font-bold">
            {data.name[0]}
          </div>
          <div>
            <p className="text-xs font-semibold text-ink">{data.name} in {data.city}</p>
            <p className="text-[0.65rem] text-ink-muted">Just purchased {data.product}</p>
          </div>
        </div>
      )}
    </div>
  );
}

"use client";

import { useState, useEffect } from "react";
import { X } from "@phosphor-icons/react";

const MESSAGES = [
  "Free shipping on orders over $75",
  "New: SORA Scalp Elixir — rosemary + peppermint formula",
  "60-day returns, no questions asked",
  "Head spa ritual in 15 minutes. At home.",
];

export function AnnouncementBar() {
  const [idx, setIdx] = useState(0);
  const [fading, setFading] = useState(false);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const t = setInterval(() => {
      setFading(true);
      setTimeout(() => {
        setIdx((i) => (i + 1) % MESSAGES.length);
        setFading(false);
      }, 350);
    }, 4000);
    return () => clearInterval(t);
  }, []);

  if (!visible) return null;

  return (
    <div className="bg-accent text-canvas text-xs font-medium py-2.5 px-4 flex items-center justify-center relative">
      <span
        className="transition-opacity duration-350"
        style={{ opacity: fading ? 0 : 1 }}
      >
        {MESSAGES[idx]}
      </span>
      <button
        onClick={() => setVisible(false)}
        className="absolute right-4 text-canvas/60 hover:text-canvas transition-colors cursor-pointer"
        aria-label="Dismiss"
      >
        <X size={13} weight="bold" />
      </button>
    </div>
  );
}

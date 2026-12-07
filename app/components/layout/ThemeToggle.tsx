"use client";

import { useSyncExternalStore } from "react";

const root = () => document.documentElement;

function subscribe(cb: () => void) {
  const mo = new MutationObserver(cb);
  mo.observe(root(), { attributes: true, attributeFilter: ["class"] });
  return () => mo.disconnect();
}

const FRAMES = 12;
const TRAVEL = 0.65; // share of the whole transition that one pillar spends sliding

/**
 * clip-path keyframes made of a few tall pillars. They slide into place one after
 * another, alternating between coming from the left and from the right.
 */
function pillarFrames() {
  const count = innerWidth < 640 ? 4 : 6;
  const width = Math.ceil(innerWidth / count);

  return Array.from({ length: FRAMES + 1 }, (_, f) => {
    const t = f / FRAMES;
    const d = Array.from({ length: count }, (_, i) => {
      const delay = (i / (count - 1)) * (1 - TRAVEL);
      const k = Math.min(1, Math.max(0, (t - delay) / TRAVEL));
      const eased = 1 - (1 - k) ** 3;
      const home = i * width;
      const start = i % 2 === 0 ? -width - 1 : innerWidth; // off screen: left or right
      const x = start + (home - start) * eased;
      return `M${x.toFixed(1)} 0h${width + 1}v${innerHeight}h${-(width + 1)}z`;
    });
    return `path("${d.join("")}")`;
  });
}

/** Fixed top-right light/dark switch. The saved choice is applied before paint by a script in layout.tsx. */
export default function ThemeToggle() {
  const dark = useSyncExternalStore(
    subscribe,
    () => root().classList.contains("dark"),
    () => false,
  );

  const toggle = () => {
    const next = !root().classList.contains("dark");
    const apply = () => {
      root().classList.toggle("dark", next);
      try {
        localStorage.setItem("theme", next ? "dark" : "light");
      } catch {}
    };

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!document.startViewTransition || reduce) {
      apply();
      return;
    }

    // the new theme slides in as pillars from both sides
    const frames = pillarFrames();

    const t = document.startViewTransition(apply);
    t.ready.then(() => {
      root().animate(
        { clipPath: frames },
        { duration: 700, easing: "linear", fill: "forwards", pseudoElement: "::view-transition-new(root)" },
      );
    });
  };

  return (
    <button
      onClick={toggle}
      className="theme-toggle brut-sm"
      aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
      title={dark ? "Light mode" : "Dark mode"}
    >
      {dark ? (
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
          <circle cx="12" cy="12" r="4.2" />
          <path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8" />
        </svg>
      ) : (
        <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
          <path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z" />
        </svg>
      )}
    </button>
  );
}

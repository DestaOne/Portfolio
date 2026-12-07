"use client";

import { useSyncExternalStore } from "react";

const root = () => document.documentElement;

function subscribe(cb: () => void) {
  const mo = new MutationObserver(cb);
  mo.observe(root(), { attributes: true, attributeFilter: ["class"] });
  return () => mo.disconnect();
}

const CELL = 96; // two squares of the 48px background grid
const FRAMES = 30;
const GROW = 0.35; // share of the whole transition that one square takes to fill in

/**
 * clip-path keyframes made of one rectangle per grid square. Each square grows from
 * its centre, later the further it is from (x, y).
 */
function squareFrames(x: number, y: number) {
  const top = -(window.scrollY % CELL); // line the squares up with the page grid
  const cells: { cx: number; cy: number }[] = [];
  for (let cy = top + CELL / 2; cy < innerHeight + CELL / 2; cy += CELL) {
    for (let cx = CELL / 2; cx < innerWidth + CELL / 2; cx += CELL) cells.push({ cx, cy });
  }
  const far = Math.max(...cells.map((c) => Math.hypot(c.cx - x, c.cy - y)));

  return Array.from({ length: FRAMES + 1 }, (_, f) => {
    const t = f / FRAMES;
    const d = cells.map(({ cx, cy }) => {
      const delay = (Math.hypot(cx - x, cy - y) / far) * (1 - GROW);
      const k = Math.min(1, Math.max(0, (t - delay) / GROW));
      const size = k * (CELL + 1); // +1 hides hairline seams
      return `M${(cx - size / 2).toFixed(1)} ${(cy - size / 2).toFixed(1)}h${size.toFixed(1)}v${size.toFixed(1)}h${(-size).toFixed(1)}z`;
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

  const toggle = (e: React.MouseEvent<HTMLButtonElement>) => {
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

    // the new theme appears square by square, in a wave starting at the button
    const r = e.currentTarget.getBoundingClientRect();
    const frames = squareFrames(r.left + r.width / 2, r.top + r.height / 2);

    const t = document.startViewTransition(apply);
    t.ready.then(() => {
      root().animate(
        { clipPath: frames },
        { duration: 900, easing: "linear", fill: "forwards", pseudoElement: "::view-transition-new(root)" },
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

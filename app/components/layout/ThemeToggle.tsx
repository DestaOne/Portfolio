"use client";

import { useSyncExternalStore } from "react";

const root = () => document.documentElement;

function subscribe(cb: () => void) {
  const mo = new MutationObserver(cb);
  mo.observe(root(), { attributes: true, attributeFilter: ["class"] });
  return () => mo.disconnect();
}

const PILLARS = 5;
const STAGGER = 80; // ms between the centre pillar and each step outwards
const SLIDE = 300; // ms for one pillar to travel

/**
 * Five pillars rise from the bottom (centre first, then its neighbours), the theme
 * switches while the screen is covered, then they carry on up and out the top.
 * Only `transform` is animated, so it stays cheap.
 */
function pillars(toDark: boolean, apply: () => void) {
  const wrap = document.createElement("div");
  wrap.className = `pillars ${toDark ? "pillars-dark" : "pillars-light"}`;
  wrap.setAttribute("aria-hidden", "true");
  const bars = Array.from({ length: PILLARS }, () => document.createElement("i"));
  wrap.append(...bars);
  document.body.append(wrap);

  const move = (from: string, to: string) =>
    Promise.all(
      bars.map(
        (bar, i) =>
          bar.animate([{ transform: `translateY(${from})` }, { transform: `translateY(${to})` }], {
            duration: SLIDE,
            delay: Math.abs(i - (PILLARS - 1) / 2) * STAGGER,
            easing: "cubic-bezier(0.65, 0, 0.35, 1)",
            fill: "both",
          }).finished,
      ),
    );

  move("101%", "0%")
    .then(() => {
      apply();
      return move("0%", "-101%");
    })
    .finally(() => wrap.remove());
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

    if (document.querySelector(".pillars")) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) apply();
    else pillars(next, apply);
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

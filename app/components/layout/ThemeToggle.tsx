"use client";

import { useSyncExternalStore } from "react";

const root = () => document.documentElement;

function subscribe(cb: () => void) {
  const mo = new MutationObserver(cb);
  mo.observe(root(), { attributes: true, attributeFilter: ["class"] });
  return () => mo.disconnect();
}

/**
 * A single diagonal slash across the middle of the screen; the theme switches behind it.
 * Only transform and opacity are animated on one element, so it stays cheap.
 */
function slash(toDark: boolean, apply: () => void) {
  const el = document.createElement("div");
  el.className = `slash ${toDark ? "slash-dark" : "slash-light"}`;
  el.setAttribute("aria-hidden", "true");
  document.body.append(el);

  const at = (x: number, y: number) => `translate(-50%, -50%) rotate(-28deg) scale(${x}, ${y})`;
  // 1. the cut: a thin line shoots across
  const cut = el.animate([{ transform: at(0, 1) }, { transform: at(1, 1) }], {
    duration: 160,
    easing: "cubic-bezier(0.7, 0, 0.3, 1)",
    fill: "forwards",
  });
  cut.onfinish = () => {
    apply();
    // 2. the cut opens a little and fades away
    el.animate(
      [
        { transform: at(1, 1), opacity: 1 },
        { transform: at(1, 9), opacity: 0 },
      ],
      { duration: 260, easing: "ease-out", fill: "forwards" },
    ).onfinish = () => el.remove();
  };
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

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) apply();
    else slash(next, apply);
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

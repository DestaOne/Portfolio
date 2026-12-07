"use client";

import { useCallback, useEffect, useRef } from "react";

/** "Work" heading: bounces once when it enters the viewport, and again on every click. */
export default function WorkTitle() {
  const ref = useRef<HTMLHeadingElement>(null);

  // (re)start the CSS animation from the beginning
  const bounce = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    el.classList.remove("wt-bounce");
    void el.offsetWidth; // force reflow so the animation restarts
    el.classList.add("wt-bounce");
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          bounce();
          io.disconnect();
        }
      },
      { threshold: 0.7 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [bounce]);

  return (
    <h2
      ref={ref}
      role="button"
      tabIndex={0}
      onClick={bounce}
      onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && bounce()}
      className="wt-word cursor-pointer select-none text-[clamp(2.4rem,8vw,6rem)] font-black uppercase leading-none tracking-tighter"
    >
      <span className="sr-only">Work</span>
      {"Work".split("").map((ch, i) => (
        <span key={i} className="wt-letter" style={{ animationDelay: `${i * 70}ms` }} aria-hidden>
          {ch}
        </span>
      ))}
    </h2>
  );
}

"use client";

import { useCallback, useEffect, useRef } from "react";

const WORD = "About";

// where each letter flies to while the word is "broken apart" (rem) and how much it spins (deg)
const SCATTER: [number, number, number][] = [
  [-5.5, -2.6, -30],
  [-2.2, 3.2, 20],
  [0.8, -3.8, -16],
  [4, 3, 26],
  [7, -2.2, -22],
];

/**
 * "About" heading: the letters pop apart, float for a moment, then spring back
 * together. Plays on view and on every click.
 */
export default function AboutTitle() {
  const ref = useRef<HTMLHeadingElement>(null);

  const play = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    el.classList.remove("at-run");
    void el.offsetWidth; // restart the animations
    el.classList.add("at-run");
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          play();
          io.disconnect();
        }
      },
      { threshold: 0.7 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [play]);

  return (
    <h2
      ref={ref}
      role="button"
      tabIndex={0}
      onClick={play}
      onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && play()}
      className="at-word cursor-pointer select-none text-[clamp(2.4rem,8vw,6rem)] font-black uppercase leading-none tracking-tighter"
    >
      <span className="sr-only">{WORD}</span>
      {WORD.split("").map((ch, i) => {
        const [x, y, r] = SCATTER[i % SCATTER.length];
        return (
          <span
            key={i}
            className="at-letter"
            aria-hidden
            style={
              {
                "--tx": `${x}rem`,
                "--ty": `${y}rem`,
                "--rot": `${r}deg`,
                "--d": `${i * 45}ms`,
              } as React.CSSProperties
            }
          >
            {ch}
          </span>
        );
      })}
    </h2>
  );
}

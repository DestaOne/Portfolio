"use client";

import { useCallback, useEffect, useRef } from "react";

/** "Journey" heading: glides right, then left, with springy cartoon stretch. Plays on view and on every click. */
export default function JourneyTitle() {
  const ref = useRef<HTMLDivElement>(null);

  const play = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    el.classList.remove("jt-run");
    void el.offsetWidth; // restart the animations
    el.classList.add("jt-run");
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
    <div ref={ref} className="jt-wrap">
      <h2
        role="button"
        tabIndex={0}
        onClick={play}
        onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && play()}
        className="jt-word cursor-pointer select-none text-[clamp(2.4rem,8vw,6rem)] font-black uppercase leading-none tracking-tighter"
      >
        Journey
      </h2>
    </div>
  );
}

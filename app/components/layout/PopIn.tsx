"use client";

import { useEffect, useRef, useState } from "react";

/** Wraps a card so it does a light "pop up" the first time it scrolls into view. */
export default function PopIn({ className = "", children }: { className?: string; children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.3 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className={`${shown ? "pop-in" : "pop-wait"} ${className}`}>
      {children}
    </div>
  );
}

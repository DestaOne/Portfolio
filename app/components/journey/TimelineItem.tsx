"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";

type Phase = "wait" | "run" | "done";

/**
 * One timeline entry. The square node starts beside the bottom of the card (card
 * hidden); once in view it climbs to the top, revealing the card as it goes.
 */
export default function TimelineItem({
  color,
  period,
  delay = 0,
  children,
}: {
  color: string;
  period: string;
  delay?: number;
  children: React.ReactNode;
}) {
  const itemRef = useRef<HTMLLIElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const nodeRef = useRef<HTMLSpanElement>(null);
  const [phase, setPhase] = useState<Phase>("wait");

  // how tall the content is, and how far down the node has to start
  useLayoutEffect(() => {
    const item = itemRef.current;
    const content = contentRef.current;
    const node = nodeRef.current;
    if (!item || !content || !node) return;
    const measure = () => {
      item.style.setProperty("--h", `${content.offsetHeight}px`);
      item.style.setProperty("--travel", `${content.offsetHeight - node.offsetTop - node.offsetHeight}px`);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(content);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    const el = itemRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setPhase("run");
          io.disconnect();
        }
      },
      { threshold: 0.6 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <li
      ref={itemRef}
      className={`tl-item tl-${phase} relative pb-8 last:pb-0 sm:pb-12`}
      style={{ "--delay": `${delay}s` } as React.CSSProperties}
    >
      <span
        ref={nodeRef}
        className="tl-node absolute -left-[3.05rem] top-1 h-6 w-6 border-4 border-black sm:-left-[3.30rem]"
        style={{ backgroundColor: color }}
        aria-hidden
      />
      <div
        ref={contentRef}
        className="tl-content"
        // drop the clip-path afterwards, otherwise it would stop the glass from blurring the page
        onAnimationEnd={(e) => e.target === e.currentTarget && setPhase("done")}
      >
        <span className="brut-sm mb-3 inline-block bg-white px-2.5 py-1 font-mono text-xs font-bold uppercase">
          {period}
        </span>
        {children}
      </div>
    </li>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";

export type SkillGroup = { title: string; color: string; tilt: string; items: string[] };

// stacking order: first group (Frontend) in front, second in the middle, last (Tools) at the back
const ROLE = ["sk-front", "sk-mid", "sk-back"] as const;

/**
 * The three skill cards start stacked in the centre (Frontend in front, Tools at the
 * back). When they scroll into view, Frontend slides left and Tools slides right.
 */
export default function SkillCards({ groups }: { groups: SkillGroup[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const [out, setOut] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setOut(true);
          io.disconnect();
        }
      },
      { threshold: 0.5 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className={`mt-10 grid gap-5 sm:mt-20 sm:gap-8 md:grid-cols-3 ${out ? "sk-out" : "sk-pile"}`}>
      {groups.map((g, i) => (
        <div
          key={g.title}
          className={`skill-card ${ROLE[i] ?? ""} glass brut p-5 sm:p-6 ${g.tilt} transition-transform hover:rotate-0`}
          style={{ backgroundColor: `${g.color}66`, zIndex: groups.length - i }}
        >
          <h4 className="border-b-4 border-black pb-2 text-2xl font-black uppercase tracking-tight">{g.title}</h4>
          <div className="mt-5 flex flex-wrap gap-2">
            {g.items.map((t) => (
              <span key={t} className="brut-sm bg-white px-2.5 py-1 font-mono text-xs font-bold uppercase">
                {t}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

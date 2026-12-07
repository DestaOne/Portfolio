"use client";

import { useEffect, useRef, useState } from "react";

export type Project = {
  name: string;
  summary: string;
  stack: string[];
  role: string;
  year: string;
  color: string;
  imgPos: string;
  infoPos: string;
  image: string;
};

/** One project: the image card, with the info card sliding out from behind it once in view. */
function ProjectCard({ p, i }: { p: Project; i: number }) {
  const ref = useRef<HTMLElement>(null);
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
      { threshold: 0.45 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <article ref={ref} className="flex flex-col">
      <div
        className={`brut relative z-10 aspect-[16/10] w-full overflow-hidden sm:aspect-[21/8] bg-white sm:w-[50vw] sm:max-w-full ${p.imgPos}`}
        >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={p.image} alt={`${p.name} screenshot`} className="h-full w-full object-cover" loading="lazy" decoding="async" />
      </div>

      <div className={`info-slot -mt-4 sm:-mt-6 max-w-3xl ${p.infoPos}`}>
        <div
          className={`info-card glass brut p-5 sm:p-8 ${out ? "info-out" : ""}`}
          style={{ backgroundColor: `${p.color}66` }}
        >
          <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:gap-4">
            <span className="font-mono text-3xl font-black leading-none sm:text-6xl">
              {String(i + 1).padStart(2, "0")}
            </span>
            <div>
              <h3 className="text-2xl font-black uppercase leading-tight tracking-tight sm:text-4xl">{p.name}</h3>
              <p className="mt-3 font-mono text-sm leading-relaxed sm:text-base">{p.summary}</p>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap gap-2 sm:mt-6">
            {p.stack.map((t) => (
              <span key={t} className="brut-sm bg-white px-2.5 py-1 font-mono text-xs font-bold uppercase">
                {t}
              </span>
            ))}
          </div>
          <p className="mt-5 font-mono text-xs font-bold uppercase">
            {p.role} — {p.year}
          </p>
        </div>
      </div>
    </article>
  );
}

export default function WorkCards({ projects }: { projects: Project[] }) {
  return (
    <div className="flex flex-col gap-14 sm:gap-28">
      {projects.map((p, i) => (
        <ProjectCard key={p.name} p={p} i={i} />
      ))}
    </div>
  );
}

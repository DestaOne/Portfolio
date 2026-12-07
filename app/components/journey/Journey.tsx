import { TRACKS } from "../../content/journey";
import SectionHeader from "../layout/SectionHeader";
import JourneyTitle from "./JourneyTitle";
import TimelineItem from "./TimelineItem";

export default function Journey() {
  return (
    <section id="experience" className="relative z-10 mx-auto max-w-6xl px-5 pb-12 pt-10 sm:px-8 sm:pb-40">
      <SectionHeader title={<JourneyTitle />} badge="(02 tracks)" />

      <div className="grid gap-12 sm:gap-16 lg:grid-cols-2 lg:gap-10">
        {TRACKS.map((t) => (
          <div key={t.title}>
            <h3
              className="track-label brut-sm mb-6 inline-block px-3 py-1.5 text-xl sm:mb-10 sm:px-4 sm:py-2 font-black uppercase tracking-tight sm:text-3xl"
              style={{ backgroundColor: t.color, color: t.color === "#3d5afe" ? "#fff" : "#000" }}
            >
              {t.title}
            </h3>

            {/* the track: a thick line with square nodes */}
            <ol className="relative ml-3 border-l-4 border-black pl-8 sm:pl-10">
              {t.items.map((it, i) => (
                <TimelineItem key={it.role} color={t.color} period={it.period} delay={i * 0.15}>
                  <div className="glass brut p-5">
                    <h4 className="text-xl font-black uppercase leading-tight tracking-tight sm:text-2xl">{it.role}</h4>
                    <p className="mt-1 font-mono text-xs font-bold uppercase opacity-70">{it.org}</p>
                    <p className="mt-3 font-mono text-sm leading-relaxed">{it.desc}</p>
                  </div>
                </TimelineItem>
              ))}
            </ol>
          </div>
        ))}
      </div>
    </section>
  );
}

import { ABOUT, SKILLS } from "../../content/about";
import SectionHeader from "../layout/SectionHeader";
import AboutTitle from "./AboutTitle";
import SkillCards from "./SkillCards";

export default function About() {
  return (
    <section id="about" className="relative z-10 mx-auto max-w-6xl px-5 pb-12 pt-10 sm:px-8 sm:pb-32">
      <SectionHeader title={<AboutTitle />} />

      <div className="grid items-center gap-8 sm:gap-12 lg:grid-cols-[minmax(0,26rem)_1fr]">
        <div className="brut mx-auto w-full max-w-xs overflow-hidden bg-white sm:max-w-sm sm:-rotate-2 lg:max-w-none" style={{ aspectRatio: "4 / 5" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={ABOUT.photo} alt={`Portrait of ${ABOUT.name}`} className="h-full w-full object-cover" style={{ objectPosition: ABOUT.photoPosition }} loading="lazy" decoding="async" />
        </div>

        <div className="glass brut p-5 sm:p-10">
          <p className="font-mono text-xs font-bold uppercase opacity-70">Web Developer, based in Gianyar, Bali, Indonesia</p>
          <h3 className="mt-1 text-[clamp(2rem,5.5vw,4.5rem)] font-black uppercase leading-[0.95] tracking-tighter">
            {ABOUT.name}
          </h3>
          <div className="mt-6 space-y-4 font-mono text-sm leading-relaxed sm:text-base">
            {ABOUT.bio.map((t) => (
              <p key={t}>{t}</p>
            ))}
          </div>
        </div>
      </div>

      <SkillCards groups={SKILLS} />
    </section>
  );
}

import { CONTACT_HEADING, FOOTER, SOCIALS } from "../../content/contact";
import PopIn from "../layout/PopIn";

export default function Contact() {
  return (
    <section id="contact" className="relative z-10 mx-auto max-w-6xl px-5 pb-10 pt-6 sm:px-8 sm:pb-16 sm:pt-10">
      <PopIn className="glass brut px-4 py-8 text-center sm:p-14">
        <h2 className="text-[clamp(2rem,6.5vw,5.5rem)] font-black uppercase leading-[0.95] tracking-tighter">
          {CONTACT_HEADING.lines.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
          <span className="mark mark-1 mt-3 bg-[#ffe500]">{CONTACT_HEADING.mark}</span>
        </h2>

        <ul className="mt-8 flex flex-wrap justify-center gap-3 sm:mt-12 sm:gap-7">
          {SOCIALS.map((s) => (
            <li key={s.name}>
              <a
                href={s.href}
                target={s.href.startsWith("mailto:") ? undefined : "_blank"}
                rel="noopener noreferrer"
                aria-label={s.name}
                title={s.name}
                className="social brut-sm grid h-14 w-14 place-items-center bg-white sm:h-20 sm:w-20"
              >
                <svg viewBox="0 0 24 24" className="h-7 w-7 sm:h-9 sm:w-9" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                  {s.icon}
                </svg>
              </a>
            </li>
          ))}
        </ul>
      </PopIn>

      <p className="mt-10 text-center font-mono text-xs font-bold uppercase opacity-70">
        {FOOTER}
      </p>
    </section>
  );
}

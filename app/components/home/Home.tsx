import { BUTTONS, DESCRIPTION, HEADLINE, NAME_CARD } from "../../content/home";
import Hand from "./Hand";
import ScrollButton from "./ScrollButton";

export default function Home() {
  return (
    <main className="relative z-10 mx-auto grid min-h-screen max-w-7xl items-center content-center gap-10 px-5 pb-12 pt-20 sm:px-8 sm:py-10 lg:grid-cols-[1fr_auto]">
      <section className="hero-card glass brut p-5 sm:p-12">
        <h1 className="text-[clamp(2.6rem,7.5vw,7rem)] font-black uppercase leading-[0.88] tracking-tighter">
          {HEADLINE.map((line, i) => (
            <span
              key={i}
              className="hero-line"
              style={{ animationDelay: `${Number((0.45 + i * 0.15).toFixed(2))}s` }}
            >
              {line.text}
              {line.text && line.mark && " "}
              {line.mark && (
                <span className={`mark ${line.tone === 2 ? "mark-2 bg-[#3d5afe] text-white" : "mark-1 bg-[#ffe500]"}`}>
                  {line.mark}
                </span>
              )}
            </span>
          ))}
        </h1>
        <p
          className="hero-desc mt-6 sm:mt-8 max-w-xl font-mono text-sm font-medium leading-relaxed sm:text-base"
          style={{ animationDelay: "1.25s" }}
        >
          {DESCRIPTION}
        </p>
      </section>

      {/* outside the card: name + buttons */}
      <div className="flex w-full max-w-xs flex-col gap-4 justify-self-center sm:max-w-none sm:gap-6 lg:w-72">
        <div className="stick-card glass brut relative z-10 rotate-1 bg-[#ffe500]/50 px-6 py-4 text-center sm:py-5 lg:ml-4">
          <p className="font-mono text-xs font-bold uppercase opacity-70">{NAME_CARD.greeting}</p>
          <p className="text-4xl font-black uppercase leading-none tracking-tighter sm:text-6xl">
            {NAME_CARD.name}
            <span className="text-[#3d5afe]">®</span>
          </p>
        </div>
        <ScrollButton
          href="#work"
          className="btn stick -rotate-3 bg-black text-center text-white lg:-ml-14 lg:mt-2"
          style={{ ["--from" as string]: "-7.5rem", animationDelay: "0.6s" }}
        >
          <Hand left="62%" delay="0.6s" />
          {BUTTONS.work}
        </ScrollButton>
        <ScrollButton
          href="#contact"
          className="btn glass-btn stick rotate-2 text-center lg:ml-10 lg:mt-4"
          style={{ ["--from" as string]: "-13rem", animationDelay: "1s" }}
        >
          <Hand left="28%" delay="1s" />
          {BUTTONS.contact}
        </ScrollButton>
      </div>
    </main>
  );
}

"use client";

// "back" easing: pulls back a little first, rushes, overshoots, then settles
function easeInOutBack(t: number) {
  const c = 1.2;
  return t < 0.5
    ? ((2 * t) ** 2 * ((c + 1) * 2 * t - c)) / 2
    : ((2 * t - 2) ** 2 * ((c + 1) * (2 * t - 2) + c) + 2) / 2;
}

/** Link to a section that squashes when pressed and travels there with a cartoony scroll. */
export default function ScrollButton({ href, onClick, ...props }: React.ComponentProps<"a"> & { href: `#${string}` }) {
  const go = (e: React.MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    const target = document.getElementById(href.slice(1));
    const plain = e.button === 0 && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey;
    // otherwise let the browser handle the link normally
    if (!target || !plain || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    e.preventDefault();
    history.pushState(null, "", href);

    // squash and stretch the button (`scale` leaves its tilt and hover transform alone)
    e.currentTarget.animate(
      { scale: ["1", "1.18 0.76", "0.88 1.18", "1.06 0.95", "1"] },
      { duration: 450, easing: "ease-out" },
    );

    const from = window.scrollY;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const to = Math.min(max, from + target.getBoundingClientRect().top);
    const duration = Math.min(1300, 700 + Math.abs(to - from) * 0.12);

    let frame = 0;
    let timer: ReturnType<typeof setTimeout> | undefined;
    // the visitor scrolling by hand takes over
    const stop = () => {
      clearTimeout(timer);
      cancelAnimationFrame(frame);
      window.removeEventListener("wheel", stop);
      window.removeEventListener("touchstart", stop);
    };
    window.addEventListener("wheel", stop, { passive: true });
    window.addEventListener("touchstart", stop, { passive: true });

    let start = 0;
    const step = (now: number) => {
      start ||= now;
      const t = Math.min(1, (now - start) / duration);
      window.scrollTo({ top: from + (to - from) * easeInOutBack(t), behavior: "instant" });
      if (t < 1) {
        frame = requestAnimationFrame(step);
        return;
      }
      stop();
      // landing: the section bounces once
      target.animate(
        { translate: ["0 0", "0 22px", "0 -10px", "0 4px", "0 0"] },
        { duration: 500, easing: "ease-out" },
      );
    };
    // let the squash be seen before leaving
    timer = setTimeout(() => (frame = requestAnimationFrame(step)), 180);
  };

  return <a href={href} onClick={go} {...props} />;
}

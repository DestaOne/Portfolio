// Small cartoon hand (with an arm stub) that carries a button out from behind the name card.
export default function Hand({ left, delay }: { left: string; delay: string }) {
  return (
    <span className="hand" style={{ left, animationDelay: delay }} aria-hidden>
      <svg viewBox="0 0 44 66" width="100%" height="100%">
        <rect x="15" y="0" width="14" height="30" fill="#000" />
        <ellipse cx="6" cy="40" rx="5" ry="7" fill="#ffe500" stroke="#000" strokeWidth="3" />
        <rect x="7" y="26" width="32" height="30" rx="11" fill="#ffe500" stroke="#000" strokeWidth="3" />
        <path d="M18 43 V54 M28 43 V54" stroke="#000" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
    </span>
  );
}

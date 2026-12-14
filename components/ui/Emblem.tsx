/** Circular Jenfel emblem: a coffee bean inside a ring of type. */
export function Emblem({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden>
      <defs>
        <path id="ring" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" />
      </defs>
      <circle cx="50" cy="50" r="48" fill="none" stroke="#D99B26" strokeWidth="1.5" />
      <text fontSize="10.5" letterSpacing="3.2" fill="#B8AFA6" fontFamily="var(--font-sans)" fontWeight="600">
        <textPath href="#ring">JENFEL • TRADING • ETHIOPIA •</textPath>
      </text>
      <ellipse cx="50" cy="50" rx="13" ry="18" fill="#D99B26" transform="rotate(28 50 50)" />
      <path d="M44 36 C 54 44, 46 56, 56 64" stroke="#0E0C0A" strokeWidth="2.6" fill="none" strokeLinecap="round" />
    </svg>
  );
}

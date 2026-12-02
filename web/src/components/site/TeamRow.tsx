// The four of us, each on a small round stone with our initials cut into it.
// The cut glows in the timer's colour when you point at it.

const TEAM = [
  { name: "Shohanur Rahman Sabbir", initials: "SS" },
  { name: "Sreeja Ghosh", initials: "SG" },
  { name: "Kaniz Fatema", initials: "KF" },
  { name: "Mugdha Farheen Kibria", initials: "MK" },
];

export default function TeamRow() {
  return (
    <ul className="team-row" aria-label="the team">
      <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
        <defs>
          <radialGradient id="tm-stone" cx=".36" cy=".3" r=".8">
            <stop offset="0" stopColor="#b5bcc8" />
            <stop offset=".6" stopColor="#7d8696" />
            <stop offset="1" stopColor="#4b5262" />
          </radialGradient>
          <filter id="tm-rock" x="0" y="0" width="1" height="1" colorInterpolationFilters="sRGB">
            <feTurbulence type="fractalNoise" baseFrequency=".09" numOctaves="4" seed="31" result="height" />
            <feDiffuseLighting in="height" surfaceScale="1.6" diffuseConstant="1" lightingColor="#fff" result="lit">
              <feDistantLight azimuth="235" elevation="52" />
            </feDiffuseLighting>
            <feComposite in="SourceGraphic" in2="lit" operator="arithmetic" k1="1.15" k2="0" k3="0" k4="0" result="relief" />
            <feComposite in="relief" in2="SourceAlpha" operator="in" />
          </filter>
          <filter id="tm-cut" x="-10%" y="-20%" width="120%" height="140%" colorInterpolationFilters="sRGB">
            <feComponentTransfer in="SourceAlpha" result="outside">
              <feFuncA type="table" tableValues="1 0" />
            </feComponentTransfer>
            <feOffset in="outside" dx=".6" dy="1.4" result="o" />
            <feGaussianBlur in="o" stdDeviation=".8" result="ob" />
            <feFlood floodColor="#0c1019" floodOpacity=".85" />
            <feComposite in2="ob" operator="in" result="shadow" />
            <feComposite in="shadow" in2="SourceAlpha" operator="in" result="inner" />
            <feMerge>
              <feMergeNode in="SourceGraphic" />
              <feMergeNode in="inner" />
            </feMerge>
          </filter>
        </defs>
      </svg>
      {TEAM.map((m) => (
        <li key={m.name} className="mate" title={m.name}>
          <svg viewBox="0 0 64 64" className="mate-stone" aria-hidden="true">
            <ellipse cx="34" cy="60" rx="22" ry="3" fill="#10131c" opacity=".25" />
            <circle cx="32" cy="31" r="28" fill="url(#tm-stone)" filter="url(#tm-rock)" />
            <circle cx="32" cy="31" r="28" fill="none" stroke="#1c2230" strokeOpacity=".45" strokeWidth=".8" />
            <circle cx="32" cy="31" r="23" fill="none" stroke="#f2f5fa" strokeOpacity=".4" strokeWidth="1" transform="translate(.4 .8)" />
            <circle cx="32" cy="31" r="23" fill="none" stroke="#232a38" strokeOpacity=".6" strokeWidth="1" />
            <text x="32" y="38.5" textAnchor="middle" className="mate-cut" filter="url(#tm-cut)">
              {m.initials}
            </text>
            <text x="32" y="38.5" textAnchor="middle" className="mate-glow">
              {m.initials}
            </text>
          </svg>
          <span className="sr-only">{m.name}</span>
        </li>
      ))}
    </ul>
  );
}

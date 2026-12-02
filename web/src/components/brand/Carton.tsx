/** Export carton with shipping marks — shared by the hero and the footer. */
export function Carton({ className = "w-[150px]" }: { className?: string }) {
  return (
    <svg viewBox="0 0 140 122" className={className} aria-hidden>
      <ellipse cx="72" cy="114" rx="52" ry="6" fill="rgba(0,0,0,0.12)" />
      {/* faces */}
      <polygon points="20,30 80,10 125,28 65,50" fill="#D9B07E" />
      <polygon points="20,30 65,50 65,112 20,92" fill="#B9884F" />
      <polygon points="65,50 125,28 125,90 65,112" fill="#C99A60" />
      {/* flap seam + tape */}
      <polygon points="40,39 99,18 106,21 47,42" fill="#EBD5B0" opacity="0.95" />
      <line x1="42.5" y1="40.5" x2="102.5" y2="19.5" stroke="#B9884F" strokeWidth="0.6" opacity="0.6" />
      <polygon points="62,49 68,47 68,62 62,64" fill="#EBD5B0" opacity="0.9" />
      {/* edges */}
      <polyline points="20,30 65,50 125,28" fill="none" stroke="#8E6434" strokeWidth="0.8" opacity="0.6" />
      <line x1="65" y1="50" x2="65" y2="112" stroke="#8E6434" strokeWidth="0.8" opacity="0.6" />
      {/* shipping marks (right face) */}
      <g transform="translate(72 66) skewY(-20.14)" fill="#3B2A17" fontFamily="var(--font-geist-mono), monospace">
        <text x="0" y="0" fontSize="8.5" fontWeight="700" letterSpacing="1">PONEGLYPH</text>
        <text x="0" y="11" fontSize="5.6">PO 4471 · KNIT POLO</text>
        <text x="0" y="19" fontSize="5.6">CTN 12 / 240</text>
        <text x="0" y="27" fontSize="5.6">G.W. 14.2 KG</text>
        <text x="0" y="36" fontSize="5.2" fontWeight="700">MADE IN BANGLADESH</text>
      </g>
      {/* this-side-up arrows (left face) */}
      <g transform="translate(31 60) skewY(24)" stroke="#3B2A17" strokeWidth="1.3" fill="none" strokeLinecap="round">
        <path d="M3 14 V3 M0 6 L3 2.5 L6 6" />
        <path d="M13 14 V3 M10 6 L13 2.5 L16 6" />
      </g>
    </svg>
  );
}

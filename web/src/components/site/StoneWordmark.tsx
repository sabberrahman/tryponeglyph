"use client";

import { useRef, useState } from "react";

const WORD = "poneglyph";

// our own ten glyphs, the same set that is carved into Moody's stone (10 × 14 units, centred)
const GLYPHS = [
  "M-3 -7V7M-3 -2H4M-3 3H1",
  "M-3.5 -3.5a3.5 3.5 0 1 0 7 0a3.5 3.5 0 1 0-7 0M0 0V7M-3 4H3",
  "M-5 7L0 -7L5 7M-2 2H2",
  "M-5 -7H5M0 -7V7M-3 7H3",
  "M-4 -7L4 0L-4 7M1 0H5",
  "M0 -7L5 0L0 7L-5 0ZM0 -3V3",
  "M-4 -7V7H4M0 -7V2",
  "M-5 -3H5M-2 -7V7M2 -3V7",
  "M-4 -7Q6 0 -4 7M1 -4V4",
  "M0 -7V-2M-5 -2H5L0 7Z",
];
const ROW = Array.from({ length: 31 }, (_, i) => ({
  d: GLYPHS[(i * 7 + 3) % GLYPHS.length],
  x: 159 + i * 29,
  i: 30 - i, // counted from the right, so the light runs right to left
}));

// the slab, drawn like the stone Moody stands on: front, top and side faces, chipped edges
const FRONT =
  "M40 48L300 47L560 48L880 46L1150 48L1153 140L1149 220L1153 298L1100 300L1000 297L860 300L640 299L420 300L200 299L60 300L34 294L37 250L31 180L36 110L28 70Z";
const TOP = "M40 48L52 40L84 34L600 35L900 33L1176 34L1150 48L880 46L560 48L300 47Z";
const SIDE = "M1150 48L1176 34L1179 120L1175 200L1180 282L1153 298L1149 220L1153 140Z";
const BOTTOM = "M33 266C400 278 800 278 1152 260L1153 298L1100 300L1000 297L860 300L640 299L420 300L200 299L60 300L34 294Z";
const FRAME = "M62 68H1126V280H62Z";
const CRACKS = "M1040 48l-8 16 7 12-5 16 6 12-7 14 5 10M70 300l12-14-3-12 9-9";

const NAME_X = 594;
const NAME_Y = 194;
const NAME = { fontSize: 168, textLength: 880 };

function Name({ className, dx = 0, dy = 0, lit = false }: { className: string; dx?: number; dy?: number; lit?: boolean }) {
  return (
    <text
      className={className}
      x={NAME_X + dx}
      y={NAME_Y + dy}
      textAnchor="middle"
      textLength={NAME.textLength}
      lengthAdjust="spacingAndGlyphs"
      fontSize={NAME.fontSize}
    >
      {lit
        ? WORD.split("").map((ch, i) => (
            <tspan key={i} style={{ "--i": WORD.length - 1 - i } as React.CSSProperties}>
              {ch}
            </tspan>
          ))
        : WORD}
    </text>
  );
}

// The name, carved into a stone slab like the one Moody stands on. Tap it and the name
// and the glyphs light up from right to left, the way Moody's stone answers a replay.
export default function StoneWordmark() {
  const [run, setRun] = useState(0);
  const busy = useRef(false);

  return (
    <div className="slab-wrap">
      <button
        type="button"
        className="slab"
        aria-label="poneglyph"
        onClick={() => {
          if (busy.current) return;
          busy.current = true;
          setRun((n) => n + 1);
          window.setTimeout(() => (busy.current = false), 1900);
        }}
      >
        <svg key={run} viewBox="0 0 1200 330" className={run ? "replaying" : undefined} aria-hidden="true">
          <defs>
            <linearGradient id="sw-front" x1="0" y1="0" x2=".08" y2="1">
              <stop offset="0" stopColor="#dcd8f0" />
              <stop offset=".5" stopColor="#a7a1cf" />
              <stop offset="1" stopColor="#6b64a0" />
            </linearGradient>
            <linearGradient id="sw-top" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="#f7f5ff" />
              <stop offset=".7" stopColor="#e2def5" />
              <stop offset="1" stopColor="#c6c1e4" />
            </linearGradient>
            <linearGradient id="sw-side" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#8c86bb" />
              <stop offset="1" stopColor="#4a437c" />
            </linearGradient>
            <linearGradient id="sw-groove" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#3c3666" />
              <stop offset=".55" stopColor="#5d5790" />
              <stop offset="1" stopColor="#7a74ab" />
            </linearGradient>
            {/* the same tone as Moody's stone: rotate the hue, then take most of the colour out */}
            <filter id="sw-tone" x="0" y="0" width="1" height="1" colorInterpolationFilters="sRGB">
              <feColorMatrix type="hueRotate" values="-48" />
              <feColorMatrix type="saturate" values=".5" />
            </filter>
            {/* stone grain: fine speckle and soft mottling, kept inside the shape */}
            <filter id="sw-grain" filterUnits="userSpaceOnUse" x="0" y="20" width="1200" height="300">
              <feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="7" result="fine" />
              <feColorMatrix in="fine" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  .6 0 0 0 -.26" result="dk" />
              <feColorMatrix in="fine" type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  -.5 0 0 0 .27" result="lt" />
              <feTurbulence type="fractalNoise" baseFrequency=".012 .03" numOctaves="3" seed="3" result="big" />
              <feColorMatrix in="big" type="matrix" values="0 0 0 0 .12  0 0 0 0 .1  0 0 0 0 .22  .9 0 0 0 -.34" result="mot" />
              <feComposite in="dk" in2="SourceGraphic" operator="in" result="dk2" />
              <feComposite in="lt" in2="SourceGraphic" operator="in" result="lt2" />
              <feComposite in="mot" in2="SourceGraphic" operator="in" result="mot2" />
              <feMerge>
                <feMergeNode in="SourceGraphic" />
                <feMergeNode in="mot2" />
                <feMergeNode in="dk2" />
                <feMergeNode in="lt2" />
              </feMerge>
            </filter>
            <filter id="sw-soft" x="-20%" y="-60%" width="140%" height="220%">
              <feGaussianBlur stdDeviation="7" />
            </filter>
            <filter id="sw-glow" x="-10%" y="-30%" width="120%" height="160%">
              <feGaussianBlur stdDeviation="3" />
            </filter>
          </defs>

          <ellipse cx="604" cy="314" rx="570" ry="13" fill="#0b0d16" opacity=".42" filter="url(#sw-soft)" />

          <g filter="url(#sw-tone)">
            <g filter="url(#sw-grain)">
              <path className="sw-ol" d={SIDE} fill="url(#sw-side)" />
              <path className="sw-ol" d={TOP} fill="url(#sw-top)" />
              <path className="sw-ol" d={FRONT} fill="url(#sw-front)" />
            </g>
            <path d={BOTTOM} fill="#3c3570" opacity=".42" />
            <path d="M42 49L300 48L560 49L880 47L1148 49" fill="none" stroke="#fff" strokeOpacity=".75" strokeWidth="2.4" strokeLinecap="round" />
            <path d="M1176 36L1179 120" fill="none" stroke="#fff" strokeOpacity=".3" strokeWidth="2" strokeLinecap="round" />

            {/* the engraved frame and divider */}
            <g fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.2">
              <path d={FRAME} stroke="#f6f4ff" strokeOpacity=".55" transform="translate(1 1.6)" />
              <path d={FRAME} stroke="#2a2346" strokeOpacity=".75" />
            </g>

            {/* the name, cut deep: a lit lower lip, a shadowed upper edge, then the groove */}
            <Name className="sw-lip" dx={1.6} dy={2.6} />
            <Name className="sw-edge" dx={-1.2} dy={-1.8} />
            <Name className="sw-groove" />

            {/* the glyph row, cut in */}
            <g fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.4">
              <g stroke="#f6f4ff" strokeOpacity=".5" transform="translate(.9 1.4)">
                {ROW.map((g) => (
                  <path key={g.x} d={g.d} transform={`translate(${g.x} 262) scale(1.05)`} />
                ))}
              </g>
              <g stroke="#221c3c" strokeOpacity=".8">
                {ROW.map((g) => (
                  <path key={g.x} d={g.d} transform={`translate(${g.x} 262) scale(1.05)`} />
                ))}
              </g>
            </g>

            {/* weathering */}
            <path d={CRACKS} fill="none" stroke="#1a1026" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            <g fill="#2a2346" opacity=".55">
              <circle cx="318" cy="88" r="2" />
              <circle cx="912" cy="262" r="1.8" />
              <circle cx="1090" cy="200" r="2.2" />
              <circle cx="96" cy="250" r="1.6" />
              <circle cx="560" cy="276" r="1.5" />
            </g>
            <g className="sw-ol" strokeWidth="1.6">
              <path fill="#8c86bb" d="M10 312C10 302 20 298 30 300C40 302 42 311 35 314C26 318 10 317 10 312Z" />
              <path fill="#6b64a0" d="M-4 318C-4 313 2 311 7 312C12 313 12 318 8 319C3 320 -4 320 -4 318Z" />
              <path fill="#a7a1cf" d="M1174 310C1174 300 1186 296 1196 300C1203 304 1203 312 1194 314C1184 316 1174 316 1174 310Z" />
            </g>
          </g>

          {/* what glows, in the timer's colour */}
          <g className="sw-glow">
            <path className="sw-crack" d={CRACKS} fill="none" stroke="#8ff5e6" strokeWidth="3.2" strokeLinecap="round" filter="url(#sw-glow)" />
            <g fill="none" strokeLinecap="round" strokeLinejoin="round">
              <g stroke="#8ff5e6" strokeWidth="2.6" filter="url(#sw-glow)">
                {ROW.map((g) => (
                  <path key={g.x} className="sw-gl" style={{ "--i": g.i } as React.CSSProperties} d={g.d} transform={`translate(${g.x} 262) scale(1.05)`} />
                ))}
              </g>
              <g stroke="#eafffb" strokeWidth="1.1">
                {ROW.map((g) => (
                  <path key={g.x} className="sw-gl" style={{ "--i": g.i } as React.CSSProperties} d={g.d} transform={`translate(${g.x} 262) scale(1.05)`} />
                ))}
              </g>
            </g>
            <Name className="sw-name-glow" lit />
          </g>
        </svg>
      </button>
      <p className="hint">tap the stone</p>
    </div>
  );
}

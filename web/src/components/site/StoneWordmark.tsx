"use client";

import { useEffect, useRef } from "react";
import { mountMoody } from "@/components/moody/engine";
import { GLYPHS, VIEW, across } from "./glyphs";
import { Back, Front, Live, SceneDefs } from "./Ruins";
import { makeLife } from "./life";
import { playReplay } from "./sound";

// the same timings as Moody's replay
const REPLAY = { ms: 4200, rewindEnd: 0.38, playEnd: 0.74 };

const SEAL = "M0 -8.5a8.5 8.5 0 1 0 .01 0M.5 -4L-3.5 0L.5 4M5 -4L1 0L5 4";

// "poneglyph" in our own lettering: straight strokes, cut corners and small ticks, like the glyphs.
// Each letter sits on a baseline at 0, with an x-height of 56, ascenders to 86 and descenders to 30.
const LETTER: Record<string, { d: string; w: number }> = {
  p: { d: "M0 -56V30M0 -56H24L38 -44V-20L24 -8H0M-6 30H6", w: 38 },
  o: { d: "M19 -56L38 -44V-12L19 0L0 -12V-44Z", w: 38 },
  n: { d: "M0 0V-56M0 -44L12 -56H26L36 -46V0M-5 0H5M31 0H41", w: 36 },
  e: { d: "M38 -12L26 0H12L0 -12V-44L12 -56H26L38 -44V-28H0", w: 38 },
  g: { d: "M38 -56V18L26 30H6M38 -44L26 -56H12L0 -44V-20L12 -8H26L38 -20", w: 38 },
  l: { d: "M8 -86V-8L16 0M1 -86H8", w: 16 },
  y: { d: "M0 -56L19 -14M38 -56L12 30H2", w: 38 },
  h: { d: "M0 -86V0M-5 -86H5M-5 0H5M0 -44L12 -56H26L36 -46V0M31 0H41", w: 36 },
};
const WORD = "poneglyph";
const GAP = 22;
const SCALE = 1.29;
const BASELINE = 206;
const NAME_SPAN = [280, 1110]; // the name sits centred in this stretch of the stone

const WIDTH = [...WORD].reduce((sum, ch) => sum + LETTER[ch].w, 0) + GAP * (WORD.length - 1);
const START = (NAME_SPAN[0] + NAME_SPAN[1]) / 2 - (WIDTH * SCALE) / 2;
const NAME = [...WORD].map((ch, i) => {
  const before = [...WORD.slice(0, i)].reduce((sum, c) => sum + LETTER[c].w + GAP, 0);
  const x = START + before * SCALE;
  const centre = x + (LETTER[ch].w * SCALE) / 2;
  return { d: LETTER[ch].d, at: `translate(${x.toFixed(1)} ${BASELINE}) scale(${SCALE})`, pos: across(centre) };
});

// a row of small glyphs under the name
const ROW_Y = 260;
const ROW = Array.from({ length: 28 }, (_, i) => {
  const x = 300 + i * 29;
  return { d: GLYPHS[(i * 7 + 3) % GLYPHS.length], at: `translate(${x} ${ROW_Y}) scale(1.02)`, pos: across(x) };
});

// the slab: a front face with worn edges, a sliver of top, and the right side in shade
const FRONT =
  "M46 57L120 52L360 54L640 51L900 53L1110 51L1128 58L1140 54L1146 66L1150 120L1147 210L1151 296L1080 300L860 298L600 301L340 299L120 300L62 297L52 297L42 250L45 160L40 96Z";
const TOP = "M46 57L68 40L380 38L700 37L1000 38L1168 36L1146 66L1140 54L1128 58L1110 51L900 53L640 51L360 54L120 52Z";
const SIDE = "M1146 66L1168 36L1172 120L1170 220L1173 282L1151 296L1147 210L1150 120Z";
const BEVEL_TOP = "M46 57L120 52L360 54L640 51L900 53L1110 51L1128 58L1124 64L1108 59L900 61L640 59L360 62L120 60L54 64Z";
const BEVEL_LEFT = "M46 57L54 64L49 96L53 160L50 250L60 291L52 297L42 250L45 160L40 96Z";
const BEVEL_RIGHT = "M1146 66L1150 120L1147 210L1151 296L1142 290L1139 210L1142 120L1139 70Z";
const BEVEL_BOTTOM = "M52 297L62 297L120 300L340 299L600 301L860 298L1080 300L1151 296L1142 290L1080 292L860 290L600 293L340 291L120 292L60 291Z";
const CHIPS =
  "M1110 51L1128 58L1140 54L1146 66L1139 70L1124 64ZM42 250L52 297L62 297L56 286L50 262ZM46 57L70 54L84 53L78 63L60 68L50 69ZM1080 300L1151 296L1149 281L1122 287L1098 285Z";
const PANEL = "M84 84H1106V276H84Z";
const DIVIDER = "M262 96V264";
const SEAL_AT = { x: 172, y: 180 };

// hairline cracks with small branches
const CRACKS = [
  "M1052 51L1047 63L1053 73L1049 87L1055 98L1050 113L1056 124L1052 136",
  "M1053 73L1062 79L1068 78",
  "M1050 113L1041 120",
  "M72 300L79 290L76 281L84 272L82 262L88 255",
  "M76 281L67 278",
  "M620 51L616 60L622 68L618 77L623 84",
  "M1147 198L1139 205L1142 214L1135 222L1138 230",
  "M430 300L436 291L433 283L441 277L439 268",
  "M436 291L446 294",
  "M300 54L296 63L301 70",
].join("");

// pits and pocks, scattered the same way every time
const PITS = Array.from({ length: 70 }, (_, i) => {
  const a = Math.sin(i * 12.9898) * 43758.5453;
  const b = Math.sin(i * 78.233) * 12345.6789;
  const fx = a - Math.floor(a);
  const fy = b - Math.floor(b);
  return { x: 56 + fx * 1084, y: 62 + fy * 230, r: 0.8 + ((i * 7) % 5) * 0.45 };
});

// where moss has grown: along the top edge, at the foot, in the corners and up the side
const MOSS = [
  "M44 52C70 34 120 36 170 44C210 50 240 42 262 52C250 70 214 66 180 70C140 76 96 72 66 82C52 78 44 66 44 52Z",
  "M512 50C540 38 590 36 632 46C620 60 588 62 560 64C538 64 520 60 512 50Z",
  "M858 50C892 36 950 34 1004 44C994 58 960 60 930 62C900 64 872 60 858 50Z",
  "M40 262C60 270 110 282 170 286C230 290 290 290 330 296C300 306 220 308 150 306C96 304 56 300 40 296Z",
  "M690 300C720 290 780 288 840 294C820 306 760 308 712 306Z",
  "M1032 296C1062 284 1110 280 1150 278C1156 290 1150 300 1120 306C1090 308 1052 306 1032 296Z",
  "M1150 196C1160 214 1170 240 1172 280L1152 294C1150 260 1148 226 1150 196Z",
  "M40 120C48 150 50 190 46 230C40 220 36 170 40 120Z",
];
// crusts of lichen: pale rings and spots
const LICHEN: [number, number, number][] = [
  [330, 72, 11], [352, 86, 6], [762, 66, 9], [778, 74, 5], [1012, 270, 13], [990, 262, 7], [146, 268, 10],
  [604, 284, 6], [1098, 92, 9], [1116, 104, 5], [220, 76, 6], [940, 70, 7], [1130, 250, 8], [470, 276, 7],
];
const STREAKS = "M298 60V176M512 58V128M764 58V152M986 60V200M1092 60V140";

type Stroke = { d: string; at: string; pos: string };

// a line cut into the stone: its lit lower lip, then the groove
function Cut({ strokes, width }: { strokes: Stroke[]; width: number }) {
  return (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round" filter="url(#sw-rough)">
      <g stroke="#f2f5fa" strokeOpacity=".55" strokeWidth={width}>
        {strokes.map((s) => (
          <path key={s.at} d={s.d} transform={`translate(.9 1.5) ${s.at}`} />
        ))}
      </g>
      <g stroke="#161b25" strokeOpacity=".9" strokeWidth={width}>
        {strokes.map((s) => (
          <path key={s.at} d={s.d} transform={s.at} />
        ))}
      </g>
    </g>
  );
}

// the glowing inlay in a cut; the engine dims and lights each one by its position
function Inlay({ strokes, glow, core }: { strokes: Stroke[]; glow: number; core: number }) {
  return (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round" filter="url(#sw-rough)">
      <g stroke="#8ff5e6" strokeWidth={glow} filter="url(#sw-glow)">
        {strokes.map((s) => (
          <path key={s.at} className="gl" data-x={s.pos} d={s.d} transform={s.at} />
        ))}
      </g>
      <g stroke="#eafffb" strokeWidth={core}>
        {strokes.map((s) => (
          <path key={s.at} className="gl" data-x={s.pos} d={s.d} transform={s.at} />
        ))}
      </g>
    </g>
  );
}

// The name, cut into a stone slab in our own lettering, glowing like Moody's stone, in the ruins
// it has stood in for a long time. Tapping it runs the same replay as tapping Moody: static, the seal
// turning back, and the light running right to left across the whole scene, then forward again.
export default function StoneWordmark() {
  const ref = useRef<HTMLButtonElement>(null);
  const flash = useRef<HTMLSpanElement>(null);
  const ring = useRef<HTMLSpanElement>(null);
  const lastTap = useRef(-1e9);
  useEffect(() => (ref.current ? mountMoody(ref.current, { onFrame: makeLife(ref.current) }) : undefined), []);

  // the moment time stops: colours invert in a wave from where you tapped, then the wave rolls back
  const stopTime = (e: React.MouseEvent<HTMLButtonElement>) => {
    const now = performance.now();
    if (now - lastTap.current < REPLAY.ms + 100) return;
    lastTap.current = now;
    playReplay(REPLAY.ms, REPLAY.rewindEnd, REPLAY.playEnd);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const box = e.currentTarget.getBoundingClientRect();
    const x = e.clientX ? e.clientX - box.left : box.width / 2;
    const y = e.clientY ? e.clientY - box.top : box.height / 2;
    const reach = Math.hypot(Math.max(x, box.width - x), Math.max(y, box.height - y));
    const at = `at ${x.toFixed(0)}px ${y.toFixed(0)}px`;
    flash.current?.animate(
      [
        { clipPath: `circle(0px ${at})` },
        { clipPath: `circle(${reach.toFixed(0)}px ${at})`, offset: 0.4 },
        { clipPath: `circle(${reach.toFixed(0)}px ${at})`, offset: 0.55 },
        { clipPath: `circle(0px ${at})` },
      ],
      { duration: 1100, easing: "cubic-bezier(.6,0,.25,1)" },
    );
    if (ring.current) {
      ring.current.style.left = `${x}px`;
      ring.current.style.top = `${y}px`;
      ring.current.animate(
        [
          { width: "0px", height: "0px", opacity: 1 },
          { width: `${(reach * 2).toFixed(0)}px`, height: `${(reach * 2).toFixed(0)}px`, opacity: 0 },
        ],
        { duration: 520, easing: "cubic-bezier(.2,.6,.3,1)" },
      );
    }
  };

  return (
    <div className="slab-wrap">
      <button ref={ref} type="button" className="slab" aria-label="poneglyph, replay" onClick={stopTime}>
        <svg className="sc" viewBox={VIEW} preserveAspectRatio="xMidYMax meet" aria-hidden="true">
          <SceneDefs />
          <Back />
        </svg>

        <svg className="sc sc-stone" viewBox={VIEW} preserveAspectRatio="xMidYMax meet" aria-hidden="true">
          <defs>
            <linearGradient id="sw-front" x1="0" y1="0" x2=".06" y2="1">
              <stop offset="0" stopColor="#a4abb8" />
              <stop offset=".55" stopColor="#7a8394" />
              <stop offset="1" stopColor="#535c6d" />
            </linearGradient>
            <linearGradient id="sw-top" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="#c6cbd4" />
              <stop offset=".7" stopColor="#a9b0bc" />
              <stop offset="1" stopColor="#8c94a2" />
            </linearGradient>
            <linearGradient id="sw-side" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#6a7284" />
              <stop offset="1" stopColor="#363d4b" />
            </linearGradient>
            <clipPath id="sw-front-clip">
              <path d={FRONT} />
            </clipPath>

            {/* the stone's surface: a bump map lit from the top left, then fine mineral speckle */}
            <filter id="sw-rock" filterUnits="userSpaceOnUse" x="20" y="20" width="1170" height="300" colorInterpolationFilters="sRGB">
              <feTurbulence type="fractalNoise" baseFrequency=".032 .048" numOctaves="5" seed="11" result="height" />
              <feDiffuseLighting in="height" surfaceScale="2.6" diffuseConstant="1" lightingColor="#ffffff" result="lit">
                <feDistantLight azimuth="235" elevation="50" />
              </feDiffuseLighting>
              <feComposite in="SourceGraphic" in2="lit" operator="arithmetic" k1="1.2" k2="0" k3="0" k4="0" result="relief" />
              <feTurbulence type="fractalNoise" baseFrequency="1.15" numOctaves="2" seed="7" result="fine" />
              <feColorMatrix in="fine" type="matrix" values="0 0 0 0 .1  0 0 0 0 .11  0 0 0 0 .15  .75 0 0 0 -.36" result="dark" />
              <feColorMatrix in="fine" type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  -.65 0 0 0 .3" result="light" />
              <feComposite in="dark" in2="SourceAlpha" operator="in" result="dark2" />
              <feComposite in="light" in2="SourceAlpha" operator="in" result="light2" />
              <feMerge>
                <feMergeNode in="relief" />
                <feMergeNode in="dark2" />
                <feMergeNode in="light2" />
              </feMerge>
            </filter>

            {/* the sunken panel: only its edges show */}
            <filter id="sw-sunk" x="-2%" y="-6%" width="104%" height="112%" colorInterpolationFilters="sRGB">
              <feComponentTransfer in="SourceAlpha" result="outside">
                <feFuncA type="table" tableValues="1 0" />
              </feComponentTransfer>
              <feOffset in="outside" dx="2" dy="3.4" result="o1" />
              <feGaussianBlur in="o1" stdDeviation="2.6" result="o1b" />
              <feFlood floodColor="#0c1019" floodOpacity=".55" />
              <feComposite in2="o1b" operator="in" result="shadow" />
              <feComposite in="shadow" in2="SourceAlpha" operator="in" result="innerShadow" />
              <feOffset in="outside" dx="-1.4" dy="-2.2" result="o2" />
              <feGaussianBlur in="o2" stdDeviation="1.1" result="o2b" />
              <feFlood floodColor="#f3f6fa" floodOpacity=".6" />
              <feComposite in2="o2b" operator="in" result="lightWall" />
              <feComposite in="lightWall" in2="SourceAlpha" operator="in" result="innerLight" />
              <feMerge>
                <feMergeNode in="innerShadow" />
                <feMergeNode in="innerLight" />
              </feMerge>
            </filter>

            {/* cut by hand: every line wanders a little */}
            <filter id="sw-rough" x="-5%" y="-10%" width="110%" height="120%">
              <feTurbulence type="fractalNoise" baseFrequency=".09" numOctaves="2" seed="33" result="wobble" />
              <feDisplacementMap in="SourceGraphic" in2="wobble" scale="2.6" xChannelSelector="R" yChannelSelector="G" />
            </filter>

            {/* the tape's static, on a replay (the same as Moody's) */}
            <filter id="vhs-slab" filterUnits="userSpaceOnUse" x="-60" y="-40" width="1320" height="420">
              <feTurbulence className="vt" type="fractalNoise" baseFrequency=".0008 .06" numOctaves="1" seed="1" result="t" />
              <feColorMatrix in="t" type="matrix" values="1 0 0 0 0  0 0 0 0 .5  0 0 0 0 .5  0 0 0 0 1" result="tx" />
              <feDisplacementMap className="vd" in="SourceGraphic" in2="tx" scale="0" xChannelSelector="R" yChannelSelector="G" />
            </filter>

            {/* moss: soft organic edges, tufts, and light tips */}
            <filter id="sw-moss" x="-10%" y="-40%" width="120%" height="180%" colorInterpolationFilters="sRGB">
              <feTurbulence type="fractalNoise" baseFrequency=".045" numOctaves="3" seed="8" result="n1" />
              <feDisplacementMap in="SourceGraphic" in2="n1" scale="26" xChannelSelector="R" yChannelSelector="G" result="blob" />
              <feTurbulence type="fractalNoise" baseFrequency=".6" numOctaves="3" seed="12" result="fuzz" />
              <feColorMatrix in="fuzz" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  2.4 0 0 0 -.6" result="tufts" />
              <feComposite in="blob" in2="tufts" operator="in" result="tufty" />
              <feColorMatrix in="fuzz" type="matrix" values="0 0 0 0 .74  0 0 0 0 .84  0 0 0 0 .38  1.6 0 0 0 -.98" result="tips" />
              <feComposite in="tips" in2="tufty" operator="in" result="tips2" />
              <feMerge>
                <feMergeNode in="tufty" />
                <feMergeNode in="tips2" />
              </feMerge>
            </filter>
            <filter id="sw-moss-shade" x="-10%" y="-40%" width="120%" height="180%">
              <feTurbulence type="fractalNoise" baseFrequency=".045" numOctaves="3" seed="8" result="n1" />
              <feDisplacementMap in="SourceGraphic" in2="n1" scale="26" xChannelSelector="R" yChannelSelector="G" result="blob" />
              <feGaussianBlur in="blob" stdDeviation="3" />
            </filter>
            {/* lichen: a crusty, uneven ring */}
            <filter id="sw-lichen" x="-40%" y="-40%" width="180%" height="180%">
              <feTurbulence type="fractalNoise" baseFrequency=".3" numOctaves="2" seed="15" result="n" />
              <feDisplacementMap in="SourceGraphic" in2="n" scale="5" xChannelSelector="R" yChannelSelector="G" result="rough" />
              <feTurbulence type="fractalNoise" baseFrequency="1.4" numOctaves="1" seed="3" result="speck" />
              <feColorMatrix in="speck" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  2 0 0 0 -.5" result="crust" />
              <feComposite in="rough" in2="crust" operator="in" />
            </filter>
            <radialGradient id="sw-age" cx=".5" cy=".45" r=".62">
              <stop offset=".55" stopColor="#11151d" stopOpacity="0" />
              <stop offset="1" stopColor="#11151d" stopOpacity=".42" />
            </radialGradient>
            <linearGradient id="sw-moss-g" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#5d7a2c" />
              <stop offset="1" stopColor="#3a521f" />
            </linearGradient>

            <filter id="sw-soft" x="-10%" y="-80%" width="120%" height="260%">
              <feGaussianBlur stdDeviation="8" />
            </filter>
            <filter id="sw-streak" x="-50%" y="-10%" width="200%" height="120%">
              <feGaussianBlur stdDeviation="5 14" />
            </filter>
            <filter id="sw-glow" x="-20%" y="-40%" width="140%" height="180%">
              <feGaussianBlur stdDeviation="3" />
            </filter>
          </defs>

          {/* grounded: a wide soft shadow and a tight one where it meets the floor */}
          <ellipse cx="600" cy="314" rx="590" ry="14" fill="#10131c" opacity=".38" filter="url(#sw-soft)" />
          <ellipse cx="596" cy="302" rx="560" ry="4" fill="#10131c" opacity=".35" filter="url(#sw-glow)" />

          <g className="char">
            {/* the block */}
            <g filter="url(#sw-rock)">
              <path d={SIDE} fill="url(#sw-side)" />
              <path d={TOP} fill="url(#sw-top)" />
              <path d={FRONT} fill="url(#sw-front)" />
            </g>
            <g clipPath="url(#sw-front-clip)">
              <path d={STREAKS} fill="none" stroke="#1d232f" strokeWidth="14" strokeOpacity=".2" filter="url(#sw-streak)" />
              <path d="M40 228C300 244 520 236 760 246C900 252 1040 240 1152 230V302H40Z" fill="#1a202b" opacity=".3" filter="url(#sw-streak)" />
              <path d="M40 262C400 272 800 272 1152 258V302H40Z" fill="#3c4a28" opacity=".22" filter="url(#sw-streak)" />
              <rect x="36" y="48" width="1118" height="256" fill="url(#sw-age)" />
              <g fill="#1a1f2a" opacity=".5">
                {PITS.map((pt, i) => (
                  <circle key={i} cx={pt.x.toFixed(1)} cy={pt.y.toFixed(1)} r={pt.r.toFixed(2)} />
                ))}
              </g>
            </g>
            <path d={BEVEL_TOP} fill="#eef1f6" opacity=".42" />
            <path d={BEVEL_LEFT} fill="#eef1f6" opacity=".22" />
            <path d={BEVEL_RIGHT} fill="#1b2130" opacity=".22" />
            <path d={BEVEL_BOTTOM} fill="#1b2130" opacity=".3" />
            <path d={CHIPS} fill="#c9ced8" opacity=".85" />
            <path d={CHIPS} fill="none" stroke="#2a3140" strokeOpacity=".5" strokeWidth="1" strokeLinejoin="round" />
            <path d={`${FRONT}${TOP}${SIDE}`} fill="none" stroke="#252c3a" strokeOpacity=".45" strokeWidth="1.1" strokeLinejoin="round" />

            {/* the sunken panel and its divider */}
            <path d={PANEL} fill="#1b2130" fillOpacity=".05" />
            <path d={PANEL} fill="#000" filter="url(#sw-sunk)" />
            <path d={DIVIDER} stroke="#f2f5fa" strokeOpacity=".55" strokeWidth="2" transform="translate(1 1.4)" />
            <path d={DIVIDER} stroke="#283042" strokeOpacity=".7" strokeWidth="2" />

            {/* the replay seal, cut in */}
            <g fill="none" strokeLinecap="round" strokeLinejoin="round" filter="url(#sw-rough)">
              <circle cx={SEAL_AT.x} cy={SEAL_AT.y} r="60" stroke="#f2f5fa" strokeOpacity=".55" strokeWidth="4" transform="translate(1 1.6)" />
              <circle cx={SEAL_AT.x} cy={SEAL_AT.y} r="60" stroke="#283042" strokeOpacity=".8" strokeWidth="4" />
              <path d={SEAL} transform={`translate(${SEAL_AT.x + 1} ${SEAL_AT.y + 1.6}) scale(5)`} stroke="#f2f5fa" strokeOpacity=".55" strokeWidth="1.2" />
              <path d={SEAL} transform={`translate(${SEAL_AT.x} ${SEAL_AT.y}) scale(5)`} stroke="#283042" strokeOpacity=".82" strokeWidth="1.2" />
            </g>

            {/* the name in our own letters, and the glyph row, cut in */}
            <Cut strokes={NAME} width={6} />
            <Cut strokes={ROW} width={2.3} />

            {/* hairline cracks */}
            <path d={CRACKS} fill="none" stroke="#f2f5fa" strokeOpacity=".4" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" transform="translate(.8 1)" />
            <path d={CRACKS} fill="none" stroke="#161b26" strokeOpacity=".85" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />

            {/* lichen, then moss, growing over the old stone */}
            <g filter="url(#sw-lichen)">
              {LICHEN.map(([x, y, r]) => (
                <g key={`${x}-${y}`}>
                  <circle cx={x} cy={y} r={r * 1.15} fill="#cfcf9e" opacity=".8" />
                  <circle cx={x} cy={y} r={r * 0.7} fill="none" stroke="#8f9566" strokeWidth="1.8" opacity=".85" />
                  <circle cx={x + r * 0.3} cy={y - r * 0.2} r={r * 0.28} fill="#e2e0b8" opacity=".9" />
                </g>
              ))}
            </g>
            <g filter="url(#sw-moss-shade)" fill="#0e1309" opacity=".45" transform="translate(1 3)">
              {MOSS.map((d) => (
                <path key={d} d={d} />
              ))}
            </g>
            <g filter="url(#sw-moss)" fill="url(#sw-moss-g)">
              {MOSS.map((d) => (
                <path key={d} d={d} />
              ))}
            </g>
            <path d={CRACKS} fill="none" stroke="#4d6a25" strokeOpacity=".55" strokeWidth="3" strokeLinecap="round" filter="url(#sw-rough)" />

            {/* what glows, in the timer's colour: always on, and brighter when it replays */}
            <path className="crackGlow" d={CRACKS} fill="none" stroke="#8ff5e6" strokeWidth="2.6" strokeLinecap="round" filter="url(#sw-glow)" opacity=".45" />
            <g className="sealSpin" data-cx={SEAL_AT.x} data-cy={SEAL_AT.y} fill="none" strokeLinecap="round" strokeLinejoin="round">
              <circle cx={SEAL_AT.x} cy={SEAL_AT.y} r="60" stroke="#8ff5e6" strokeWidth="6" opacity=".25" filter="url(#sw-glow)" />
              <path d={SEAL} transform={`translate(${SEAL_AT.x} ${SEAL_AT.y}) scale(5)`} stroke="#8ff5e6" strokeWidth="1.5" filter="url(#sw-glow)" opacity=".85" />
              <path d={SEAL} transform={`translate(${SEAL_AT.x} ${SEAL_AT.y}) scale(5)`} stroke="#eafffb" strokeWidth=".55" />
            </g>
            <g id="sw-inlays">
              <Inlay strokes={NAME} glow={3.4} core={1.3} />
              <Inlay strokes={ROW} glow={2.4} core={0.9} />
            </g>
          </g>
        </svg>

        <svg className="sc" viewBox={VIEW} preserveAspectRatio="xMidYMax meet" aria-hidden="true">
          <Front />
        </svg>
        <svg className="sc sc-live" viewBox={VIEW} preserveAspectRatio="xMidYMax meet" aria-hidden="true">
          <Live />
        </svg>
        <span ref={flash} className="timestop" aria-hidden="true" />
        <span ref={ring} className="timestop-ring" aria-hidden="true" />
      </button>
      <p className="scene-fine">
        <span>tap the stone · </span>© 2026 Speedwagon Foundation · MIT licence
      </p>
    </div>
  );
}

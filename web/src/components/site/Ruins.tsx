import { GLYPHS, across } from "./glyphs";
import { type Pt, fern, grass, leaf, leafCloud, ribbon, rng, trunk, vine } from "./scene";

// The ruins around the footer stone, in three layers:
// Back (mist, far trees, ruins), Front (the tree whose roots hold the stone, the ground) and
// Live (the pool, the grass, the motes: everything that answers a replay).

const PAPER = "#f6f7fa";
const INK = "#1a1f2a";

// the ground rolls a little: behind the stone, and in front of it
const groundBack = (x: number) => 292 + 3 * Math.sin(x / 83) + 2 * Math.sin(x / 31 + 1);
const groundFront = (x: number) => 301 + 3 * Math.sin(x / 71 + 2) + 2 * Math.sin(x / 27);
function land(g: (x: number) => number): string {
  let d = "M-100 450";
  for (let x = -100; x <= 1300; x += 20) d += `L${x} ${g(x).toFixed(1)}`;
  return `${d}L1300 450Z`;
}
// the pool in front of the stone, and a test for "is this spot in the water?"
const POOL = "M360 372C372 352 470 344 600 343C760 342 960 346 1018 362C1040 372 1010 396 900 402C760 408 520 408 420 400C376 394 352 386 360 372Z";
const inPool = (x: number, y: number) => ((x - 692) / 372) ** 2 + ((y - 374) / 40) ** 2 < 1;

/* ---------- back: mist, a forest of far trunks, and older ruins ---------- */

const far = (() => {
  const r = rng(11);
  let a = "";
  let b = "";
  let c = "";
  for (let i = 0; i < 15; i++) a += trunk(r, -100 + r() * 1400, 9 + r() * 12, -210, 300);
  for (let i = 0; i < 9; i++) b += trunk(r, -100 + r() * 1400, 20 + r() * 16, -210, 300);
  for (const x of [-52, 214, 596, 1016]) c += trunk(r, x + r() * 30, 40 + r() * 22, -210, 300);
  return { a, b, c };
})();

const COLONNADE =
  "M250 22H430L436 30L452 26L458 40H250ZM258 40H286V296H258ZM326 40H354V296H326ZM394 40H422V296H394ZM462 70L470 62L482 68L490 60V296H462Z" +
  "M770 296V118Q850 28 904 74L896 86Q852 58 800 124V296ZM930 296V150L940 138L952 146L960 132V296Z";

// the elder stone: a far bigger poneglyph, leaning behind the left end
const ELDER = {
  front: "M-88 -24L-70 -30L150 -28L172 -18L170 300L-88 300Z",
  top: "M-88 -24L-60 -52L196 -48L172 -18L150 -28L-70 -30Z",
  side: "M172 -18L196 -48L198 300L170 300Z",
  moss: ["M-92 -34C-50 -62 50 -60 118 -52C90 -32 10 -24 -60 -20Z", "M150 -40C170 -52 196 -50 200 -30C190 -16 170 -18 158 -24Z"],
  glyphs: Array.from({ length: 72 }, (_, i) => {
    const col = i % 8;
    const row = Math.floor(i / 8);
    const x = -64 + col * 30;
    return { d: GLYPHS[(i * 3 + row) % GLYPHS.length], at: `translate(${x} ${4 + row * 31}) scale(1.25)`, pos: across(x) };
  }),
};

const COLUMNS = {
  shafts: "M856 296V-104L866 -118L880 -110L892 -128L908 -112V296ZM718 296V-34L730 -48L746 -40L766 -52V296Z",
  flutes: "M867 -104V296M879 -106V296M891 -116V296M900 -110V296M729 -38V296M741 -36V296M753 -42V296",
  joints: "M856 -30H908M856 60H908M856 150H908M718 40H766M718 130H766",
};
const ivy = (() => {
  const r = rng(29);
  return leafCloud(r, 884, -10, 26, 110, 90, 9);
})();

const backGrass = (() => {
  const r = rng(5);
  return [grass(r, -100, 1300, groundBack, 170, 8, 24), grass(r, -100, 1300, groundBack, 120, 6, 18)];
})();

export function SceneDefs() {
  return (
    <defs>
      <linearGradient id="rn-haze" gradientUnits="userSpaceOnUse" x1="0" y1="-200" x2="0" y2="300">
        <stop offset="0" stopColor={PAPER} stopOpacity="0" />
        <stop offset=".45" stopColor="#e9eef1" />
        <stop offset="1" stopColor="#d3dedd" />
      </linearGradient>
      <radialGradient id="rn-aura" cx=".5" cy=".5" r=".5">
        <stop offset="0" stopColor="#9ff3e4" stopOpacity=".5" />
        <stop offset="1" stopColor="#9ff3e4" stopOpacity="0" />
      </radialGradient>
      <linearGradient id="rn-ray" gradientUnits="userSpaceOnUse" x1="0" y1="-200" x2="0" y2="300">
        <stop offset="0" stopColor="#fff" stopOpacity=".75" />
        <stop offset="1" stopColor="#fff" stopOpacity="0" />
      </linearGradient>
      <linearGradient id="rn-stone" x1="0" y1="0" x2=".2" y2="1">
        <stop offset="0" stopColor="#b3bbc7" />
        <stop offset="1" stopColor="#7c8696" />
      </linearGradient>
      <linearGradient id="rn-stone-top" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#d2d8e0" />
        <stop offset="1" stopColor="#aab2be" />
      </linearGradient>
      <linearGradient id="rn-earth-back" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#5d6b4e" />
        <stop offset="1" stopColor="#2c3427" />
      </linearGradient>
      <linearGradient id="rn-earth" gradientUnits="userSpaceOnUse" x1="0" y1="298" x2="0" y2="450">
        <stop offset="0" stopColor="#465237" />
        <stop offset=".35" stopColor="#2f3a29" />
        <stop offset="1" stopColor="#151b15" />
      </linearGradient>
      <linearGradient id="rn-bark" gradientUnits="userSpaceOnUse" x1="1080" y1="0" x2="1300" y2="0">
        <stop offset="0" stopColor="#a0978a" />
        <stop offset=".45" stopColor="#7d7467" />
        <stop offset="1" stopColor="#4d463c" />
      </linearGradient>
      <linearGradient id="rn-water" gradientUnits="userSpaceOnUse" x1="0" y1="343" x2="0" y2="406">
        <stop offset="0" stopColor="#6f8188" />
        <stop offset=".4" stopColor="#3d4c53" />
        <stop offset="1" stopColor="#1c262b" />
      </linearGradient>
      <radialGradient id="rn-mote">
        <stop offset="0" stopColor="#fff" />
        <stop offset=".22" stopColor="#c4fff5" stopOpacity=".95" />
        <stop offset="1" stopColor="#8ff5e6" stopOpacity="0" />
      </radialGradient>
      <linearGradient id="rn-top" gradientUnits="userSpaceOnUse" x1="0" y1="-200" x2="0" y2="-112">
        <stop offset="0" stopColor={PAPER} />
        <stop offset="1" stopColor={PAPER} stopOpacity="0" />
      </linearGradient>
      <clipPath id="rn-pool">
        <path d={POOL} />
      </clipPath>

      {/* weathered stone for the far ruins: a bump map lit from the top left, and speckle */}
      <filter id="rn-rock" x="-2%" y="-2%" width="104%" height="104%" colorInterpolationFilters="sRGB">
        <feTurbulence type="fractalNoise" baseFrequency=".03 .045" numOctaves="5" seed="23" result="height" />
        <feDiffuseLighting in="height" surfaceScale="2.4" diffuseConstant="1" lightingColor="#fff" result="lit">
          <feDistantLight azimuth="235" elevation="52" />
        </feDiffuseLighting>
        <feComposite in="SourceGraphic" in2="lit" operator="arithmetic" k1="1.18" k2="0" k3="0" k4="0" result="relief" />
        <feTurbulence type="fractalNoise" baseFrequency="1.1" numOctaves="2" seed="9" result="fine" />
        <feColorMatrix in="fine" type="matrix" values="0 0 0 0 .1  0 0 0 0 .11  0 0 0 0 .15  .7 0 0 0 -.34" result="dark" />
        <feComposite in="dark" in2="SourceAlpha" operator="in" result="dark2" />
        <feMerge>
          <feMergeNode in="relief" />
          <feMergeNode in="dark2" />
        </feMerge>
      </filter>

      {/* bark: the shape's own blurred outline is the height, so every root is lit like a round limb; fine streaks on top */}
      <filter id="rn-barkfx" x="-3%" y="-3%" width="106%" height="106%" colorInterpolationFilters="sRGB">
        <feGaussianBlur in="SourceAlpha" stdDeviation="6" result="round" />
        <feTurbulence type="fractalNoise" baseFrequency=".11 .009" numOctaves="3" seed="5" result="streak" />
        <feColorMatrix in="streak" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  .5 0 0 0 0" result="streakA" />
        <feComposite in="round" in2="streakA" operator="arithmetic" k1="0" k2="1" k3=".5" k4="0" result="height" />
        <feDiffuseLighting in="height" surfaceScale="8" diffuseConstant="1" lightingColor="#fff" result="lit">
          <feDistantLight azimuth="225" elevation="46" />
        </feDiffuseLighting>
        <feComposite in="SourceGraphic" in2="lit" operator="arithmetic" k1="1.3" k2="0" k3="0" k4="0" result="shaded" />
        <feComposite in="shaded" in2="SourceAlpha" operator="in" />
      </filter>

      {/* earth: grit */}
      <filter id="rn-grit" x="0" y="0" width="1" height="1" colorInterpolationFilters="sRGB">
        <feTurbulence type="fractalNoise" baseFrequency=".75" numOctaves="2" seed="2" result="n" />
        <feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  .9 0 0 0 -.4" result="dark" />
        <feColorMatrix in="n" type="matrix" values="0 0 0 0 .62  0 0 0 0 .7  0 0 0 0 .42  -.8 0 0 0 .33" result="light" />
        <feComposite in="dark" in2="SourceAlpha" operator="in" result="dark2" />
        <feComposite in="light" in2="SourceAlpha" operator="in" result="light2" />
        <feMerge>
          <feMergeNode in="SourceGraphic" />
          <feMergeNode in="dark2" />
          <feMergeNode in="light2" />
        </feMerge>
      </filter>

      {/* the pool's surface: the reflection breaks into ripples */}
      <filter id="rn-ripple" filterUnits="userSpaceOnUse" x="340" y="336" width="710" height="78">
        <feTurbulence type="fractalNoise" baseFrequency=".012 .22" numOctaves="2" seed="6" result="w" />
        <feDisplacementMap in="SourceGraphic" in2="w" scale="9" xChannelSelector="R" yChannelSelector="G" result="d" />
        <feGaussianBlur in="d" stdDeviation="1.1 .5" />
      </filter>

      <filter id="rn-blur2" x="-10%" y="-10%" width="120%" height="120%">
        <feGaussianBlur stdDeviation="2" />
      </filter>
      <filter id="rn-blur4" x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur stdDeviation="4" />
      </filter>
      <filter id="rn-blur14" x="-20%" y="-80%" width="140%" height="260%">
        <feGaussianBlur stdDeviation="14" />
      </filter>
    </defs>
  );
}

export function Back() {
  return (
    <g>
      <rect x="-100" y="-200" width="1400" height="520" fill="url(#rn-haze)" />

      {/* a forest standing in the mist: three depths of trunks, paler the further away */}
      <path d={far.a} fill="#e6e9ef" filter="url(#rn-blur2)" />
      <path d={far.b} fill="#d9dee6" filter="url(#rn-blur2)" />
      <path d={COLONNADE} fill="#c3cbd5" />
      <ellipse cx="600" cy="286" rx="760" ry="60" fill={PAPER} opacity=".7" filter="url(#rn-blur14)" />
      <path d={far.c} fill="#c0c8d2" />

      {/* light coming down through the canopy */}
      <g filter="url(#rn-blur4)" fill="url(#rn-ray)">
        <path d="M130 -200L250 -200L560 300L360 300Z" opacity=".55" />
        <path d="M420 -200L480 -200L760 300L650 300Z" opacity=".4" />
        <path d="M620 -200L760 -200L1010 300L800 300Z" opacity=".5" />
      </g>

      {/* the stone's own light, hanging in the mist behind it */}
      <ellipse cx="690" cy="150" rx="600" ry="230" fill="url(#rn-aura)" opacity=".7" />

      {/* two broken columns */}
      <g filter="url(#rn-rock)">
        <path d={COLUMNS.shafts} fill="url(#rn-stone)" />
      </g>
      <path d={COLUMNS.flutes} fill="none" stroke={INK} strokeOpacity=".16" strokeWidth="2.4" />
      <path d={COLUMNS.joints} fill="none" stroke={INK} strokeOpacity=".3" strokeWidth="1.4" />
      <path d={COLUMNS.shafts} fill="none" stroke={INK} strokeOpacity=".4" strokeWidth="1.1" strokeLinejoin="round" />
      <path d={ivy[0]} fill="#3f5a26" />
      <path d={ivy[1]} fill="#557434" />
      <path d={ivy[2]} fill="#7a9a4a" />

      {/* the elder stone */}
      <g transform="rotate(-5 40 296)">
        <g filter="url(#rn-rock)">
          <path d={ELDER.side} fill="#636c7c" />
          <path d={ELDER.top} fill="url(#rn-stone-top)" />
          <path d={ELDER.front} fill="url(#rn-stone)" />
        </g>
        <path d={`${ELDER.front}${ELDER.top}${ELDER.side}`} fill="none" stroke={INK} strokeOpacity=".45" strokeWidth="1.2" strokeLinejoin="round" />
        <g fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2">
          {ELDER.glyphs.map((g) => (
            <path key={g.at} d={g.d} transform={`translate(.8 1.3) ${g.at}`} stroke="#eef1f6" strokeOpacity=".5" />
          ))}
          {ELDER.glyphs.map((g) => (
            <path key={g.at} d={g.d} transform={g.at} stroke="#1c222e" strokeOpacity=".75" />
          ))}
        </g>
        <g opacity=".5" fill="none" stroke="#9ff7e9" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round">
          {ELDER.glyphs.map((g) => (
            <path key={g.at} className="gl" data-x={g.pos} d={g.d} transform={g.at} />
          ))}
        </g>
        <g filter="url(#sw-moss)" fill="url(#sw-moss-g)">
          {ELDER.moss.map((d) => (
            <path key={d} d={d} />
          ))}
        </g>
      </g>

      {/* mist lying low between the ruins and the stone */}
      <ellipse cx="600" cy="252" rx="780" ry="44" fill={PAPER} opacity=".6" filter="url(#rn-blur14)" />
      <ellipse cx="520" cy="46" rx="560" ry="22" fill={PAPER} opacity=".4" filter="url(#rn-blur14)" />

      {/* the ground behind the stone */}
      <path d={land(groundBack)} fill="url(#rn-earth-back)" />
      <path d={backGrass[0]} fill="#566b3c" />
      <path d={backGrass[1]} fill="#74894f" />
    </g>
  );
}

/* ---------- front: the tree that grew over the stone, and the ground ---------- */

// trunk and roots as tapering ribbons: [points, width at the start, width at the end]
const LIMBS: [Pt[], number, number][] = [
  [[[1268, -210], [1244, -120], [1230, -40], [1214, 34]], 124, 176], // the trunk
  [[[1164, 6], [1146, 70], [1134, 150], [1124, 230], [1112, 300], [1092, 338]], 50, 16], // down the front of the stone
  [[[1214, 10], [1202, 110], [1196, 200], [1206, 280], [1236, 346]], 64, 24], // down its side
  [[[1266, 6], [1284, 130], [1298, 250], [1324, 350]], 58, 30], // to the ground beyond it
  [[[1150, 26], [1092, 43], [1020, 41], [962, 47], [905, 45]], 26, 4], // creeping along the top
  [[[1088, 42], [1084, 90], [1092, 140], [1086, 178]], 9, 2],
  [[[1050, 44], [1046, 76], [1054, 106]], 6, 1.5], // following the crack
  [[[1096, 332], [1060, 342], [1034, 356]], 14, 3],
  [[[1230, 340], [1180, 362], [1120, 380], [1070, 384]], 20, 4],
  [[[1250, -110], [1130, -140], [990, -128], [850, -150], [700, -170], [600, -200]], 36, 8], // a branch over the stone
];
const limbs = LIMBS.map(([pts, a, b]) => ribbon(pts, a, b)).join("");
// long furrows in the bark, following the trunk and the big roots
const barkLines = (() => {
  const r = rng(17);
  let d = "";
  for (let i = 0; i < 16; i++) {
    const x = 1196 + r() * 96;
    const y = -196 + r() * 150;
    d += `M${x.toFixed(0)} ${y.toFixed(0)}q${(-6 - r() * 8).toFixed(0)} ${(30 + r() * 30).toFixed(0)} ${(-10 - r() * 10).toFixed(0)} ${(70 + r() * 50).toFixed(0)}`;
  }
  for (const [x, y] of [[1150, 60], [1136, 150], [1204, 90], [1200, 200], [1278, 100], [1292, 220]]) d += `M${x} ${y}q-4 30 -6 64`;
  return d;
})();
const rootShadow = LIMBS.slice(1, 7).map(([pts, a, b]) => ribbon(pts, a, b)).join("");

const canopy = (() => {
  const r = rng(41);
  const clouds = [
    leafCloud(r, 1160, -156, 190, 54, 260, 17),
    leafCloud(r, 960, -146, 170, 46, 210, 16),
    leafCloud(r, 770, -170, 140, 36, 130, 15),
    leafCloud(r, 630, -186, 80, 22, 50, 13),
    leafCloud(r, 1270, -40, 60, 96, 110, 16),
  ];
  return [0, 1, 2].map((t) => clouds.map((c) => c[t]).join(""));
})();

const vines = (() => {
  const r = rng(77);
  const hang: [number, number, number][] = [
    [1120, -136, 150], [1060, -132, 190], [985, -126, 120], [900, -136, 175], [820, -150, 110], [740, -162, 150], [660, -180, 100],
    [-64, -200, 230], [-18, -200, 170], [34, -200, 250], [96, -200, 140], [150, -200, 190],
  ];
  let stem = "";
  let dark = "";
  let light = "";
  hang.forEach(([x, y, len], i) => {
    const v = vine(r, x, y, len);
    stem += v.stem;
    if (i % 2) dark += v.leaves;
    else light += v.leaves;
  });
  return { stem, dark, light };
})();

const BOULDERS = [
  "M214 334L222 312L246 302L282 306L300 322L296 338L250 342Z",
  "M1170 372L1182 344L1214 334L1248 344L1258 366L1236 380L1196 382Z",
  "M-58 372L-46 336L-10 324L26 334L36 362L14 378L-34 380Z",
  "M1262 420L1270 398L1296 392L1312 404L1310 424Z",
];
const BOULDER_MOSS = [
  "M220 314C236 298 270 300 290 310C272 318 244 320 226 322Z",
  "M1180 346C1198 330 1234 332 1252 346C1232 352 1204 352 1186 356Z",
  "M-50 338C-30 320 6 322 28 334C8 342 -22 342 -42 346Z",
];

const ferns = (() => {
  const r = rng(63);
  const clumps = [fern(r, 24, 326, 7, 74), fern(r, 1198, 342, 6, 62), fern(r, 318, 314, 5, 36), fern(r, 1126, 352, 5, 40), fern(r, 168, 352, 6, 50)];
  return { leaves: clumps.map((c) => c.leaves).join(""), stem: clumps.map((c) => c.stem).join("") };
})();

export function Front() {
  return (
    <g>
      {/* the ground the stone has sunk into */}
      <path d={land(groundFront)} fill="url(#rn-earth)" filter="url(#rn-grit)" />

      {/* the tree: its roots hold the right end of the stone */}
      <path d={rootShadow} fill="#0b0e14" opacity=".5" transform="translate(5 8)" filter="url(#rn-blur4)" />
      <path d={limbs} fill="#221e19" stroke="#221e19" strokeWidth="2.6" strokeLinejoin="round" />
      <path d={limbs} fill="url(#rn-bark)" filter="url(#rn-barkfx)" />
      <path d={barkLines} fill="none" stroke="#2a251e" strokeOpacity=".45" strokeWidth="1.2" strokeLinecap="round" />

      <path d={canopy[0]} fill="#35501f" />
      <path d={canopy[1]} fill="#4f6f2a" />
      <path d={canopy[2]} fill="#789a45" />

      <path d={vines.stem} fill="none" stroke="#3d4a2a" strokeWidth="1.3" strokeLinecap="round" />
      <path d={vines.dark} fill="#456327" />
      <path d={vines.light} fill="#6b8c3b" />

      {/* boulders in the grass, each with its cap of moss */}
      <g filter="url(#rn-rock)">
        {BOULDERS.map((d) => (
          <path key={d} d={d} fill="url(#rn-stone)" />
        ))}
      </g>
      {BOULDERS.map((d) => (
        <path key={d} d={d} fill="none" stroke={INK} strokeOpacity=".5" strokeWidth="1.1" strokeLinejoin="round" />
      ))}
      <g filter="url(#sw-moss)" fill="url(#sw-moss-g)">
        {BOULDER_MOSS.map((d) => (
          <path key={d} d={d} />
        ))}
      </g>

      <path d={ferns.stem} fill="none" stroke="#2c3f18" strokeWidth="1.4" strokeLinecap="round" />
      <path d={ferns.leaves} fill="#4c6b2a" />
    </g>
  );
}

/* ---------- live: what answers a replay ---------- */

// grass along the front of the stone, kept short so the glyph row stays clear, taller at the ends
const frontGrass = (() => {
  const r = rng(19);
  const ends = (x: number) => groundFront(x) + 2;
  return [
    grass(r, -100, 1300, groundFront, 260, 7, 20) + grass(r, -100, 60, ends, 40, 16, 44) + grass(r, 1150, 1300, ends, 40, 16, 44),
    grass(r, -100, 1300, groundFront, 200, 6, 17) + grass(r, -100, 60, ends, 26, 12, 36) + grass(r, 1150, 1300, ends, 26, 12, 36),
    grass(r, -100, 1300, groundFront, 120, 5, 14),
  ];
})();

// tufts scattered over the ground, bigger the nearer they are
const tufts = (() => {
  const r = rng(88);
  const out = ["", ""];
  for (let i = 0; i < 90; i++) {
    const x = -100 + r() * 1400;
    const y = 320 + r() * 124;
    if (inPool(x, y)) continue;
    const near = (y - 320) / 124;
    out[i % 2] += grass(r, x - 7, x + 7, () => y, 6, 6 + near * 10, 12 + near * 22);
  }
  return out;
})();

const flowers = (() => {
  const r = rng(52);
  const out: { x: number; y: number; s: number }[] = [];
  while (out.length < 34) {
    const x = -90 + r() * 1380;
    const y = 312 + r() * 128;
    if (!inPool(x, y)) out.push({ x, y, s: 0.8 + ((y - 312) / 128) * 0.9 });
  }
  return out;
})();

// small glowing mushrooms: [x, y, size]
const MUSHROOMS: [number, number, number][] = [
  [98, 304, 1], [110, 308, 0.75], [124, 303, 1.2], [1072, 322, 1], [1084, 326, 0.7], [338, 334, 0.9], [1040, 412, 1.3], [1056, 418, 0.9], [1160, 376, 1], [236, 300, 0.7],
];

// broken pieces of carved stone lying in the grass, each still holding a glyph
const SHARDS: { d: string; glyph: number; at: string; x: number }[] = [
  { d: "M252 372L262 350L290 344L306 356L300 376L270 382Z", glyph: 4, at: "translate(279 363) rotate(-14) scale(1.1)", x: 279 },
  { d: "M1088 428L1094 408L1122 400L1140 412L1136 432L1106 438Z", glyph: 7, at: "translate(1114 419) rotate(10) scale(1.1)", x: 1114 },
];

const motes = (() => {
  const r = rng(7);
  return Array.from({ length: 38 }, () => {
    const depth = r();
    return { x: -80 + r() * 1360, y: -110 + r() * 470, size: 2.5 + depth * depth * 9, depth, o: 0.35 + r() * 0.6 };
  });
})();

const nearFerns = (() => {
  const r = rng(101);
  const a = fern(r, -74, 476, 6, 210);
  const b = fern(r, 1292, 478, 6, 200);
  return a.leaves + b.leaves;
})();
const nearStems = (() => {
  const r = rng(101);
  return fern(r, -74, 476, 6, 210).stem + fern(r, 1292, 478, 6, 200).stem;
})();

export function Live() {
  return (
    <g>
      {/* the stone's light spilling on the ground: brighter on a replay */}
      <g opacity=".55">
        <ellipse className="crackGlow" cx="695" cy="318" rx="440" ry="20" fill="#8ff5e6" filter="url(#rn-blur14)" />
      </g>

      {/* a pool in front of the stone, holding the reflection of the lit name */}
      <path d={POOL} fill="url(#rn-water)" />
      <g clipPath="url(#rn-pool)">
        <rect x="340" y="340" width="700" height="26" fill="#2c3542" opacity=".55" filter="url(#rn-blur4)" />
        <g filter="url(#rn-ripple)" opacity=".85">
          <use href="#sw-inlays" transform="translate(0 412) scale(1 -.22)" />
        </g>
        <path d="M420 384H560M610 392H820M700 372H760M880 380H980M470 398H540" fill="none" stroke="#dfeef0" strokeOpacity=".22" strokeWidth="1.2" strokeLinecap="round" />
      </g>
      <path d={POOL} fill="none" stroke="#10150f" strokeOpacity=".7" strokeWidth="3" />
      <path d={POOL} fill="none" stroke="#7d9460" strokeOpacity=".35" strokeWidth="1" transform="translate(0 -1.4)" />

      {/* carved shards */}
      {SHARDS.map((s) => (
        <g key={s.at}>
          <path d={s.d} fill="url(#rn-stone)" filter="url(#rn-rock)" />
          <path d={s.d} fill="none" stroke={INK} strokeOpacity=".5" strokeWidth="1.1" strokeLinejoin="round" />
          <path d={GLYPHS[s.glyph]} transform={s.at} fill="none" stroke="#1c222e" strokeOpacity=".8" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          <path className="gl" data-x={across(s.x)} d={GLYPHS[s.glyph]} transform={s.at} fill="none" stroke="#9ff7e9" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      ))}

      {/* grass: it leans back when time does */}
      <g data-lean="16" data-base="304">
        <path d={frontGrass[0]} fill="#3f5a22" />
        <path d={frontGrass[1]} fill="#59772f" />
        <path d={frontGrass[2]} fill="#86a34f" />
      </g>
      <g data-lean="22" data-base="380">
        <path d={tufts[0]} fill="#35501d" />
        <path d={tufts[1]} fill="#557330" />
      </g>

      {flowers.map((fl, i) => (
        <g key={i} transform={`translate(${fl.x.toFixed(1)} ${fl.y.toFixed(1)}) scale(${fl.s.toFixed(2)})`}>
          <path d={leaf(0, 0, -1.57, 4, 1.6) + leaf(0, 0, 0.52, 4, 1.6) + leaf(0, 0, 2.62, 4, 1.6)} fill="#f4f6f1" />
          <circle r="1" fill="#e6c95a" />
        </g>
      ))}

      {MUSHROOMS.map(([x, y, s]) => (
        <g key={`${x}-${y}`} transform={`translate(${x} ${y}) scale(${s})`}>
          <circle cy="-10" r="17" fill="url(#rn-mote)" opacity=".55" />
          <path d="M-1.5 0L-1 -9H1L1.5 0Z" fill="#e6ede4" />
          <path d="M-7 -8Q0 -19 7 -8Q0 -6 -7 -8Z" fill="#c4fbf1" stroke="#5fbfb0" strokeWidth=".6" />
        </g>
      ))}

      {/* motes of light in the air: on a replay they slide back with the tape, the near ones furthest */}
      {motes.map((m, i) => (
        <circle key={i} cx={m.x.toFixed(1)} cy={m.y.toFixed(1)} r={m.size.toFixed(1)} fill="url(#rn-mote)" opacity={m.o.toFixed(2)} data-drift={(30 + m.depth * 130).toFixed(0)} data-lift={(6 + m.depth * 18).toFixed(0)} />
      ))}

      {/* ferns right in front of us, dark against the light */}
      <path d={nearStems} fill="none" stroke="#0c120c" strokeWidth="3" strokeLinecap="round" />
      <path d={nearFerns} fill="#111a11" />

      {/* everything dissolves into the mist at the top */}
      <rect x="-100" y="-200" width="1400" height="90" fill="url(#rn-top)" />
    </g>
  );
}

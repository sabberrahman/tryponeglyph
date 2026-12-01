import { GLYPHS, across } from "./glyphs";
import { type Pt, along, bush, curve, fernFine, fiddlehead, grass, leafFlat, orbWeb, rng, trunk } from "./scene";

// The place the footer stone stands in. The stone is the subject, so everything here is quiet:
// a pale forest far behind in the mist, and up close only what really lives on and around an old
// stone. It all keeps to one world: light comes from the top left, so every shadow falls down and
// to the right; things on the stone's top face are seen at a low angle and squashed; shelves of
// fungus grow level out of the wall; berries hang; the web is tied only to plants and the ground.
// Three layers: Back (behind the stone), Front (still things in front of it) and Live (what moves).

const PAPER = "#f6f7fa";
const INK = "#1a1f2a";
const f = (n: number) => n.toFixed(1);

// the ground: it rises a little toward the stone and settles around its foot
const ground = (x: number) => 296 + 2.5 * Math.sin(x / 79 + 1) + 1.5 * Math.sin(x / 23);
function land(g: (x: number) => number): string {
  let d = "M-80 420";
  for (let x = -80; x <= 1280; x += 16) d += `L${x} ${g(x).toFixed(1)}`;
  return `${d}L1280 420Z`;
}
// the stone's top face is seen edge-on: it runs from y≈38 (back) to y≈55 (front edge)
const TOP_FRONT = 55;
const TOP_SQUASH = 0.34;

/* ---------- back ---------- */

const far = (() => {
  const r = rng(11);
  let a = "";
  let b = "";
  for (let i = 0; i < 12; i++) a += trunk(r, -80 + r() * 1360, 8 + r() * 10, -160, 300);
  for (const x of [-30, 190, 1040, 1230]) b += trunk(r, x + r() * 20, 22 + r() * 12, -160, 300);
  return { a, b };
})();
const backGrass = (() => grass(rng(5), -80, 1280, (x) => ground(x) - 6, 150, 5, 14))();

export function SceneDefs() {
  return (
    <defs>
      <linearGradient id="rn-haze" gradientUnits="userSpaceOnUse" x1="0" y1="-150" x2="0" y2="300">
        <stop offset="0" stopColor={PAPER} stopOpacity="0" />
        <stop offset=".55" stopColor="#edf0f2" />
        <stop offset="1" stopColor="#dfe5e4" />
      </linearGradient>
      <radialGradient id="rn-aura" cx=".5" cy=".5" r=".5">
        <stop offset="0" stopColor="#a8f3e6" stopOpacity=".42" />
        <stop offset="1" stopColor="#a8f3e6" stopOpacity="0" />
      </radialGradient>
      <linearGradient id="rn-ray" gradientUnits="userSpaceOnUse" x1="0" y1="-150" x2="0" y2="300">
        <stop offset="0" stopColor="#fff" stopOpacity=".7" />
        <stop offset="1" stopColor="#fff" stopOpacity="0" />
      </linearGradient>
      <linearGradient id="rn-earth" gradientUnits="userSpaceOnUse" x1="0" y1="290" x2="0" y2="420">
        <stop offset="0" stopColor="#56604a" />
        <stop offset=".3" stopColor="#3d4535" />
        <stop offset="1" stopColor="#2a3027" />
      </linearGradient>
      <linearGradient id="rn-fade" gradientUnits="userSpaceOnUse" x1="0" y1="334" x2="0" y2="410">
        <stop offset="0" stopColor={PAPER} stopOpacity="0" />
        <stop offset="1" stopColor={PAPER} />
      </linearGradient>
      <linearGradient id="rn-side-l" gradientUnits="userSpaceOnUse" x1="-80" y1="0" x2="40" y2="0">
        <stop offset="0" stopColor={PAPER} />
        <stop offset="1" stopColor={PAPER} stopOpacity="0" />
      </linearGradient>
      <linearGradient id="rn-side-r" gradientUnits="userSpaceOnUse" x1="1280" y1="0" x2="1160" y2="0">
        <stop offset="0" stopColor={PAPER} />
        <stop offset="1" stopColor={PAPER} stopOpacity="0" />
      </linearGradient>
      <linearGradient id="rn-top" gradientUnits="userSpaceOnUse" x1="0" y1="-150" x2="0" y2="-70">
        <stop offset="0" stopColor={PAPER} />
        <stop offset="1" stopColor={PAPER} stopOpacity="0" />
      </linearGradient>
      <radialGradient id="rn-mote">
        <stop offset="0" stopColor="#fff" />
        <stop offset=".25" stopColor="#c8fff6" stopOpacity=".9" />
        <stop offset="1" stopColor="#8ff5e6" stopOpacity="0" />
      </radialGradient>
      <radialGradient id="rn-shade">
        <stop offset="0" stopColor="#0a0d0a" stopOpacity=".55" />
        <stop offset="1" stopColor="#0a0d0a" stopOpacity="0" />
      </radialGradient>
      <linearGradient id="rn-chip" x1="0" y1="0" x2=".3" y2="1">
        <stop offset="0" stopColor="#a6aebb" />
        <stop offset="1" stopColor="#6c7586" />
      </linearGradient>
      <linearGradient id="rn-cap" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#9a6a3e" />
        <stop offset="1" stopColor="#5b3a1f" />
      </linearGradient>

      {/* weathered stone, for the chips lying in the grass */}
      <filter id="rn-rock" x="-5%" y="-5%" width="110%" height="110%" colorInterpolationFilters="sRGB">
        <feTurbulence type="fractalNoise" baseFrequency=".09" numOctaves="4" seed="23" result="height" />
        <feDiffuseLighting in="height" surfaceScale="2" diffuseConstant="1" lightingColor="#fff" result="lit">
          <feDistantLight azimuth="235" elevation="50" />
        </feDiffuseLighting>
        <feComposite in="SourceGraphic" in2="lit" operator="arithmetic" k1="1.15" k2="0" k3="0" k4="0" result="relief" />
        <feComposite in="relief" in2="SourceAlpha" operator="in" />
      </filter>
      {/* earth: grit */}
      <filter id="rn-grit" x="0" y="0" width="1" height="1" colorInterpolationFilters="sRGB">
        <feTurbulence type="fractalNoise" baseFrequency=".8" numOctaves="2" seed="2" result="n" />
        <feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  .8 0 0 0 -.36" result="dark" />
        <feColorMatrix in="n" type="matrix" values="0 0 0 0 .66  0 0 0 0 .7  0 0 0 0 .5  -.7 0 0 0 .3" result="light" />
        <feComposite in="dark" in2="SourceAlpha" operator="in" result="dark2" />
        <feComposite in="light" in2="SourceAlpha" operator="in" result="light2" />
        <feMerge>
          <feMergeNode in="SourceGraphic" />
          <feMergeNode in="dark2" />
          <feMergeNode in="light2" />
        </feMerge>
      </filter>
      <filter id="rn-blur1" x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur stdDeviation="1.2" />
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
      <rect x="-80" y="-150" width="1360" height="460" fill="url(#rn-haze)" />
      <g opacity=".75">
        <path d={far.a} fill="#e7eaef" filter="url(#rn-blur2)" />
        <path d={far.b} fill="#dce1e7" filter="url(#rn-blur2)" />
      </g>
      <g filter="url(#rn-blur4)" fill="url(#rn-ray)">
        <path d="M300 -150L380 -150L640 300L470 300Z" opacity=".45" />
        <path d="M700 -150L800 -150L1010 300L840 300Z" opacity=".4" />
      </g>
      <ellipse cx="600" cy="170" rx="640" ry="190" fill="url(#rn-aura)" />
      <ellipse cx="600" cy="250" rx="760" ry="40" fill={PAPER} opacity=".6" filter="url(#rn-blur14)" />
      <path d={land((x) => ground(x) - 6)} fill="#6a7560" opacity=".5" />
      <path d={backGrass} fill="#7f8f69" opacity=".55" />
    </g>
  );
}

/* ---------- the living things, generated once from seeded numbers ---------- */

// two clusters of plants framing the stone, and a small fern near the middle
const left = (() => {
  const r = rng(63);
  const b1 = bush(r, 10, 304, 2.2, 92, 9);
  const b2 = bush(r, 74, 303, 1.8, 58, 6);
  const fern = fernFine(r, 160, 301, 6, 58);
  return { b1, b2, fern };
})();
const right = (() => {
  const r = rng(64);
  const b1 = bush(r, 1196, 301, 2.1, 104, 10);
  const b2 = bush(r, 1250, 305, 1.6, 66, 6);
  const fern = fernFine(r, 1108, 302, 6, 62);
  return { b1, b2, fern };
})();
const midFern = fernFine(rng(65), 862, 304, 4, 30);
const FIDDLEHEADS = [fiddlehead(150, 302, 30, 1), fiddlehead(172, 302, 22, -1), fiddlehead(1100, 303, 26, 1)];

// berries hang from twig tips: a short stalk straight down, then the berry
const berries = (() => {
  const r = rng(71);
  let stalks = "";
  const balls: Pt[] = [];
  right.b1.tips.forEach((t, i) => {
    if (i % 2) return;
    for (let k = 0; k < 2 + (i % 3); k++) {
      const x = t[0] + (r() - 0.5) * 5;
      const y = t[1] + 4 + r() * 4;
      stalks += `M${f(t[0])} ${f(t[1])}Q${f(x)} ${f(t[1] + 1)} ${f(x)} ${f(y - 2.2)}`;
      balls.push([x, y]);
    }
  });
  return { stalks, balls };
})();

// the web: hub in the gap between the left plants, tied only to real twigs, fronds and the ground
const web = (() => {
  const hub: Pt = [100, 262];
  const nodes = [...left.b1.nodes, ...left.b2.nodes, ...left.fern.nodes].filter(([x, y]) => y < 296);
  const anchors: Pt[] = [];
  for (const deg of [-150, -95, -40, 15]) {
    const a = (deg * Math.PI) / 180;
    let best: Pt | null = null;
    let bestScore = Infinity;
    for (const n of nodes) {
      const dx = n[0] - hub[0];
      const dy = n[1] - hub[1];
      const d = Math.hypot(dx, dy);
      if (d < 18 || d > 50) continue;
      let off = Math.abs(Math.atan2(dy, dx) - a);
      if (off > Math.PI) off = 2 * Math.PI - off;
      if (off > 0.45) continue;
      const score = off * 40 + Math.abs(d - 32);
      if (score < bestScore) {
        bestScore = score;
        best = n;
      }
    }
    if (best) anchors.push(best);
  }
  // two lines down to the ground, where it meets the soil
  anchors.push([118, ground(118) + 1], [80, ground(80) + 1]);
  return orbWeb(rng(81), hub, anchors, 18, 11);
})();

// the ants' trail: out of the nest, along the foot of the stone, up the wall, along the top to a
// fallen leaf, and back down the other lane. Two lanes, like a real trail.
const NEST: Pt = [128, 302];
const TRAIL: Pt[] = [
  [128, 301], [112, 300], [92, 298], [72, 294], [60, 280], [57, 250], [56, 214], [56, 176], [56, 136], [57, 100], [60, 74], [70, 58],
  [92, 49], [130, 47], [180, 46], [226, 45], [248, 45], [254, 48], [246, 51], [222, 52], [178, 53], [130, 54], [96, 56], [78, 64],
  [66, 80], [64, 110], [64, 146], [64, 184], [64, 220], [65, 254], [68, 280], [80, 296], [100, 302], [118, 303], [128, 301],
];
const ANTS = 18;
const trailSamples = along(TRAIL, 0.5);
function antStart(offset: number) {
  const p = trailSamples[Math.floor(offset * trailSamples.length) % trailSamples.length];
  const k = p.y >= TOP_FRONT ? 1 : Math.max(TOP_SQUASH, 1 - ((TOP_FRONT - p.y) / 6) * (1 - TOP_SQUASH));
  return { at: `translate(${f(p.x)} ${f(p.y)})`, pose: `scale(1 ${k.toFixed(2)}) rotate(${((p.a * 180) / Math.PI).toFixed(1)})` };
}

/* ---------- front: still things in front of the stone ---------- */

// leaves, twigs and pebbles on the ground, thickest under the plants
const litter = (() => {
  const r = rng(91);
  const blades = ["", "", "", "", ""];
  let ribs = "";
  let twigs = "";
  const pebbles: { x: number; y: number; rx: number }[] = [];
  for (let i = 0; i < 90; i++) {
    const near = r() < 0.72;
    const x = near ? (r() < 0.5 ? -40 + r() * 190 : 1070 + r() * 200) : -40 + r() * 1300;
    const y = ground(x) + 4 + r() * 30;
    const len = 6 + r() * 7;
    const L = leafFlat(x, y, r() * Math.PI * 2, len, len * 0.36, 0.4);
    blades[Math.floor(r() * 5)] += L.blade;
    ribs += L.rib;
  }
  for (let i = 0; i < 12; i++) {
    const x = -40 + r() * 1300;
    const y = ground(x) + 6 + r() * 24;
    const a = (r() - 0.5) * 0.8;
    const len = 14 + r() * 20;
    const ex = x + Math.cos(a) * len;
    const ey = y + Math.sin(a) * len * 0.4;
    twigs += `M${f(x)} ${f(y)}L${f(ex)} ${f(ey)}M${f(x + (ex - x) * 0.6)} ${f(y + (ey - y) * 0.6)}l${f(4 + r() * 4)} ${f(-1 - r() * 2)}`;
  }
  for (let i = 0; i < 30; i++) {
    const x = -40 + r() * 1300;
    pebbles.push({ x, y: ground(x) + 5 + r() * 26, rx: 1.6 + r() * 3.4 });
  }
  return { blades, ribs, twigs, pebbles };
})();
const LITTER_COLOURS = ["#7d6440", "#94733f", "#6a5236", "#a88a52", "#62703c"];

// clover: three round leaflets on a short stalk, held level, so we see them squashed
const clover = (() => {
  const r = rng(33);
  let leaflets = "";
  let marks = "";
  for (const [cx, cy] of [[240, 314], [612, 318], [880, 315], [1150, 320], [-20, 316]]) {
    for (let k = 0; k < 4; k++) {
      const x = cx + (r() - 0.5) * 22;
      const y = cy + (r() - 0.5) * 8 - 3;
      for (let j = 0; j < 3; j++) {
        const a = r() * 0.4 + (j * Math.PI * 2) / 3;
        const lx = x + Math.cos(a) * 2.6;
        const ly = y + Math.sin(a) * 2.6 * 0.5;
        leaflets += `M${f(lx - 2.4)} ${f(ly)}a2.4 1.3 0 1 0 4.8 0a2.4 1.3 0 1 0 -4.8 0`;
        marks += `M${f(lx - 0.9)} ${f(ly - 0.2)}l.9 .4l.9 -.4`;
      }
    }
  }
  return { leaflets, marks };
})();

// moss capsules standing up out of the moss on the top face
const capsules = (() => {
  const r = rng(47);
  const out: { x: number; y: number; h: number; lean: number }[] = [];
  for (const [x0, x1, n] of [[60, 246, 18], [518, 626, 8], [866, 996, 10]] as const) {
    for (let i = 0; i < n; i++) out.push({ x: x0 + r() * (x1 - x0), y: 44 + r() * 9, h: 6 + r() * 7, lean: (r() - 0.5) * 3 });
  }
  return out;
})();

// ivy: rooted in the soil at the foot, climbing the face, over the top edge, and up the side face.
// Each stem is a list of points from root to tip; branches start on a point of their parent stem.
const IVY_STEMS: Pt[][] = [
  [[1112, 302], [1106, 272], [1114, 238], [1102, 204], [1110, 170], [1098, 136], [1106, 104], [1097, 78], [1104, 58], [1112, 50], [1122, 44], [1132, 41]],
  [[1132, 301], [1138, 268], [1130, 232], [1140, 196], [1134, 160], [1142, 126], [1137, 98]],
  [[1158, 298], [1162, 262], [1156, 226], [1164, 190], [1158, 150], [1165, 112], [1160, 80], [1165, 56], [1160, 44]],
  [[1102, 204], [1090, 190], [1080, 186], [1072, 194]],
  [[1134, 160], [1124, 142], [1121, 120]],
];
// which face a point is on: the right side face is seen narrowed, the top face squashed
function faceAt(x: number, y: number): { kx: number; ky: number } {
  if (y < TOP_FRONT - 1) return { kx: 1, ky: TOP_SQUASH };
  if (x > 1148) return { kx: 0.42, ky: 1 };
  return { kx: 1, ky: 1 };
}
function ivyLeaf(x: number, y: number, a: number, s: number, kx: number, ky: number) {
  const c = Math.cos(a);
  const n = Math.sin(a);
  const P = (u: number, v: number) => `${f(x + (u * s * c - v * s * n) * kx)} ${f(y + (u * s * n + v * s * c) * ky)}`;
  return {
    blade:
      `M${P(0, 0)}C${P(-0.12, -0.42)} ${P(0.12, -0.9)} ${P(0.42, -0.76)}C${P(0.62, -0.68)} ${P(0.66, -0.46)} ${P(0.6, -0.34)}` +
      `C${P(0.84, -0.36)} ${P(1.08, -0.18)} ${P(1.12, 0)}C${P(1.08, 0.18)} ${P(0.84, 0.36)} ${P(0.6, 0.34)}` +
      `C${P(0.66, 0.46)} ${P(0.62, 0.68)} ${P(0.42, 0.76)}C${P(0.12, 0.9)} ${P(-0.12, 0.42)} ${P(0, 0)}Z`,
    veins: `M${P(0, 0)}L${P(1, 0)}M${P(0.25, 0)}L${P(0.5, -0.7)}M${P(0.25, 0)}L${P(0.5, 0.7)}`,
    shine: `M${P(0.3, -0.55)}Q${P(0.5, -0.4)} ${P(0.9, -0.12)}`,
  };
}
const ivy = (() => {
  const r = rng(29);
  let stems = "";
  let rootlets = "";
  let stalks = "";
  const leaves = ["", "", "", "", ""]; // dark, mid, light, young, yellowing
  let veins = "";
  let shine = "";
  IVY_STEMS.forEach((pts, si) => {
    stems += curve(pts);
    // rootlets: short hairs pressed flat against the stone on both sides of the stem
    along(pts, 3.2).forEach((p) => {
      if (p.y < TOP_FRONT - 1) return;
      for (const side of [1, -1]) {
        if (r() < 0.35) continue;
        const a = p.a + side * (1.3 + r() * 0.5);
        const l = 1.6 + r() * 2.2;
        rootlets += `M${f(p.x)} ${f(p.y)}l${f(Math.cos(a) * l)} ${f(Math.sin(a) * l)}`;
      }
    });
    // leaves: on short stalks, alternate sides, hanging tip-down; big and dark near the root, small and pale at the tip
    const spots = along(pts, si > 2 ? 6.5 : 7.5);
    spots.forEach((p, i) => {
      const t = i / Math.max(1, spots.length - 1);
      const side = i % 2 ? 1 : -1;
      const { kx, ky } = faceAt(p.x, p.y);
      const size = (13 - 7 * t) * (0.85 + r() * 0.3);
      const out = p.a + side * 1.25;
      const stalk = 3 + r() * 2.5;
      const bx = p.x + Math.cos(out) * stalk * kx;
      const by = p.y + Math.sin(out) * stalk * ky;
      stalks += `M${f(p.x)} ${f(p.y)}L${f(bx)} ${f(by)}`;
      const hang = Math.PI / 2 + side * (0.55 + r() * 0.35) + (r() - 0.5) * 0.3;
      const L = ivyLeaf(bx, by, hang, size, kx, ky);
      const tone = t > 0.8 ? 3 : r() < 0.06 && t < 0.5 ? 4 : r() < 0.3 ? 0 : r() < 0.65 ? 1 : 2;
      leaves[tone] += L.blade;
      veins += L.veins;
      if (tone === 2 || tone === 1) shine += L.shine;
    });
  });
  return { stems, rootlets, stalks, leaves, veins, shine };
})();
const ivyStain = IVY_STEMS.slice(0, 3).map((pts) => curve(pts)).join("");

// bracket fungi grow out of a crack in the wall, where the stone holds water
const FUNGUS_CRACK = "M92 118L89 132L95 146L90 160L96 176L91 190L97 204L93 220M95 146L103 150M91 190L82 196";
// x, y (where the shelf meets the wall), half-width, depth as we see it from just above, and its own wobble
const BRACKETS: [number, number, number, number, number][] = [
  [94, 206, 8, 3.6, 4],
  [90, 192, 11, 5, 2],
  [96, 174, 14, 6.4, 7],
  [91, 154, 18, 8.2, 1],
];
// a shelf: a lobed half-ellipse hanging off a back edge that curves along the wall
function shelf(x: number, y: number, w: number, d: number, seed: number, k = 1): string {
  const N = 30;
  let path = "";
  for (let i = 0; i <= N; i++) {
    const th = (Math.PI * i) / N;
    const m = 1 + 0.07 * Math.sin(5 * th + seed) + 0.035 * Math.sin(11 * th + seed * 2);
    path += `${i ? "L" : "M"}${f(x + Math.cos(th) * w * k * m)} ${f(y + Math.sin(th) * d * k * m)}`;
  }
  for (let i = 1; i < N; i++) {
    const u = i / N;
    path += `L${f(x + w * k * (1 - 2 * u) * (1 + 0.07 * Math.sin(seed)))} ${f(y - 1.6 * Math.sin(Math.PI * u) * k)}`;
  }
  return `${path}Z`;
}
const ZONES = [
  [1, "#efe4cb"],
  [0.9, "#cfa874"],
  [0.78, "#ad8150"],
  [0.64, "#8b633c"],
  [0.48, "#664a2c"],
  [0.3, "#4a3520"],
] as const;

// small chips broken off the stone, lying in the grass, each still holding part of a glyph
const CHIPS = [
  { d: "M276 316L279 304L292 297L306 299L316 308L318 316Z", glyph: 4, at: "translate(297 308) rotate(-8) scale(.7)", x: 297 },
  { d: "M948 320L952 309L966 303L980 306L988 314L989 320Z", glyph: 7, at: "translate(968 312) rotate(6) scale(.7)", x: 968 },
];

// small brown mushrooms at the foot: a stem, a cap, and gills under it
const MUSHROOMS: [number, number, number][] = [
  [132, 306, 1], [140, 308, 0.7], [124, 309, 0.55], [1084, 306, 0.9], [1092, 309, 0.6],
];

export function Front() {
  return (
    <g>
      {/* the earth the stone has settled into, darkest right at its foot */}
      <path d={land(ground)} fill="url(#rn-earth)" filter="url(#rn-grit)" />
      <ellipse cx="596" cy="300" rx="560" ry="6" fill="#141812" opacity=".45" filter="url(#rn-blur4)" />

      {/* litter on the ground */}
      <path d={litter.twigs} fill="none" stroke="#5a4630" strokeWidth="1.1" strokeLinecap="round" />
      {LITTER_COLOURS.map((c, i) => (
        <path key={c} d={litter.blades[i]} fill={c} stroke="#3a2d1d" strokeOpacity=".35" strokeWidth=".4" />
      ))}
      <path d={litter.ribs} fill="none" stroke="#e6d8b8" strokeOpacity=".3" strokeWidth=".4" />
      {litter.pebbles.map((p, i) => (
        <g key={i}>
          <ellipse cx={f(p.x + p.rx * 0.5)} cy={f(p.y + p.rx * 0.35)} rx={f(p.rx * 1.2)} ry={f(p.rx * 0.45)} fill="url(#rn-shade)" />
          <ellipse cx={f(p.x)} cy={f(p.y)} rx={f(p.rx)} ry={f(p.rx * 0.62)} fill="#868d98" />
          <ellipse cx={f(p.x - p.rx * 0.3)} cy={f(p.y - p.rx * 0.25)} rx={f(p.rx * 0.45)} ry={f(p.rx * 0.22)} fill="#cfd4db" opacity=".7" />
        </g>
      ))}

      {/* clover */}
      <path d={clover.leaflets} fill="#4c7432" stroke="#2c4a1d" strokeWidth=".35" />
      <path d={clover.marks} fill="none" stroke="#d6e6bf" strokeOpacity=".55" strokeWidth=".4" />

      {/* chips of stone, resting flat on the ground with their shadow to the right */}
      {CHIPS.map((c) => (
        <g key={c.at}>
          <ellipse cx={c.x + 14} cy="317" rx="22" ry="3.4" fill="url(#rn-shade)" />
          <path d={c.d} fill="url(#rn-chip)" filter="url(#rn-rock)" />
          <path d={c.d} fill="none" stroke={INK} strokeOpacity=".45" strokeWidth=".9" strokeLinejoin="round" />
          <path d={GLYPHS[c.glyph]} transform={c.at} fill="none" stroke="#1c222e" strokeOpacity=".75" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      ))}

      {/* the ants' nest: a low mound of dug-out grains, the hole facing us */}
      <path d={`M${NEST[0] - 16} ${NEST[1] + 2}Q${NEST[0] - 8} ${NEST[1] - 6} ${NEST[0]} ${NEST[1] - 6}Q${NEST[0] + 9} ${NEST[1] - 6} ${NEST[0] + 17} ${NEST[1] + 2}Z`} fill="#6b5a40" />
      <g fill="#8a7553">
        {Array.from({ length: 40 }, (_, i) => {
          const a = Math.sin(i * 12.99) * 43758.5;
          const b = Math.sin(i * 78.23) * 1234.5;
          const u = a - Math.floor(a);
          const v = b - Math.floor(b);
          const x = NEST[0] - 15 + u * 31;
          const top = NEST[1] - 6 + Math.pow((x - NEST[0]) / 16, 2) * 7;
          return <circle key={i} cx={f(x)} cy={f(top + v * (NEST[1] + 2 - top))} r={f(0.5 + (i % 3) * 0.3)} />;
        })}
      </g>
      <ellipse cx={NEST[0]} cy={NEST[1] - 1.5} rx="2.6" ry="1.4" fill="#120c08" />

      {/* small mushrooms, standing straight, each with its shadow */}
      {MUSHROOMS.map(([x, y, s]) => (
        <g key={`${x}-${y}`} transform={`translate(${x} ${y}) scale(${s})`}>
          <ellipse cx="5" cy="0.5" rx="7" ry="1.6" fill="url(#rn-shade)" />
          <path d="M-0.9 0L-0.7 -8H0.7L0.9 0Z" fill="#e4dccd" />
          <path d="M-5.2 -7.5Q-5 -12.6 0 -12.8Q5 -12.6 5.2 -7.5Q0 -6.6 -5.2 -7.5Z" fill="url(#rn-cap)" />
          <path d="M-4.6 -7.6Q0 -6.9 4.6 -7.6" fill="none" stroke="#d9c7a8" strokeWidth=".9" />
          <path d="M-3 -11.4Q-1.4 -12.4 0.6 -12.3" fill="none" stroke="#fff" strokeOpacity=".35" strokeWidth=".8" strokeLinecap="round" />
        </g>
      ))}

      {/* moss capsules on the top face: thin red-brown stalks, a capsule at each tip */}
      {capsules.map((c, i) => (
        <g key={i}>
          <path d={`M${f(c.x)} ${f(c.y)}q${f(c.lean * 0.3)} ${f(-c.h * 0.6)} ${f(c.lean)} ${f(-c.h)}`} fill="none" stroke="#8e5d34" strokeWidth=".7" strokeLinecap="round" />
          <ellipse cx={f(c.x + c.lean)} cy={f(c.y - c.h - 1)} rx=".75" ry="1.5" transform={`rotate(${f(c.lean * 8)} ${f(c.x + c.lean)} ${f(c.y - c.h - 1)})`} fill="#6a4628" />
        </g>
      ))}

      {/* a fallen leaf lying on the top face, where the ants are working */}
      <path d={leafFlat(244, 46, 0.3, 18, 6, TOP_SQUASH).blade} fill="#6f8a3c" stroke="#3c4d22" strokeWidth=".5" />
      <path d={leafFlat(244, 46, 0.3, 18, 6, TOP_SQUASH).rib} fill="none" stroke="#dbe8b8" strokeOpacity=".5" strokeWidth=".5" />

      {/* where ivy grows, the stone stays damp and darker */}
      <path d={ivyStain} fill="none" stroke="#141a22" strokeOpacity=".28" strokeWidth="16" strokeLinecap="round" filter="url(#rn-blur4)" />

      {/* ivy: shadows first, close under each leaf and stem, since they lie almost against the stone */}
      <g transform="translate(1.4 2.2)" opacity=".5" filter="url(#rn-blur1)">
        <path d={ivy.stems} fill="none" stroke="#090c0a" strokeWidth="2" />
        <path d={ivy.leaves.join("")} fill="#090c0a" />
      </g>
      <path d={ivy.rootlets} fill="none" stroke="#6f5d44" strokeOpacity=".85" strokeWidth=".55" strokeLinecap="round" />
      <path d={ivy.stems} fill="none" stroke="#3d3528" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      <path d={ivy.stems} fill="none" stroke="#7a6a50" strokeOpacity=".55" strokeWidth=".7" strokeLinecap="round" transform="translate(-.5 -.5)" />
      <path d={ivy.stalks} fill="none" stroke="#4a5a2e" strokeWidth=".7" strokeLinecap="round" />
      <path d={ivy.leaves[0]} fill="#2f4526" stroke="#1a2614" strokeWidth=".5" />
      <path d={ivy.leaves[1]} fill="#466232" stroke="#1a2614" strokeWidth=".5" />
      <path d={ivy.leaves[2]} fill="#62804a" stroke="#1a2614" strokeWidth=".5" />
      <path d={ivy.leaves[3]} fill="#8aa660" stroke="#33461f" strokeWidth=".45" />
      <path d={ivy.leaves[4]} fill="#a08a42" stroke="#4a3a16" strokeWidth=".5" />
      <path d={ivy.veins} fill="none" stroke="#d8e4bd" strokeOpacity=".42" strokeWidth=".45" />
      <path d={ivy.shine} fill="none" stroke="#fff" strokeOpacity=".3" strokeWidth=".7" strokeLinecap="round" />

      {/* the crack the fungi grow from, the stain of rot around it, then the shelves from the bottom up */}
      <ellipse cx="93" cy="172" rx="20" ry="56" fill="#161c22" opacity=".3" filter="url(#rn-blur4)" />
      <ellipse cx="93" cy="182" rx="10" ry="34" fill="#3a3322" opacity=".25" filter="url(#rn-blur2)" />
      <path d={FUNGUS_CRACK} fill="none" stroke="#f2f5fa" strokeOpacity=".35" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" transform="translate(.8 1)" />
      <path d={FUNGUS_CRACK} fill="none" stroke="#11151c" strokeOpacity=".9" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      {BRACKETS.map(([x, y, w, d, seed]) => (
        <g key={`${x}-${y}`}>
          <path d={shelf(x + 2.5, y + 3.5, w, d + 2.5, seed)} fill="#0a0c0f" opacity=".42" filter="url(#rn-blur1)" />
          <path d={shelf(x, y + 1.8, w, d, seed)} fill="#4f3a24" />
          {ZONES.map(([k, c]) => (
            <path key={c} d={shelf(x, y, w, d, seed, k)} fill={c} />
          ))}
          <path d={`M${f(x - w * 1.02)} ${f(y)}Q${f(x)} ${f(y - 2.4)} ${f(x + w * 1.02)} ${f(y)}`} fill="none" stroke="#120e0a" strokeOpacity=".8" strokeWidth="1.3" strokeLinecap="round" />
          <path d={`M${f(x - w * 0.7)} ${f(y + d * 0.55)}Q${f(x)} ${f(y + d * 1.02)} ${f(x + w * 0.7)} ${f(y + d * 0.55)}`} fill="none" stroke="#fff" strokeOpacity=".28" strokeWidth=".6" />
        </g>
      ))}
    </g>
  );
}

/* ---------- live: what moves ---------- */

// an ant, facing right: gaster, waist, thorax, head, elbowed feelers, and six legs in two poses
function legs(swapped: boolean): string {
  let d = "";
  for (const [cx, dir, side, setA] of [
    [0.8, 1, -1, true],
    [0.8, 1, 1, false],
    [0, 0.15, -1, false],
    [0, 0.15, 1, true],
    [-0.9, -1, -1, true],
    [-0.9, -1, 1, false],
  ] as const) {
    const fwd = setA !== swapped ? 1 : -1;
    d += `M${cx} ${side * 0.6}L${f(cx + dir * 1.3 + fwd * 0.5)} ${side * 2.2}L${f(cx + dir * 2.5 + fwd * 1.3)} ${side * 3.5}`;
  }
  return d;
}
const LEGS_A = legs(false);
const LEGS_B = legs(true);
function Ant({ i }: { i: number }) {
  const speed = 15 + ((i * 7) % 6);
  const offset = (i + ((i * 0.37) % 0.5)) / ANTS;
  const start = antStart(offset);
  return (
    <g data-walk="#rn-trail" data-offset={offset.toFixed(3)} data-speed={speed} data-carry=".5" transform={start.at}>
      <g transform="translate(.9 1.3)">
        <g className="pose" transform={start.pose}>
          <ellipse cx="-1.2" rx="5.6" ry="1.7" fill="#000" opacity=".26" />
        </g>
      </g>
      <g className="pose" transform={start.pose}>
        <g transform="scale(.8)">
          <path className="legA" d={LEGS_A} fill="none" stroke="#1d120c" strokeWidth=".5" strokeLinecap="round" strokeLinejoin="round" />
          <path className="legB" d={LEGS_B} fill="none" stroke="#1d120c" strokeWidth=".5" strokeLinecap="round" strokeLinejoin="round" opacity="0" />
          <path d="M2.9 -.6L4.1 -2L5.6 -2.4M2.9 .6L4.1 2L5.6 2.4" fill="none" stroke="#1d120c" strokeWidth=".4" strokeLinecap="round" />
          <ellipse cx="-4.3" rx="2.7" ry="2" fill="#24160f" />
          <ellipse cx="-5" cy="-.8" rx="1" ry=".45" fill="#fff" opacity=".3" />
          <circle cx="-1.5" r=".6" fill="#24160f" />
          <ellipse rx="1.6" ry=".9" fill="#2c1a10" />
          <ellipse cx="2.3" rx="1.3" ry="1.1" fill="#24160f" />
          <path d="M3.5 -.5l.8 .3M3.5 .5l.8 -.3" fill="none" stroke="#1d120c" strokeWidth=".35" />
          <path className="crumb" d="M4.4 0Q5.9 -1.6 7.6 0Q5.9 1.6 4.4 0Z" fill="#6f8a3c" opacity="0" />
        </g>
      </g>
    </g>
  );
}

const footGrass = (() => {
  const r = rng(19);
  const segs: [string, string][] = [];
  for (let k = 0; k < 6; k++) {
    const x0 = -80 + (k * 1360) / 6;
    const x1 = x0 + 1360 / 6;
    segs.push([grass(r, x0, x1, (x) => ground(x) + 2, 44, 6, 16), grass(r, x0, x1, (x) => ground(x) + 3, 30, 5, 13)]);
  }
  return segs;
})();

// a few tall grasses gone to seed, with spikelets hanging off the top of each stalk
const seedStalks = (() => {
  const r = rng(23);
  let stalks = "";
  let spikes = "";
  for (const x0 of [-46, -30, -12, 30, 1170, 1186, 1222, 1240, 1262, 410, 760]) {
    const x = x0 + r() * 8;
    const base = ground(x) + 2;
    const h = 36 + r() * 26;
    const lean = (r() - 0.4) * 14;
    const tx = x + lean;
    const ty = base - h;
    stalks += `M${f(x)} ${f(base)}Q${f(x + lean * 0.2)} ${f(base - h * 0.6)} ${f(tx)} ${f(ty)}`;
    for (let k = 0; k < 6; k++) {
      const u = 1 - k * 0.1;
      const px = x + lean * u * u;
      const py = base - h * u;
      const side = k % 2 ? 1 : -1;
      spikes += `M${f(px)} ${f(py)}a1 2.4 ${f(side * 25)} 1 0 ${f(side * 1.2)} 4.2a1 2.4 ${f(side * 25)} 1 0 ${f(-side * 1.2)} -4.2`;
    }
  }
  return { stalks, spikes };
})();

const motes = (() => {
  const r = rng(7);
  return Array.from({ length: 18 }, () => {
    const depth = r();
    return { x: 40 + r() * 1120, y: -60 + r() * 330, size: 2 + depth * depth * 6, depth, o: 0.3 + r() * 0.45, ph: r() * 6 };
  });
})();

function Bush({ b }: { b: ReturnType<typeof bush> }) {
  return (
    <>
      <path d={b.twigs} fill="none" stroke="#4a3c2c" strokeWidth="1.5" strokeLinecap="round" />
      <path d={b.leaves[0]} fill="#2f4a22" stroke="#1c2c14" strokeOpacity=".5" strokeWidth=".4" />
      <path d={b.leaves[1]} fill="#47692c" stroke="#1c2c14" strokeOpacity=".5" strokeWidth=".4" />
      <path d={b.leaves[2]} fill="#6f9446" stroke="#1c2c14" strokeOpacity=".5" strokeWidth=".4" />
      <path d={b.veins} fill="none" stroke="#d6e6b0" strokeOpacity=".3" strokeWidth=".5" />
    </>
  );
}
function Fern({ fern }: { fern: ReturnType<typeof fernFine> }) {
  return (
    <>
      <path d={fern.ribs} fill="none" stroke="#3a5420" strokeWidth=".6" strokeLinecap="round" />
      <path d={fern.lobes} fill="#4f6e2c" />
    </>
  );
}
function Moth({ cx, cy, rx, ry, period, phase }: { cx: number; cy: number; rx: number; ry: number; period: number; phase: number }) {
  return (
    <g
      data-moth=""
      data-cx={cx}
      data-cy={cy}
      data-rx={rx}
      data-ry={ry}
      data-period={period}
      data-phase={phase}
      transform={`translate(${f(cx + rx * Math.sin(phase) + 6 * Math.sin(3.1 * phase))} ${f(cy + ry * Math.sin(2 * phase) + 4 * Math.cos(4.3 * phase))})`}
    >
      <ellipse cx="2" cy="7" rx="4" ry="1" fill="#000" opacity=".12" />
      <g className="wings">
        <path d="M0 0C-3 -6 -8 -7 -9 -3C-9 0 -4 1 0 0Z" fill="#e8e1d1" stroke="#9c927c" strokeWidth=".35" />
        <path d="M0 0C3 -6 8 -7 9 -3C9 0 4 1 0 0Z" fill="#e8e1d1" stroke="#9c927c" strokeWidth=".35" />
        <path d="M0 0C-2 3 -5 4 -6 2C-6 0 -3 0 0 0ZM0 0C2 3 5 4 6 2C6 0 3 0 0 0Z" fill="#d6cdb8" />
        <circle cx="-5.4" cy="-3" r=".8" fill="#8a7d63" />
        <circle cx="5.4" cy="-3" r=".8" fill="#8a7d63" />
      </g>
      <ellipse rx=".8" ry="3" fill="#6b5f4a" />
    </g>
  );
}

export function Live() {
  return (
    <g>
      {/* the stone's light on the ground: brighter on a replay */}
      <g opacity=".5">
        <ellipse className="crackGlow" cx="600" cy="306" rx="470" ry="14" fill="#8ff5e6" filter="url(#rn-blur14)" />
      </g>
      {CHIPS.map((c) => (
        <path key={c.at} className="gl" data-x={across(c.x)} d={GLYPHS[c.glyph]} transform={c.at} fill="none" stroke="#9ff7e9" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round" />
      ))}

      {/* the ants walk the trail (the path itself is invisible) */}
      <path id="rn-trail" d={curve(TRAIL)} fill="none" stroke="none" />
      {Array.from({ length: ANTS }, (_, i) => (
        <Ant key={i} i={i} />
      ))}

      {/* grass along the foot, in six patches that each catch the wind a moment apart */}
      {footGrass.map(([a, b], k) => (
        <g key={k} data-lean="14" data-sway="2.2" data-base="300" data-phase={(k * 1.1).toFixed(2)} data-period="4600">
          <path d={a} fill="#465f2b" />
          <path d={b} fill="#6a8540" />
        </g>
      ))}
      <g data-lean="16" data-sway="3.4" data-base="300" data-phase="0.6" data-period="5200">
        <path d={seedStalks.stalks} fill="none" stroke="#8b8a55" strokeWidth=".8" strokeLinecap="round" />
        <path d={seedStalks.spikes} fill="#a7a06a" />
      </g>

      {/* the left cluster: two shrubs, a fern, young fronds, and the web strung between them */}
      <g data-lean="8" data-sway="1.4" data-base="302" data-phase="0.3" data-period="5600">
        <Bush b={left.b1} />
        <Bush b={left.b2} />
        <Fern fern={left.fern} />
        <path d={FIDDLEHEADS[0] + FIDDLEHEADS[1]} fill="none" stroke="#5d7a32" strokeWidth="1.8" strokeLinecap="round" />
        <g fill="none" stroke="#f4f7f8" strokeLinecap="round">
          <path d={web.frame} strokeOpacity=".55" strokeWidth=".55" />
          <path d={web.radii} strokeOpacity=".45" strokeWidth=".4" />
          <path d={web.spiral} strokeOpacity=".5" strokeWidth=".35" />
        </g>
        {web.drops.map(([x, y], i) => (
          <circle key={i} cx={f(x)} cy={f(y)} r=".9" fill="#eafffb" opacity=".85" />
        ))}
      </g>

      {/* the right cluster, with berries hanging from the big shrub */}
      <g data-lean="8" data-sway="1.6" data-base="302" data-phase="2.1" data-period="6100">
        <Fern fern={right.fern} />
        <path d={FIDDLEHEADS[2]} fill="none" stroke="#5d7a32" strokeWidth="1.8" strokeLinecap="round" />
        <Bush b={right.b1} />
        <Bush b={right.b2} />
        <path d={berries.stalks} fill="none" stroke="#5a4630" strokeWidth=".6" />
        {berries.balls.map(([x, y], i) => (
          <g key={i}>
            <circle cx={f(x)} cy={f(y)} r="2.2" fill="#8e2a26" />
            <circle cx={f(x - 0.7)} cy={f(y - 0.8)} r=".6" fill="#fff" opacity=".55" />
          </g>
        ))}
      </g>
      <g data-lean="8" data-sway="1.8" data-base="304" data-phase="1.4" data-period="5000">
        <Fern fern={midFern} />
      </g>

      {/* two moths, flitting round the plants */}
      <Moth cx={150} cy={214} rx={74} ry={26} period={11000} phase={0} />
      <Moth cx={1196} cy={186} rx={58} ry={30} period={9000} phase={2.4} />

      {/* motes of light: they drift on their own, and slide back with the tape on a replay */}
      {motes.map((m, i) => (
        <circle
          key={i}
          cx={f(m.x)}
          cy={f(m.y)}
          r={f(m.size)}
          fill="url(#rn-mote)"
          opacity={m.o.toFixed(2)}
          data-drift={(24 + m.depth * 90).toFixed(0)}
          data-lift={(4 + m.depth * 12).toFixed(0)}
          data-float={(3 + m.depth * 7).toFixed(1)}
          data-phase={m.ph.toFixed(2)}
        />
      ))}

      {/* the scene fades into the page on every side */}
      <rect x="-80" y="334" width="1360" height="76" fill="url(#rn-fade)" />
      <rect x="-80" y="-150" width="120" height="560" fill="url(#rn-side-l)" />
      <rect x="1160" y="-150" width="120" height="560" fill="url(#rn-side-r)" />
      <rect x="-80" y="-150" width="1360" height="80" fill="url(#rn-top)" />
    </g>
  );
}

export { TOP_FRONT, TOP_SQUASH };

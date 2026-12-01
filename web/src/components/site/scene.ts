// Small drawing helpers for the ruins around the footer stone.
// Everything is generated from a seeded number sequence, so the scene is the same on every load
// and the server and the browser draw exactly the same thing.

export type Pt = [number, number];

// a repeatable random sequence (mulberry32): the same seed always gives the same numbers
export function rng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const f = (n: number) => n.toFixed(1);
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

// a smooth curve through the points (Catmull-Rom), as a list of samples
export function spline(pts: Pt[], steps: number): Pt[] {
  const out: Pt[] = [];
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(0, i - 1)];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[Math.min(pts.length - 1, i + 2)];
    for (let s = 0; s < steps; s++) {
      const t = s / steps;
      const t2 = t * t;
      const t3 = t2 * t;
      out.push([
        0.5 * (2 * p1[0] + (p2[0] - p0[0]) * t + (2 * p0[0] - 5 * p1[0] + 4 * p2[0] - p3[0]) * t2 + (3 * p1[0] - p0[0] - 3 * p2[0] + p3[0]) * t3),
        0.5 * (2 * p1[1] + (p2[1] - p0[1]) * t + (2 * p0[1] - 5 * p1[1] + 4 * p2[1] - p3[1]) * t2 + (3 * p1[1] - p0[1] - 3 * p2[1] + p3[1]) * t3),
      ]);
    }
  }
  out.push(pts[pts.length - 1]);
  return out;
}

// a tapering ribbon along a curve, w0 wide at the start and w1 at the end: trunks, roots, branches
export function ribbon(pts: Pt[], w0: number, w1: number, steps = 8): string {
  const s = spline(pts, steps);
  const left: string[] = [];
  const right: string[] = [];
  for (let i = 0; i < s.length; i++) {
    const a = s[Math.max(0, i - 1)];
    const b = s[Math.min(s.length - 1, i + 1)];
    const tx = b[0] - a[0];
    const ty = b[1] - a[1];
    const len = Math.hypot(tx, ty) || 1;
    const w = lerp(w0, w1, i / (s.length - 1)) / 2;
    const nx = (-ty / len) * w;
    const ny = (tx / len) * w;
    left.push(`${f(s[i][0] + nx)} ${f(s[i][1] + ny)}`);
    right.push(`${f(s[i][0] - nx)} ${f(s[i][1] - ny)}`);
  }
  return `M${left.join("L")}L${right.reverse().join("L")}Z`;
}

// a leaf: a pointed lens from (x, y), `len` long at `angle` (radians), `wide` across
export function leaf(x: number, y: number, angle: number, len: number, wide: number): string {
  const ux = Math.cos(angle);
  const uy = Math.sin(angle);
  const mx = x + ux * len * 0.5;
  const my = y + uy * len * 0.5;
  const ex = x + ux * len;
  const ey = y + uy * len;
  return `M${f(x)} ${f(y)}Q${f(mx - uy * wide)} ${f(my + ux * wide)} ${f(ex)} ${f(ey)}Q${f(mx + uy * wide)} ${f(my - ux * wide)} ${f(x)} ${f(y)}Z`;
}

// blades of grass along a ground line, as one path
export function grass(r: () => number, x0: number, x1: number, ground: (x: number) => number, count: number, hMin: number, hMax: number): string {
  let d = "";
  for (let i = 0; i < count; i++) {
    const x = lerp(x0, x1, r());
    const base = ground(x) + r() * 4;
    const h = lerp(hMin, hMax, r() * r());
    const w = 1.1 + r() * 1.7;
    const tip = (r() - 0.5) * h * 0.9;
    d += `M${f(x - w)} ${f(base)}Q${f(x + tip * 0.15)} ${f(base - h * 0.6)} ${f(x + tip)} ${f(base - h)}Q${f(x + tip * 0.5 + w)} ${f(base - h * 0.45)} ${f(x + w)} ${f(base)}Z`;
  }
  return d;
}

// one fern frond: a curving stem with pairs of leaflets that get shorter toward the tip
export function frond(x: number, y: number, angle: number, len: number, bend: number): { leaves: string; stem: string } {
  const steps = Math.max(8, Math.round(len / 7));
  let a = angle;
  let px = x;
  let py = y;
  let leaves = "";
  let stem = `M${f(px)} ${f(py)}`;
  for (let i = 1; i <= steps; i++) {
    const t = i / steps;
    a += bend / steps;
    px += Math.cos(a) * (len / steps);
    py += Math.sin(a) * (len / steps);
    stem += `L${f(px)} ${f(py)}`;
    if (i < 2) continue;
    const size = len * 0.3 * Math.sin(Math.PI * Math.pow(t, 0.62)) + 2;
    leaves += leaf(px, py, a + 1.15, size, size * 0.2) + leaf(px, py, a - 1.15, size, size * 0.2);
  }
  return { leaves, stem };
}

// a clump of fronds fanning out from one root
export function fern(r: () => number, x: number, y: number, count: number, len: number): { leaves: string; stem: string } {
  let leaves = "";
  let stem = "";
  for (let i = 0; i < count; i++) {
    const t = count === 1 ? 0.5 : i / (count - 1);
    const angle = lerp(-2.75, -0.4, t) + (r() - 0.5) * 0.25;
    const fr = frond(x + (r() - 0.5) * 6, y, angle, len * (0.65 + r() * 0.45), (t - 0.5) * 1.5 + (r() - 0.5) * 0.4);
    leaves += fr.leaves;
    stem += fr.stem;
  }
  return { leaves, stem };
}

// a hanging vine: a thin stem that wanders down, with small leaves on alternate sides
export function vine(r: () => number, x: number, y: number, len: number): { leaves: string; stem: string } {
  const steps = Math.max(5, Math.round(len / 13));
  const phase = r() * 6;
  const sway = 3 + r() * 5;
  let leaves = "";
  let stem = "";
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const px = x + Math.sin(phase + t * 4.2) * sway * t;
    const py = y + t * len;
    stem += `${i ? "L" : "M"}${f(px)} ${f(py)}`;
    if (i === 0) continue;
    const side = i % 2 ? 1 : -1;
    const size = 6 + r() * 5;
    leaves += leaf(px, py, Math.PI / 2 + side * (0.9 + r() * 0.4), size, size * 0.42);
  }
  // the tip ends in a leaf
  leaves += leaf(x + Math.sin(phase + 4.2) * sway, y + len, Math.PI / 2, 8, 3.2);
  return { leaves, stem };
}

// a mass of leaves inside an ellipse, split into three tones for depth: [dark, mid, light]
export function leafCloud(r: () => number, cx: number, cy: number, rx: number, ry: number, count: number, size: number): [string, string, string] {
  const out: [string, string, string] = ["", "", ""];
  for (let i = 0; i < count; i++) {
    const a = r() * Math.PI * 2;
    const k = Math.sqrt(r());
    const x = cx + Math.cos(a) * rx * k;
    const y = cy + Math.sin(a) * ry * k;
    const s = size * (0.7 + r() * 0.7);
    const tone = r() < 0.38 ? 0 : r() < 0.7 ? 1 : 2;
    out[tone] += leaf(x, y, Math.PI / 2 + (r() - 0.5) * 2.2, s, s * 0.4);
  }
  return out;
}

// the trunk of a far tree, standing in the mist
export function trunk(r: () => number, x: number, w: number, top: number, bottom: number): string {
  const lean = (r() - 0.5) * 40;
  return ribbon(
    [
      [x + lean, top],
      [x + lean * 0.5 + (r() - 0.5) * 10, lerp(top, bottom, 0.4)],
      [x + (r() - 0.5) * 6, lerp(top, bottom, 0.8)],
      [x, bottom],
    ],
    w * 0.8,
    w * 1.45,
    5,
  );
}

// a smooth line through the points, as a path
export function curve(pts: Pt[]): string {
  return "M" + spline(pts, 8).map((p) => `${f(p[0])} ${f(p[1])}`).join("L");
}

// evenly spaced places along a curve, each with the direction the curve is heading there
export function along(pts: Pt[], step: number): { x: number; y: number; a: number }[] {
  const s = spline(pts, 8);
  const out: { x: number; y: number; a: number }[] = [];
  let walked = 0;
  let next = step * 0.5;
  for (let i = 1; i < s.length; i++) {
    const dx = s[i][0] - s[i - 1][0];
    const dy = s[i][1] - s[i - 1][1];
    const d = Math.hypot(dx, dy);
    while (d > 0 && walked + d >= next) {
      const t = (next - walked) / d;
      out.push({ x: s[i - 1][0] + dx * t, y: s[i - 1][1] + dy * t, a: Math.atan2(dy, dx) });
      next += step;
    }
    walked += d;
  }
  return out;
}

// a shrub: twigs fanning up from one root, each carrying pairs of leaves with a midrib.
// Leaves low on a twig tend to be in shade, the ones at the tips catch the light.
export function bush(r: () => number, x: number, y: number, spread: number, height: number, count: number) {
  const out = { twigs: "", leaves: ["", "", ""] as [string, string, string], veins: "", nodes: [] as Pt[], tips: [] as Pt[] };
  for (let i = 0; i < count; i++) {
    const t = count === 1 ? 0.5 : i / (count - 1);
    let a = -Math.PI / 2 + (t - 0.5) * spread + (r() - 0.5) * 0.3;
    const len = height * (0.55 + r() * 0.5);
    const steps = Math.max(4, Math.round(len / 9));
    const bend = (t - 0.5) * 0.8 + (r() - 0.5) * 0.5;
    let px = x + (t - 0.5) * 16;
    let py = y;
    out.twigs += `M${f(px)} ${f(py)}`;
    for (let k = 1; k <= steps; k++) {
      a += bend / steps;
      px += (Math.cos(a) * len) / steps;
      py += (Math.sin(a) * len) / steps;
      out.twigs += `L${f(px)} ${f(py)}`;
      out.nodes.push([px, py]);
      if (k === steps) out.tips.push([px, py]);
      for (const side of [1, -1]) {
        const la = a + side * (0.75 + r() * 0.5);
        const size = 8 + r() * 7;
        const tone = r() < 0.25 + 0.45 * (1 - k / steps) ? 0 : r() < 0.6 ? 1 : 2;
        out.leaves[tone] += leaf(px, py, la, size, size * 0.36);
        out.veins += `M${f(px)} ${f(py)}L${f(px + Math.cos(la) * size * 0.8)} ${f(py + Math.sin(la) * size * 0.8)}`;
      }
    }
  }
  return out;
}

// a frond with real pinnae: each one is a row of small lobes either side of its own midrib
export function frondFine(x: number, y: number, angle: number, len: number, bend: number) {
  const steps = Math.max(9, Math.round(len / 6));
  let a = angle;
  let px = x;
  let py = y;
  let lobes = "";
  let ribs = `M${f(px)} ${f(py)}`;
  const nodes: Pt[] = [];
  for (let i = 1; i <= steps; i++) {
    const t = i / steps;
    a += bend / steps;
    px += Math.cos(a) * (len / steps);
    py += Math.sin(a) * (len / steps);
    ribs += `L${f(px)} ${f(py)}`;
    nodes.push([px, py]);
    if (i < 2) continue;
    const size = len * 0.27 * Math.sin(Math.PI * Math.pow(t, 0.6)) + 1.6;
    for (const side of [1, -1]) {
      const pa = a + side * 1.0;
      const n = Math.max(2, Math.round(size / 2.4));
      ribs += `M${f(px)} ${f(py)}L${f(px + Math.cos(pa) * size)} ${f(py + Math.sin(pa) * size)}`;
      for (let j = 0; j < n; j++) {
        const u = (j + 0.5) / n;
        const lx = px + Math.cos(pa) * size * u;
        const ly = py + Math.sin(pa) * size * u;
        const ls = (size / n) * 1.35 * (1 - u * 0.5) + 0.6;
        lobes += leaf(lx, ly, pa + 0.8, ls, ls * 0.45) + leaf(lx, ly, pa - 0.8, ls, ls * 0.45);
      }
    }
  }
  return { lobes, ribs, nodes };
}

// a clump of fine fronds fanning out from one crown
export function fernFine(r: () => number, x: number, y: number, count: number, len: number) {
  let lobes = "";
  let ribs = "";
  const nodes: Pt[] = [];
  for (let i = 0; i < count; i++) {
    const t = count === 1 ? 0.5 : i / (count - 1);
    const angle = -2.75 + t * 2.35 + (r() - 0.5) * 0.25;
    const fr = frondFine(x + (r() - 0.5) * 6, y, angle, len * (0.65 + r() * 0.45), (t - 0.5) * 1.5 + (r() - 0.5) * 0.4);
    lobes += fr.lobes;
    ribs += fr.ribs;
    nodes.push(...fr.nodes);
  }
  return { lobes, ribs, nodes };
}

// a young frond still coiled at the tip (a fiddlehead): a stem, then a tightening spiral
export function fiddlehead(x: number, y: number, h: number, dir: 1 | -1): string {
  const top: Pt = [x + dir * 3, y - h];
  const R = h * 0.17;
  const c: Pt = [top[0] + dir * R, top[1]];
  let d = `M${f(x)} ${f(y)}Q${f(x - dir * 2)} ${f(y - h * 0.6)} ${f(top[0])} ${f(top[1])}`;
  for (let i = 1; i <= 40; i++) {
    const th = (i / 40) * Math.PI * 3.2;
    const rr = R * Math.exp(-0.32 * th);
    const ang = Math.PI + th;
    d += `L${f(c[0] + dir * Math.cos(ang) * rr)} ${f(c[1] + Math.sin(ang) * rr)}`;
  }
  return d;
}

// an orb web strung between real anchor points: a frame through the anchors, spokes from the hub
// out to the frame, and the capture thread spiralling out across the spokes
export function orbWeb(r: () => number, hub: Pt, anchors: Pt[], spokes: number, rings: number) {
  const A = anchors.slice().sort((p, q) => Math.atan2(p[1] - hub[1], p[0] - hub[0]) - Math.atan2(q[1] - hub[1], q[0] - hub[0]));
  const frame = `M${A.map((p) => `${f(p[0])} ${f(p[1])}`).join("L")}Z`;
  const ends: Pt[] = [];
  for (let i = 0; i < spokes; i++) {
    const a = (i / spokes) * Math.PI * 2 + (r() - 0.5) * 0.12;
    const dx = Math.cos(a);
    const dy = Math.sin(a);
    let best = Infinity;
    for (let j = 0; j < A.length; j++) {
      const p = A[j];
      const q = A[(j + 1) % A.length];
      const ex = q[0] - p[0];
      const ey = q[1] - p[1];
      const den = dx * ey - dy * ex;
      if (Math.abs(den) < 1e-9) continue;
      const wx = p[0] - hub[0];
      const wy = p[1] - hub[1];
      const t = (wx * ey - wy * ex) / den;
      const u = (wx * dy - wy * dx) / den;
      if (t > 0 && u >= 0 && u <= 1) best = Math.min(best, t);
    }
    if (best < Infinity) ends.push([hub[0] + dx * best, hub[1] + dy * best]);
  }
  const radii = ends.map((e) => `M${f(hub[0])} ${f(hub[1])}L${f(e[0])} ${f(e[1])}`).join("");
  let spiral = "";
  const drops: Pt[] = [];
  const total = rings * ends.length;
  for (let k = 0; k <= total; k++) {
    const e = ends[k % ends.length];
    const fr = 0.16 + (0.8 * k) / total;
    const pt: Pt = [hub[0] + (e[0] - hub[0]) * fr, hub[1] + (e[1] - hub[1]) * fr];
    spiral += `${k ? "L" : "M"}${f(pt[0])} ${f(pt[1])}`;
    if (r() < 0.12) drops.push(pt);
  }
  return { frame, radii, spiral, drops };
}

// a leaf lying flat on the ground, seen at a low angle: its depth is squashed by k
export function leafFlat(x: number, y: number, a: number, len: number, wide: number, k: number): { blade: string; rib: string } {
  const c = Math.cos(a);
  const n = Math.sin(a);
  const P = (u: number, v: number) => `${f(x + u * c - v * n)} ${f(y + (u * n + v * c) * k)}`;
  return {
    blade: `M${P(0, 0)}Q${P(len * 0.5, wide)} ${P(len, 0)}Q${P(len * 0.5, -wide)} ${P(0, 0)}Z`,
    rib: `M${P(-len * 0.12, 0)}L${P(len * 0.92, 0)}`,
  };
}

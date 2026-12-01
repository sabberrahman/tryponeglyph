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
function spline(pts: Pt[], steps: number): Pt[] {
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

import { HEX_DISTRICTS, HEX_VIEW } from "@/content/hexbin";
import { ACCORD } from "@/content/districts";
import { HexHover } from "@/components/hero/HexHover";

// Bangladesh as a board seen from the south: a stone slab in the country's real outline, and on it one
// small hexagonal pillar per cell, as tall as its district's count of garment factories on the Accord
// list (square root, so Gazipur's 783 doesn't flatten the rest). Drawn on the server as plain SVG, back
// rows first so nearer pillars cover farther ones; hover is a small client script (HexHover).

const K = 0.74; // the board leans away from us: every y is squashed to 74%
const W = 0.1; // half a hexagon's width
const R = 0.12 * K; // centre to top vertex, after the squash
const SLAB = 0.11; // the slab's thickness
const TALLEST = 0.95; // Gazipur's pillar height, in map units

const TIERS = [
  { max: 0, top: "#e2e1dc", left: "#cfcec8", right: "#bdbcb5" },
  { max: 9, top: "#f8dccb", left: "#e9c3ab", right: "#dbae93" },
  { max: 49, top: "#f5b994", left: "#e39e75", right: "#d2895f" },
  { max: 199, top: "#f09162", left: "#dc7746", right: "#c96535" },
  { max: 499, top: "#ea6a33", left: "#d1531f", right: "#b94615" },
  { max: Infinity, top: "#d24813", left: "#b23a0b", right: "#982f07" },
];
const tier = (n: number) => TIERS.find((t) => n <= t.max)!;
const MAX = Math.max(...HEX_DISTRICTS.map((d) => d.factories));
const height = (n: number) => 0.035 + (TALLEST - 0.035) * Math.sqrt(n / MAX);
const f = (n: number) => +n.toFixed(3);

type Cell = { x: number; y: number; d: string; n: number };

// each district's hexes are stored as one path of "M<top vertex>l…z" pieces; the centre sits 0.12 below
const cells: Cell[] = HEX_DISTRICTS.flatMap((d) =>
  [...d.hexes.matchAll(/M(-?[\d.]+) (-?[\d.]+)/g)].map((m) => ({ x: +m[1], y: (+m[2] + 0.12) * K, d: d.name, n: d.factories })),
);

// rows, back to front; inside a row, one group per district so hover can find it
const rows = new Map<number, Map<string, Cell[]>>();
for (const c of cells) {
  const key = f(c.y);
  if (!rows.has(key)) rows.set(key, new Map());
  const row = rows.get(key)!;
  if (!row.has(c.d)) row.set(c.d, []);
  row.get(c.d)!.push(c);
}
const ROWS = [...rows.entries()].sort((a, b) => a[0] - b[0]);
const Y0 = ROWS[0][0];
const Y1 = ROWS[ROWS.length - 1][0];

function pillars(cs: Cell[], h: number) {
  let top = "", left = "", right = "";
  for (const { x, y } of cs) {
    const t = y - h; // the top face's centre
    top += `M${f(x)} ${f(t - R)}l${W} ${f(R / 2)}v${f(R)}l-${W} ${f(R / 2)}l-${W} ${f(-R / 2)}v${f(-R)}z`;
    left += `M${f(x - W)} ${f(t + R / 2)}l${W} ${f(R / 2)}v${f(h)}l-${W} ${f(-R / 2)}z`;
    right += `M${f(x)} ${f(t + R)}l${W} ${f(-R / 2)}v${f(h)}l-${W} ${f(R / 2)}z`;
  }
  return { top, left, right };
}

// the four biggest belts get a label on a stem; side and stem length are placed by eye
const LABELS: { name: string; dx: number; dy: number }[] = [
  { name: "Gazipur", dx: -1.1, dy: -0.75 },
  { name: "Dhaka", dx: -1.55, dy: -0.05 },
  { name: "Narayanganj", dx: 1.0, dy: -0.25 },
  { name: "Chattogram", dx: -1.0, dy: -0.15 },
];

const VIEW = {
  x: HEX_VIEW.x - 0.2,
  y: HEX_VIEW.y * K - 0.5,
  w: HEX_VIEW.w + 0.4,
  h: HEX_VIEW.h * K + 0.9,
};

export function HexMap() {
  const labels = LABELS.map((l) => {
    const d = HEX_DISTRICTS.find((x) => x.name === l.name)!;
    const own = cells.filter((c) => c.d === l.name);
    // anchor on the district's cell nearest its centre, at the top of the pillar
    const a = own.reduce((b, c) => (Math.hypot(c.x - d.centre[0], c.y - d.centre[1] * K) < Math.hypot(b.x - d.centre[0], b.y - d.centre[1] * K) ? c : b));
    return { ...l, n: d.factories, ax: a.x, ay: a.y - height(d.factories) };
  });

  return (
    <HexHover>
      <svg
        viewBox={`${VIEW.x} ${VIEW.y} ${VIEW.w} ${VIEW.h}`}
        className="hexmap block h-auto w-full"
        role="img"
        aria-label={`Bangladesh as a board of small hexagonal pillars, each as tall as its district's count of garment factories on the Accord list (${ACCORD.total.toLocaleString("en-US")} in all). Gazipur (783), Dhaka (497), Narayanganj (204) and Chattogram (153) stand tallest.`}
      >
        <defs>
          <g id="bd-shape" transform={`scale(1 ${K})`}>
            {HEX_DISTRICTS.map((d) => (
              <path key={d.name} d={d.outline} />
            ))}
          </g>
          <filter id="hx-soft" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation=".12" />
          </filter>
          <linearGradient id="hx-slab-top" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#f6f5f1" />
            <stop offset="1" stopColor="#e9e8e3" />
          </linearGradient>
        </defs>

        {/* the slab: a soft shadow, its cut edge (the shape stacked downwards), then its top */}
        <g className="hx-slab">
          <use href="#bd-shape" fill="#141413" opacity=".16" filter="url(#hx-soft)" transform={`translate(.1 ${SLAB + 0.16})`} />
          {[1, 0.75, 0.5, 0.25].map((s) => (
            <use key={s} href="#bd-shape" fill={s === 1 ? "#a9a8a1" : "#bebdb6"} stroke={s === 1 ? "#a9a8a1" : "#bebdb6"} strokeWidth=".05" strokeLinejoin="round" transform={`translate(0 ${f(SLAB * s)})`} />
          ))}
          <use href="#bd-shape" fill="url(#hx-slab-top)" stroke="#fbfaf7" strokeWidth=".035" strokeLinejoin="round" />
        </g>

        {/* the belts breathe: a slow ring on the slab around each labelled district */}
        {labels.map((l, i) => (
          <ellipse key={l.name} className="hx-ping" cx={l.ax} cy={l.ay + height(l.n)} rx=".5" ry={0.5 * K} style={{ animationDelay: `${2 + i * 0.7}s` }} />
        ))}

        {/* the pillars, back row first */}
        <g className="hx-board">
        {ROWS.map(([y, row]) => (
          <g key={y} className="hx-row" style={{ animationDelay: `${f(0.1 + ((y - Y0) / (Y1 - Y0)) * 0.9)}s` }}>
            {[...row.entries()].map(([name, cs]) => {
              const c = tier(cs[0].n);
              const p = pillars(cs, height(cs[0].n));
              return (
                <g key={name} data-d={name} data-n={cs[0].n}>
                  <path d={p.left} fill={c.left} />
                  <path d={p.right} fill={c.right} />
                  <path d={p.top} fill={c.top} />
                </g>
              );
            })}
          </g>
        ))}
        </g>

        {/* the lifted district goes here, above everything (filled by HexHover) */}
        <g className="hx-lift" />

        {/* labels on stems */}
        {labels.map((l, i) => {
          const x = l.ax + l.dx;
          const y = l.ay + l.dy - 0.37;
          const text = `${l.name} ${l.n}`;
          const w = text.length * 0.13 + 0.32;
          const left = l.dx < 0;
          return (
            <g key={l.name} className="hx-label" style={{ animationDelay: `${1.2 + i * 0.12}s` }}>
              <path d={`M${f(l.ax)} ${f(l.ay)}V${f(y)}H${f(x)}`} fill="none" stroke="#141413" strokeWidth=".018" opacity=".55" />
              <circle cx={l.ax} cy={l.ay} r=".045" fill="#141413" />
              <g transform={`translate(${f(left ? x - w : x)} ${f(y - 0.18)})`}>
                <rect width={f(w)} height=".36" rx=".18" fill="#141413" />
                <text x=".16" y=".25" className="hx-label-text">
                  <tspan fill="#fff">{l.name}</tspan>
                  <tspan fill="#f4b18c" dx=".1">{l.n}</tspan>
                </text>
              </g>
            </g>
          );
        })}
      </svg>
    </HexHover>
  );
}

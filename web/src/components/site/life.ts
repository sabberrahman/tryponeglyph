import type { TapeFrame } from "@/components/moody/engine";

// Everything alive around the footer stone runs on one clock, and that clock is the tape:
// at rest it runs forward, when the stone is tapped time stops for a moment, then it runs
// backwards (the ants walk back the way they came, the wind blows backwards), crawls through the
// past, and fast-forwards home. Updated at most 30 times a second, and only while on screen.

const STEP = 1000 / 30;
const FREEZE = 0.09; // the first part of a replay, when time stands still
const TOP_FRONT = 55; // the stone's top face ends here; above it, things lie on a face seen edge-on
const TOP_SQUASH = 0.34;

const mod = (a: number, n: number) => ((a % n) + n) % n;
const num = (el: Element, name: string, fallback = 0) => {
  const v = el.getAttribute(name);
  return v === null ? fallback : Number(v);
};

export function makeLife(root: HTMLElement): (f: TapeFrame) => void {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const all = (sel: string) => Array.from(root.querySelectorAll(sel));
  const last = new WeakMap<Element, string>();
  const put = (el: Element | null, value: string, name = "transform") => {
    if (!el) return;
    const key = `${name}=${value}`;
    if (last.get(el) === key && name === "transform") return;
    last.set(el, key);
    el.setAttribute(name, value);
  };

  // ants: each walks its trail at its own pace; legs swap every couple of units walked
  const walkers = all("[data-walk]").flatMap((n) => {
    const path = root.querySelector(n.getAttribute("data-walk") ?? "") as SVGPathElement | null;
    if (!path) return [];
    const len = path.getTotalLength();
    return [
      {
        n,
        path,
        len,
        s: num(n, "data-offset") * len,
        speed: num(n, "data-speed", 16),
        carry: num(n, "data-carry", 2),
        poses: Array.from(n.querySelectorAll(".pose")),
        legA: n.querySelector(".legA"),
        legB: n.querySelector(".legB"),
        crumb: n.querySelector(".crumb"),
        step: -1,
        carrying: -1,
      },
    ];
  });

  // plants: they bend from their roots, with the wind and, on a replay, away from the stone
  const plants = all("[data-lean],[data-sway]").map((n) => ({
    n,
    lean: num(n, "data-lean"),
    sway: num(n, "data-sway"),
    base: num(n, "data-base"),
    phase: num(n, "data-phase"),
    period: num(n, "data-period", 5000),
  }));

  // motes of light: they float, and slide back with the tape
  const motes = all("[data-drift]").map((n) => ({
    n,
    drift: num(n, "data-drift"),
    lift: num(n, "data-lift"),
    float: num(n, "data-float"),
    phase: num(n, "data-phase"),
  }));

  // moths: a figure-of-eight round the plants, wings beating about seven times a second
  const moths = all("[data-moth]").map((n) => ({
    n,
    wings: n.querySelector(".wings"),
    cx: num(n, "data-cx"),
    cy: num(n, "data-cy"),
    rx: num(n, "data-rx"),
    ry: num(n, "data-ry"),
    period: num(n, "data-period", 9000),
    phase: num(n, "data-phase"),
  }));

  let clock = 0; // ms of life lived, which runs backwards on a rewind
  let acc = STEP;

  function place(w: (typeof walkers)[number]) {
    const pt = w.path.getPointAtLength(w.s);
    const ahead = w.path.getPointAtLength(mod(w.s + 1.5, w.len));
    const angle = (Math.atan2(ahead.y - pt.y, ahead.x - pt.x) * 180) / Math.PI;
    // on the top face we see the ant edge-on, so its width shrinks; it blends in over the edge
    const k = pt.y >= TOP_FRONT ? 1 : Math.max(TOP_SQUASH, 1 - ((TOP_FRONT - pt.y) / 6) * (1 - TOP_SQUASH));
    put(w.n, `translate(${pt.x.toFixed(1)} ${pt.y.toFixed(1)})`);
    const pose = `scale(1 ${k.toFixed(2)}) rotate(${angle.toFixed(1)})`;
    for (const p of w.poses) put(p, pose);
    const step = Math.floor(w.s / 1.8) % 2;
    if (step !== w.step) {
      w.step = step;
      w.legA?.setAttribute("opacity", step ? "0" : "1");
      w.legB?.setAttribute("opacity", step ? "1" : "0");
    }
    // on the way home (the second half of the loop) it carries a piece of the leaf
    const carrying = w.s / w.len > w.carry ? 1 : 0;
    if (carrying !== w.carrying) {
      w.carrying = carrying;
      w.crumb?.setAttribute("opacity", String(carrying));
    }
  }

  function draw(back: number) {
    const t = clock / 1000;
    for (const pl of plants) {
      const wind = reduce ? 0 : pl.sway * (Math.sin((2 * Math.PI * clock) / pl.period + pl.phase) + 0.35 * Math.sin((2 * Math.PI * clock) / (pl.period * 0.43) + pl.phase * 1.7));
      const skew = -back * pl.lean + wind;
      put(pl.n, `translate(0 ${pl.base}) skewX(${skew.toFixed(2)}) translate(0 ${-pl.base})`);
    }
    for (const m of motes) {
      const fx = reduce ? 0 : m.float * Math.sin(t / 2.6 + m.phase);
      const fy = reduce ? 0 : m.float * 0.7 * Math.cos(t / 3.4 + m.phase * 1.3);
      put(m.n, `translate(${(back * m.drift + fx).toFixed(1)} ${(back * m.lift + fy).toFixed(1)})`);
    }
    for (const m of moths) {
      const th = (2 * Math.PI * clock) / m.period + m.phase;
      const x = m.cx + m.rx * Math.sin(th) + 6 * Math.sin(3.1 * th);
      const y = m.cy + m.ry * Math.sin(2 * th) + 4 * Math.cos(4.3 * th);
      const heading = Math.cos(th) + 0.3 * Math.cos(3.1 * th);
      const face = heading >= 0 ? 1 : -1;
      put(m.n, `translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${face} 1)`);
      const beat = reduce ? 1 : 0.22 + 0.78 * Math.abs(Math.sin(clock * 0.022));
      put(m.wings, `scale(1 ${beat.toFixed(2)})`);
    }
  }

  for (const w of walkers) place(w);
  draw(0);

  return ({ dt, tape, back, p }) => {
    if (reduce) {
      draw(back);
      return;
    }
    acc += dt;
    if (acc < STEP) return;
    const step = acc;
    acc = 0;
    // time stands still for a moment when the stone is tapped
    const rate = p >= 0 && p < FREEZE ? 0 : tape;
    clock += step * rate;
    for (const w of walkers) {
      w.s = mod(w.s + (w.speed * step * rate) / 1000, w.len);
      place(w);
    }
    draw(back);
  };
}

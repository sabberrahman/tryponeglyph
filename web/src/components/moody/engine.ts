// Moody at rest is still: the forehead timer keeps the time and the lens eyes follow you.
// A tap replays: the timer rewinds to 00:03:28, plays a few seconds there,
// then fast-forwards back to now, under VHS static. On the stone, the seal turns
// back, the glyphs light up from right to left, and the cracks flare.

const K = {
  REPLAY: 4200, // ms for the whole replay
  REW_END: 0.38, // rewind runs until here
  PLAY_END: 0.74, // playback runs until here, then fast-forward
  TARGET: 3 * 60 + 28, // the moment it rewinds to, in seconds
  PLAY_SPEED: 8, // how fast the timer runs during playback
  MIN_REWIND: 600, // never rewind less than ten minutes
  STREAK_V: 1.5,
  SEAL_TURN: 540, // degrees the seal turns back
};

const SEGMENTS: Record<string, string> = {
  "0": "abcdef", "1": "bc", "2": "abged", "3": "abgcd", "4": "fgbc",
  "5": "afgcd", "6": "afgedc", "7": "abc", "8": "abcdefg", "9": "abcdfg",
};
const SEGMENT_ORDER = "abcdefg";
const EYE_CENTRES: ReadonlyArray<readonly [number, number]> = [[172, 207], [292, 196]];

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const mod = (a: number, n: number) => ((a % n) + n) % n;

function secondsNow() {
  const d = new Date();
  return d.getHours() * 3600 + d.getMinutes() * 60 + d.getSeconds() + d.getMilliseconds() / 1000;
}

function hhmmss(t: number) {
  const s = mod(Math.floor(t), 86400);
  const p = (n: number) => String(n).padStart(2, "0");
  return p(Math.floor(s / 3600)) + p(Math.floor(s / 60) % 60) + p(s % 60);
}

// what a figure's surroundings are told every frame: how fast and which way the tape runs
// (1 at rest, below zero while it rewinds), how far back it has gone (0 to -1), and the replay's progress
export type TapeFrame = { now: number; dt: number; tape: number; back: number; p: number };

// options: onFrame is told the tape every frame; replay: false makes a tap do nothing (the small
// header copy is a link); reach scales how far the lens eyes can turn (a small copy needs more)
export type MoodyOptions = { onFrame?: (f: TapeFrame) => void; replay?: boolean; reach?: number; listen?: boolean };
// listen: this copy's timer answers Moody's voice, rewinding to the date of the line being said

export function mountMoody(button: HTMLElement, opts: MoodyOptions = {}): () => void {
  const svg = button.querySelector("svg");
  if (!svg) return () => {};

  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  // a figure may be drawn in several stacked layers, so look through the whole button
  const one = (sel: string) => button.querySelector(sel);
  const all = (sel: string) => Array.from(button.querySelectorAll(sel));

  // only touch the DOM when a value really changes
  const last = new WeakMap<Element, Map<string, string>>();
  const set = (el: Element | null, name: string, value: string) => {
    if (!el) return;
    let m = last.get(el);
    if (!m) last.set(el, (m = new Map()));
    if (m.get(name) === value) return;
    m.set(name, value);
    el.setAttribute(name, value);
  };

  const digits = all(".digits > g")
    .map((g) => Array.from(g.querySelectorAll("polygon")))
    .filter((segs) => segs.length === 7)
    .map((segs) => ({ segs, shown: "" }));

  const streakGroup = one(".streaks");
  const streaks = all(".streaks rect").map((r, i) => ({
    r,
    y: Number(r.getAttribute("y")),
    h: Number(r.getAttribute("height")),
    v: 0.6 + ((i * 37) % 80) / 100,
  }));

  const eyes = [...all(".eyes > g"), ...all(".eyesGlow > g")].map((g, i) => ({
    g,
    c: EYE_CENTRES[i % 2],
  }));

  // lens eyes: each iris follows the pointer; on a replay it tightens and its ring turns with the tape
  const lenses = all("circle[stroke-dasharray]").flatMap((ring) => {
    const iris = ring.parentElement;
    const socket = iris?.parentElement;
    const glow = iris?.querySelector("circle");
    if (!iris || !socket || !glow) return [];
    const r = Number(glow.getAttribute("r")) / 0.7;
    return [{ ring, iris, socket: socket as unknown as SVGGraphicsElement, reach: r * 0.24 * (opts.reach ?? 1), ox: 0, oy: 0, turn: 0 }];
  });
  const pointer = { x: 0, y: 0, on: false };
  const onMove = (e: PointerEvent) => {
    pointer.x = e.clientX;
    pointer.y = e.clientY;
    pointer.on = true;
  };
  const onOut = (e: MouseEvent) => {
    if (!e.relatedTarget) pointer.on = false;
  };
  window.addEventListener("pointermove", onMove);
  document.addEventListener("mouseout", onOut);

  // a glyph's place along the stone, 0 at the left and 1 at the right (Moody's block counts nine columns)
  const glyphs = all(".gl").map((n) => ({
    n,
    x: n.hasAttribute("data-x") ? Number(n.getAttribute("data-x")) : Number(n.getAttribute("data-c")) / 8,
  }));
  const seal = one(".sealSpin");
  const sealCentre = `${seal?.getAttribute("data-cx") ?? "152"} ${seal?.getAttribute("data-cy") ?? "476"}`;
  const cracks = all(".crackGlow");
  const char = one(".char");
  const turbulence = one(".vt");
  const displace = one(".vd");
  const halo = one(".halo");
  const scan = one(".scan");
  const band = one(".band");
  const lcdGlow = one(".lcdGlow");
  const vhsId = one('filter[id^="vhs"]')?.id ?? "vhs";

  let replayAt = -1;
  let from = 0;
  let span = 0;
  let playEnd = 0;
  let hover = 0;
  let hoverTarget = 0;
  let lastSeed = -1;

  // the colons: hiding the top dot of each turns HH:MM:SS into a date, DD.MM.YY
  const colonTops = all(".digits > g").flatMap((g) => {
    const dots = g.querySelectorAll("rect");
    return dots.length === 2 ? [dots[0]] : [];
  });
  let stamp: { digits: string; start: number; until: number } | null = null;
  const onStamp = (e: Event) => {
    const d = (e as CustomEvent<{ digits: string | null; ms: number }>).detail;
    const now = performance.now();
    stamp = d.digits ? { digits: d.digits, start: now, until: now + d.ms } : null;
  };
  if (opts.listen) window.addEventListener("moody:stamp", onStamp);

  const setClock = (str: string) => {
    for (let i = 0; i < digits.length; i++) {
      const d = digits[i];
      const ch = str[i];
      if (d.shown === ch) continue;
      d.shown = ch;
      d.segs.forEach((seg, k) => seg.setAttribute("fill-opacity", SEGMENTS[ch].includes(SEGMENT_ORDER[k]) ? "0.95" : "0.12"));
    }
  };

  const onClick = () => {
    if (replayAt >= 0) return;
    replayAt = performance.now();
    from = secondsNow();
    span = mod(from - K.TARGET, 86400);
    if (span < K.MIN_REWIND) span += 86400;
    playEnd = K.TARGET + ((K.PLAY_END - K.REW_END) * K.REPLAY * K.PLAY_SPEED) / 1000;
    if (!reduce) char?.setAttribute("filter", `url(#${vhsId})`);
  };
  const onEnter = () => (hoverTarget = 1);
  const onLeave = () => (hoverTarget = 0);
  if (opts.replay !== false) button.addEventListener("click", onClick);
  button.addEventListener("pointerenter", onEnter);
  button.addEventListener("pointerleave", onLeave);

  // how lit a glyph is when the replay's "read head" is at `pos` (0 left, 1 right)
  const head = (pos: number, x: number) => Math.max(0, 1 - Math.abs(x - pos) * 4.5);

  function tick(now: number, dt: number) {
    hover += (hoverTarget - hover) * (1 - Math.exp(-dt / 120));

    let p = -1;
    if (replayAt >= 0) {
      p = (now - replayAt) / K.REPLAY;
      if (p >= 1) {
        p = -1;
        replayAt = -1;
        char?.removeAttribute("filter");
      }
    }

    const live = secondsNow();
    let t = live;
    let jitter = 0;
    let flow = 0;
    let pulse = 0;
    let k = 0;
    if (p >= 0) {
      if (p < K.REW_END) {
        k = p / K.REW_END;
        t = from - span * ease(k);
        jitter = 10 * clamp01(k / 0.15);
        flow = -1;
      } else if (p < K.PLAY_END) {
        t = K.TARGET + ((p - K.REW_END) * K.REPLAY * K.PLAY_SPEED) / 1000;
        jitter = 2.5;
        flow = -0.12;
        pulse = Math.abs(Math.sin(((now - replayAt) / 1000) * Math.PI * 7));
      } else {
        k = (p - K.PLAY_END) / (1 - K.PLAY_END);
        t = playEnd + mod(live - playEnd, 86400) * ease(k);
        jitter = 8 * (1 - k);
        flow = 1;
      }
      if (reduce) {
        t = p < K.PLAY_END ? K.TARGET : live;
        jitter = 0;
        flow = 0;
        pulse = 0;
      }
    }
    // a dated line: the timer spins back fast, then holds the date while Moody speaks
    let shown = hhmmss(t);
    let isDate = false;
    if (stamp && p < 0) {
      const age = now - stamp.start;
      if (now > stamp.until) stamp = null;
      else if (age < 520 && !reduce) shown = hhmmss(live - Math.pow(age / 520, 2) * 86400 * 3);
      else {
        shown = stamp.digits;
        isDate = true;
      }
    }
    setClock(shown);
    for (const c of colonTops) set(c, "opacity", isDate ? "0" : "1");

    const on = p >= 0 ? Math.sin(Math.PI * p) : 0;
    const moving = p >= 0 && !reduce;

    if (moving) {
      set(displace, "scale", jitter.toFixed(2));
      const seed = Math.floor(now / 50);
      if (seed !== lastSeed) {
        lastSeed = seed;
        set(turbulence, "seed", String(seed % 997));
      }
      for (const s of streaks) {
        s.y += flow * s.v * K.STREAK_V * dt * (0.3 + on);
        if (s.y + s.h < -10) s.y += 640;
        if (s.y > 560) s.y -= 640;
        set(s.r, "y", s.y.toFixed(1));
      }
      const by = flow >= 0 ? -40 + mod(p * 2.6, 1) * 590 : 550 - mod(p * 2.6, 1) * 590;
      set(band, "y", by.toFixed(1));
      set(band, "opacity", (0.5 * on).toFixed(3));
    } else {
      set(displace, "scale", "0");
      set(band, "opacity", "0");
    }

    const s = (1 + 0.045 * pulse).toFixed(4);
    for (const e of eyes) {
      const [cx, cy] = e.c;
      set(e.g, "transform", `translate(${cx} ${cy}) scale(${s}) translate(${-cx} ${-cy})`);
    }

    const follow = 1 - Math.exp(-dt / 140);
    const spin = !moving ? 0 : p < K.REW_END ? -1 : p < K.PLAY_END ? 0.22 : 1;
    for (const l of lenses) {
      let tx = 0;
      let ty = 0;
      const m = pointer.on && !reduce ? l.socket.getScreenCTM() : null;
      if (m) {
        const dx = pointer.x - m.e;
        const dy = pointer.y - m.f;
        const d = Math.hypot(dx, dy) || 1;
        const f = (Math.min(1, d / 160) * l.reach) / d;
        tx = dx * f;
        ty = dy * f;
      }
      l.ox += (tx - l.ox) * follow;
      l.oy += (ty - l.oy) * follow;
      l.turn += spin * dt * (0.2 + 0.8 * on);
      set(l.iris, "transform", `translate(${l.ox.toFixed(1)} ${l.oy.toFixed(1)}) scale(${(1 - 0.14 * pulse).toFixed(3)})`);
      set(l.ring, "transform", `rotate(${l.turn.toFixed(1)})`);
    }

    set(halo, "opacity", (0.78 + 0.22 * on + 0.08 * hover).toFixed(3));
    set(streakGroup, "opacity", (0.6 + 0.4 * on + 0.1 * hover).toFixed(3));
    set(scan, "opacity", (0.025 + 0.22 * on).toFixed(3));
    set(lcdGlow, "opacity", (0.4 + 0.25 * hover + 0.35 * on).toFixed(3));

    // the stone answers the replay
    for (const g of glyphs) {
      let v = 0.78;
      if (moving) {
        if (p < K.REW_END) v = 0.25 + 0.75 * head(1 - k, g.x);
        else if (p < K.PLAY_END) v = 0.82 + 0.18 * Math.sin(((now - replayAt) / 1000) * Math.PI * 7);
        else v = Math.max(0.78, head(k, g.x));
      }
      set(g.n, "opacity", v.toFixed(2));
    }
    let turn = 0;
    if (moving) {
      if (p < K.REW_END) turn = -K.SEAL_TURN * ease(k);
      else if (p < K.PLAY_END) turn = -K.SEAL_TURN;
      else turn = -K.SEAL_TURN + K.SEAL_TURN * ease(k);
    }
    set(seal, "transform", `rotate(${turn.toFixed(1)} ${sealCentre})`);
    const crackGlow = (moving ? 0.45 + 0.55 * on : 0.45).toFixed(2);
    for (const c of cracks) set(c, "opacity", crackGlow);

    // how far back the tape has run, 0 at rest and -1 at the far end of the rewind, and how fast it runs now
    const back = turn / K.SEAL_TURN;
    const tape = !moving ? 1 : p < K.REW_END ? -(1 + 9 * on) : p < K.PLAY_END ? 0.45 : 1 + 9 * on;
    opts.onFrame?.({ now, dt, tape, back, p });
  }

  // nothing runs while the figure is off screen
  let visible = true;
  const seen = new IntersectionObserver(([e]) => (visible = e.isIntersecting), { rootMargin: "120px" });
  seen.observe(button);

  let raf = 0;
  let prev = performance.now();
  const frame = (now: number) => {
    const dt = Math.min(64, now - prev);
    prev = now;
    if (visible) tick(now, dt);
    raf = requestAnimationFrame(frame);
  };
  tick(prev, 16);
  raf = requestAnimationFrame(frame);

  return () => {
    cancelAnimationFrame(raf);
    seen.disconnect();
    window.removeEventListener("moody:stamp", onStamp);
    window.removeEventListener("pointermove", onMove);
    document.removeEventListener("mouseout", onOut);
    button.removeEventListener("click", onClick);
    button.removeEventListener("pointerenter", onEnter);
    button.removeEventListener("pointerleave", onLeave);
  };
}

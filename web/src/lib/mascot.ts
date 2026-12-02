"use client";

// One engine for the mascot on the page:
// one pointer listener, one requestAnimationFrame loop, off-screen instances paused,
// transforms written straight to the DOM (no React state per frame). Nothing random.

const EASE = "cubic-bezier(.2,.8,.2,1)";
const EYES = { x: 236, y: 224 }; // where the eyes sit at rest (a small look to the left)
const CENTRE = 20; // offset that puts the eyes in the middle of the face
const REACH = { x: 22, y: 12 }; // furthest the eyes travel from the middle
const NEAR = 180; // px; a closer pointer pulls the eyes less
const TAU = 140; // ms; eyes ease to the target, no overshoot
export const BLINK_EVERY = 4800;
export const IDLE_AFTER = 9000;
export const HAPPY_FOR = 1400;
export const SAY_FOR = 2600;

type Inst = { svg: SVGSVGElement; look: SVGGElement; visible: boolean; pos: { x: number; y: number }; rect: DOMRect | null };

const insts = new Set<Inst>();
const byEl = new WeakMap<Element, Inst>();
let ptr: { x: number; y: number } | null = null;
let sleepy = false;
let started = false;
let reduce = false;
let raf = 0;
let prev = 0;
let blinkN = 0;
let idleT = 0;
let io: IntersectionObserver | null = null;

function blinkSvg(svg: SVGSVGElement) {
  if (reduce || sleepy || svg.classList.contains("is-happy")) return;
  svg.querySelectorAll<SVGGElement>(".mm-blink").forEach((b) =>
    b.animate([{ transform: "scaleY(1)" }, { transform: "scaleY(.08)", offset: 0.45 }, { transform: "scaleY(1)" }], { duration: 200, easing: EASE }),
  );
}
function blinkAll() {
  insts.forEach((i) => i.visible && blinkSvg(i.svg));
}

function sleep() {
  sleepy = true;
  insts.forEach((i) => i.svg.classList.add("is-sleepy"));
  kick();
}
function activity() {
  window.clearTimeout(idleT);
  idleT = window.setTimeout(sleep, IDLE_AFTER);
  if (sleepy) {
    sleepy = false;
    react("wake");
    insts.forEach((i) => i.svg.classList.remove("is-sleepy"));
    window.setTimeout(blinkAll, 240);
  }
  kick();
}

function target(i: Inst) {
  if (sleepy) return { x: 0, y: 5 };
  if (!ptr || !i.rect) return { x: 0, y: 0 };
  const r = i.rect;
  const k = r.width / 512;
  const vx = ptr.x - (r.left + (EYES.x + CENTRE) * k);
  const vy = ptr.y - (r.top + EYES.y * k);
  const d = Math.hypot(vx, vy) || 1;
  const s = 1 - Math.exp(-d / NEAR);
  return { x: CENTRE + (vx / d) * REACH.x * s, y: (vy / d) * REACH.y * s };
}

function kick() {
  if (reduce || raf) return;
  prev = performance.now();
  raf = requestAnimationFrame(frame);
}

function frame(now: number) {
  raf = 0;
  const dt = Math.min(64, now - prev);
  prev = now;
  const a = 1 - Math.exp(-dt / TAU);
  const vis: Inst[] = [];
  insts.forEach((i) => i.visible && vis.push(i));
  vis.forEach((i) => (i.rect = i.svg.getBoundingClientRect())); // read everything first…
  let moving = false;
  vis.forEach((i) => {
    // …then write
    const t = target(i);
    i.pos.x += (t.x - i.pos.x) * a;
    i.pos.y += (t.y - i.pos.y) * a;
    if (Math.abs(t.x - i.pos.x) > 0.05 || Math.abs(t.y - i.pos.y) > 0.05) moving = true;
    i.look.setAttribute("transform", `translate(${i.pos.x.toFixed(2)} ${i.pos.y.toFixed(2)})`);
  });
  if (moving) raf = requestAnimationFrame(frame); // settles, then sleeps until the next move
}

function start() {
  if (started || typeof window === "undefined") return;
  started = true;
  reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  io = new IntersectionObserver((entries) =>
    entries.forEach((e) => {
      const i = byEl.get(e.target);
      if (i) i.visible = e.isIntersecting;
    }),
  );
  if (reduce) return; // no tracking, blinking or squash
  window.addEventListener(
    "pointermove",
    (e) => {
      ptr = { x: e.clientX, y: e.clientY };
      activity();
    },
    { passive: true },
  );
  document.addEventListener("mouseout", (e) => {
    if (!e.relatedTarget) {
      ptr = null; // pointer left the window: back to rest
      kick();
    }
  });
  window.addEventListener("keydown", activity);
  window.addEventListener("scroll", activity, { passive: true });
  window.setInterval(() => {
    blinkN += 1;
    blinkAll();
    if (blinkN % 3 === 0) window.setTimeout(blinkAll, 260); // blink, blink, double blink
  }, BLINK_EVERY);
  activity();
}

/** called by every LogoMark; returns its cleanup */
export function register(svg: SVGSVGElement, look: SVGGElement) {
  start();
  const inst: Inst = { svg, look, visible: true, pos: { x: 0, y: 0 }, rect: null };
  insts.add(inst);
  byEl.set(svg, inst);
  io?.observe(svg);
  if (sleepy) svg.classList.add("is-sleepy");
  kick();
  return () => {
    insts.delete(inst);
    io?.unobserve(svg);
  };
}

/** tap: one squash and happy ^ ^ eyes */
export function boop(svg: SVGSVGElement | null | undefined) {
  if (!svg) return;
  activity();
  if (!reduce) {
    svg.querySelector<SVGGElement>(".mm-squash")?.animate(
      [{ transform: "scale(1,1)" }, { transform: "scale(1.05,.93)", offset: 0.3 }, { transform: "scale(.98,1.03)", offset: 0.65 }, { transform: "scale(1,1)" }],
      { duration: 460, easing: EASE },
    );
  }
  svg.classList.add("is-happy");
  const t = Number(svg.dataset.happyT || 0);
  window.clearTimeout(t);
  svg.dataset.happyT = String(window.setTimeout(() => svg.classList.remove("is-happy"), HAPPY_FOR));
}

export function blink(svg: SVGSVGElement | null | undefined) {
  if (svg) blinkSvg(svg);
}

/* ---------- the say bus: any part of the page can make moody talk ---------- */
export const SAY_EVENT = "poneglyph:say";
export function say(text: string, ms = SAY_FOR) {
  window.dispatchEvent(new CustomEvent(SAY_EVENT, { detail: { text, ms } }));
}

/* ---------- reactions: tell moody what just happened; moody in the navbar picks the words ---------- */
export const REACT_EVENT = "poneglyph:react";
export function react(key: string) {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent(REACT_EVENT, { detail: key }));
}

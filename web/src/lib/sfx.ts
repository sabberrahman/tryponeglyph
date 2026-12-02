"use client";

// Tiny synthesized sounds (Web Audio, no files). Quiet on purpose.
// Browsers only allow audio after a user gesture, so nothing plays until the first tap/click/key —
// we never create the AudioContext before that (no console warnings, no surprise noise on load).

let ctx: AudioContext | null = null;
let unlocked = false;

if (typeof window !== "undefined") {
  const unlock = () => {
    unlocked = true;
    get();
  };
  window.addEventListener("pointerdown", unlock, { once: true, passive: true });
  window.addEventListener("keydown", unlock, { once: true });
}

function get(): AudioContext | null {
  if (!unlocked || typeof window === "undefined") return null;
  if (!ctx) {
    const C = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!C) return null;
    ctx = new C();
  }
  if (ctx.state === "suspended") void ctx.resume().catch(() => {});
  return ctx;
}

/** one soft note with a fast attack and an exponential tail */
export function blip(freq: number, { dur = 0.07, vol = 0.05, type = "sine" as OscillatorType, delay = 0, slide = 0 } = {}) {
  const ac = get();
  if (!ac) return;
  const t = ac.currentTime + delay;
  const o = ac.createOscillator();
  const g = ac.createGain();
  o.type = type;
  o.frequency.setValueAtTime(freq, t);
  if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(40, freq + slide), t + dur);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(vol, t + 0.006);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g).connect(ac.destination);
  o.start(t);
  o.stop(t + dur + 0.02);
}

/** two rising notes: "done, all good" */
export function chime() {
  blip(784, { dur: 0.16, vol: 0.06, type: "triangle" });
  blip(1175, { dur: 0.28, vol: 0.055, type: "triangle", delay: 0.09 });
}

/** a low soft thud: "you just went over" */
export function thud() {
  blip(196, { dur: 0.22, vol: 0.09, type: "sine", slide: -70 });
}

/* ---------- footer: steel, motors, cardboard ---------- */
let noiseBuf: AudioBuffer | null = null;
function noiseBuffer(ac: AudioContext) {
  if (!noiseBuf) {
    const n = Math.floor(ac.sampleRate * 0.5);
    noiseBuf = ac.createBuffer(1, n, ac.sampleRate);
    const d = noiseBuf.getChannelData(0);
    let x = 1;
    for (let i = 0; i < n; i++) {
      x = (x * 16807) % 2147483647; // deterministic noise (no Math.random)
      d[i] = (x / 2147483647) * 2 - 1;
    }
  }
  return noiseBuf;
}

/** a short filtered noise burst */
export function noise({ dur = 0.06, vol = 0.04, freq = 1600, q = 1, type = "bandpass" as BiquadFilterType, delay = 0 } = {}) {
  const ac = get();
  if (!ac) return;
  const t = ac.currentTime + delay;
  const src = ac.createBufferSource();
  src.buffer = noiseBuffer(ac);
  const f = ac.createBiquadFilter();
  f.type = type;
  f.frequency.value = freq;
  f.Q.value = q;
  const g = ac.createGain();
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(vol, t + 0.004);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  src.connect(f).connect(g).connect(ac.destination);
  src.start(t);
  src.stop(t + dur + 0.02);
}

const PENTA = [0, 2, 4, 7, 9];
/** steel box door: a soft metallic note, pitched by position so a sweep plays a tune */
let lastClank = 0;
export function clank(step = 0) {
  const now = performance.now();
  if (now - lastClank < 45) return; // a fast sweep shouldn't turn into noise
  lastClank = now;
  const semis = PENTA[step % 5] + 12 * (Math.floor(step / 5) % 3);
  const f = 220 * 2 ** (semis / 12);
  blip(f, { dur: 0.16, vol: 0.04, type: "triangle" });
  blip(f * 2.76, { dur: 0.07, vol: 0.014 }); // the metal ring
  noise({ dur: 0.03, vol: 0.02, freq: 3200, q: 2 });
}

/** crane motor: a low hum for `dur` seconds */
export function whirr(dur = 1, delay = 0) {
  const ac = get();
  if (!ac) return;
  const t = ac.currentTime + delay;
  const o = ac.createOscillator();
  o.type = "sawtooth";
  o.frequency.setValueAtTime(70, t);
  o.frequency.linearRampToValueAtTime(115, t + dur * 0.4);
  o.frequency.linearRampToValueAtTime(80, t + dur);
  const f = ac.createBiquadFilter();
  f.type = "lowpass";
  f.frequency.value = 420;
  const g = ac.createGain();
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(0.03, t + 0.12);
  g.gain.setValueAtTime(0.03, t + dur - 0.15);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(f).connect(g).connect(ac.destination);
  o.start(t);
  o.stop(t + dur + 0.05);
}

/** heavy thing lands (crane load, carton) */
export function thump(delay = 0) {
  blip(120, { dur: 0.18, vol: 0.08, slide: -55, delay });
  noise({ dur: 0.07, vol: 0.04, freq: 380, type: "lowpass", delay });
}

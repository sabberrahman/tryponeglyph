// The sound of a replay, made from scratch with the Web Audio API (no recordings):
// the world stops (a deep hit, a bell, the tape winding down), the tape rewinds (a rising,
// chattering whirr), the past plays (a clock ticking), and it fast-forwards home (a whirr
// that climbs, then a soft chime as time runs again). It only ever plays after a tap.

let ctx: AudioContext | null = null;

function noise(c: AudioContext, seconds: number): AudioBuffer {
  const b = c.createBuffer(1, Math.ceil(c.sampleRate * seconds), c.sampleRate);
  const d = b.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  return b;
}

// a room for the sound: two channels of noise dying away
function room(c: AudioContext, seconds: number, decay: number): AudioBuffer {
  const b = c.createBuffer(2, Math.ceil(c.sampleRate * seconds), c.sampleRate);
  for (let ch = 0; ch < 2; ch++) {
    const d = b.getChannelData(ch);
    for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / d.length, decay);
  }
  return b;
}

function env(g: GainNode, t: number, peak: number, attack: number, hold: number, release: number) {
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(peak, t + attack);
  g.gain.setValueAtTime(peak, t + attack + hold);
  g.gain.exponentialRampToValueAtTime(0.0001, t + attack + hold + release);
}

export function playReplay(durationMs: number, rewindEnd: number, playEnd: number) {
  const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AC) return;
  ctx ??= new AC();
  const c = ctx;
  if (c.state === "suspended") void c.resume();

  const t0 = c.currentTime + 0.02;
  const D = durationMs / 1000;
  const tR = D * rewindEnd;
  const tP = D * playEnd;

  const master = c.createGain();
  master.gain.value = 0.3;
  const comp = c.createDynamicsCompressor();
  master.connect(comp).connect(c.destination);
  const verb = c.createConvolver();
  verb.buffer = room(c, 2.8, 2.6);
  const wet = c.createGain();
  wet.gain.value = 0.5;
  verb.connect(wet).connect(master);
  const bus = c.createGain();
  bus.connect(master);
  bus.connect(verb);

  const osc = (type: OscillatorType, freq: number, t: number) => {
    const o = c.createOscillator();
    o.type = type;
    o.frequency.setValueAtTime(freq, t);
    return o;
  };
  const hiss = (t: number, seconds: number) => {
    const s = c.createBufferSource();
    s.buffer = noise(c, seconds);
    return s;
  };

  // 1. the world stops: a deep hit whose pitch falls away
  {
    const o = osc("sine", 96, t0);
    o.frequency.exponentialRampToValueAtTime(34, t0 + 0.6);
    const g = c.createGain();
    env(g, t0, 1, 0.006, 0.05, 1.6);
    o.connect(g).connect(bus);
    o.start(t0);
    o.stop(t0 + 1.8);

    const n = hiss(t0, 0.4);
    const lp = c.createBiquadFilter();
    lp.type = "lowpass";
    lp.frequency.value = 1600;
    const gn = c.createGain();
    env(gn, t0, 0.5, 0.004, 0.01, 0.3);
    n.connect(lp).connect(gn).connect(bus);
    n.start(t0);
  }
  // a bell, its partials out of tune with each other the way a struck bell is
  [
    [196, 0.42],
    [541, 0.2],
    [1058, 0.1],
    [1744, 0.05],
  ].forEach(([fq, amp]) => {
    const o = osc("sine", fq, t0);
    const g = c.createGain();
    env(g, t0, amp, 0.004, 0.02, 2.8);
    o.connect(g).connect(bus);
    o.start(t0);
    o.stop(t0 + 3);
  });
  // the tape winding down: a chord sliding down two octaves as it slows
  [110, 130.8, 164.8].forEach((fq) => {
    const o = osc("sawtooth", fq, t0);
    o.frequency.exponentialRampToValueAtTime(fq / 4, t0 + 0.7);
    const lp = c.createBiquadFilter();
    lp.type = "lowpass";
    lp.frequency.setValueAtTime(1800, t0);
    lp.frequency.exponentialRampToValueAtTime(200, t0 + 0.7);
    const g = c.createGain();
    env(g, t0, 0.09, 0.01, 0.2, 0.5);
    o.connect(lp).connect(g).connect(bus);
    o.start(t0);
    o.stop(t0 + 0.8);
  });

  // 2. the rewind: a whirr that rises and chatters
  const whirr = (from: number, to: number, start: number, end: number, chatter: number) => {
    const o = osc("sawtooth", from, start);
    o.frequency.exponentialRampToValueAtTime(to, end);
    const bp = c.createBiquadFilter();
    bp.type = "bandpass";
    bp.Q.value = 3;
    bp.frequency.setValueAtTime(from * 2, start);
    bp.frequency.exponentialRampToValueAtTime(to * 2, end);
    const g = c.createGain();
    env(g, start, 0.07, 0.15, end - start - 0.3, 0.15);
    const trem = c.createGain();
    trem.gain.value = 0.6;
    const lfo = osc("square", chatter, start);
    const depth = c.createGain();
    depth.gain.value = 0.4;
    lfo.connect(depth).connect(trem.gain);
    o.connect(bp).connect(trem).connect(g).connect(bus);
    const n = hiss(start, end - start);
    const nbp = c.createBiquadFilter();
    nbp.type = "bandpass";
    nbp.Q.value = 1.2;
    nbp.frequency.setValueAtTime(1800, start);
    nbp.frequency.exponentialRampToValueAtTime(6000, end);
    const ng = c.createGain();
    env(ng, start, 0.05, 0.15, end - start - 0.3, 0.15);
    n.connect(nbp).connect(ng).connect(bus);
    for (const node of [o, lfo]) {
      node.start(start);
      node.stop(end);
    }
    n.start(start);
  };
  whirr(380, 1500, t0 + D * 0.09, t0 + tR, 17);

  // 3. the past plays: a clock ticking, tick and tock a little apart in pitch
  for (let t = t0 + tR + 0.05, i = 0; t < t0 + tP - 0.05; t += 0.25, i++) {
    const n = hiss(t, 0.05);
    const bp = c.createBiquadFilter();
    bp.type = "bandpass";
    bp.Q.value = 8;
    bp.frequency.value = i % 2 ? 1900 : 2600;
    const g = c.createGain();
    env(g, t, 0.5, 0.002, 0.004, 0.04);
    n.connect(bp).connect(g).connect(bus);
    n.start(t);
  }

  // 4. fast-forward home, then a soft chime as time runs again
  whirr(300, 2400, t0 + tP, t0 + D, 26);
  [784, 1176, 1568].forEach((fq, i) => {
    const o = osc("sine", fq, t0 + D);
    const g = c.createGain();
    env(g, t0 + D + i * 0.06, 0.12 / (i + 1), 0.01, 0.02, 1.4);
    o.connect(g).connect(bus);
    o.start(t0 + D);
    o.stop(t0 + D + 1.8);
  });
}

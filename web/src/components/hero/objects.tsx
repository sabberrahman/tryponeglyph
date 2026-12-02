"use client";

import { useRef, useState, type PointerEvent } from "react";
import { AnimatePresence, motion, useAnimate, useReducedMotion } from "motion/react";
import { useLang } from "@/lib/lang";
import { mascot, sayFor } from "@/content/mascot";
import { say } from "@/lib/mascot";

// The hero's five polaroids (real photos, credits in public/photos/CREDITS.txt) + spare desk objects.

/* ---------- polaroid: a real photo, taped down, with a handwritten caption ---------- */
export function Polaroid({ src, caption, size = 140, tape = -4, credit, seal = false, compact = false, tiny = false }: { src: string; caption: string; size?: number; tape?: number; credit?: string; seal?: boolean; compact?: boolean; tiny?: boolean }) {
  if (tiny) compact = true;
  return (
    <figure
      title={credit}
      className={`relative bg-[#fdfcf8] ${tiny ? "p-1" : compact ? "p-1.5" : "p-2.5"} pb-0 shadow-[0_24px_36px_-20px_rgba(0,0,0,0.55),0_2px_6px_rgba(0,0,0,0.08)] ring-1 ring-black/5`}
      style={{ width: size + (tiny ? 8 : compact ? 12 : 20) }}
    >
      <span aria-hidden className={`absolute left-1/2 z-10 -translate-x-1/2 bg-[#efe3b0]/75 shadow-[0_1px_2px_rgba(0,0,0,0.12)] ${tiny ? "-top-1 h-2.5 w-6" : compact ? "-top-2 h-4 w-10" : "-top-3 h-6 w-16"}`} style={{ rotate: `${tape}deg` }} />
      <div className="relative overflow-hidden bg-ink/10">
        <img src={src} alt="" width={size} height={size} draggable={false} loading="eager" decoding="async" className="block aspect-square w-full object-cover [filter:saturate(0.9)_contrast(1.04)]" />
        <span aria-hidden className="absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.22),rgba(255,255,255,0)_45%)] shadow-[inset_0_0_0_1px_rgba(0,0,0,0.06)]" />
      </div>
      <figcaption className={`flex items-center justify-center whitespace-nowrap font-hand leading-none text-ink ${tiny ? "h-3.5" : compact ? "h-7 text-[14px]" : "h-10 text-[20px]"}`}>{tiny ? <span className="sr-only">{caption}</span> : caption}</figcaption>
      {seal && <Seal compact={compact} />}
    </figure>
  );
}

const stop = (e: PointerEvent) => e.stopPropagation();
const shadow = "shadow-[0_20px_40px_-20px_rgba(0,0,0,0.45),0_2px_6px_rgba(0,0,0,0.06)]";

/* ---------- the real machine: tap it and it sews (sound + shake + notes) ---------- */
export function SewingMachine({ width = 270, credit, className }: { width?: number; credit?: string; className?: string }) {
  const [scope, animate] = useAnimate();
  const reduce = useReducedMotion();
  const audio = useRef<HTMLAudioElement | null>(null);
  const down = useRef<{ x: number; y: number } | null>(null);
  const [notes, setNotes] = useState(0);
  const { lang } = useLang();

  const sew = () => {
    const lines = mascot[lang].machine;
    const line = lines[notes % lines.length];
    window.setTimeout(() => say(line, sayFor(line)), 350); // moody comments from the navbar
    if (!audio.current) {
      audio.current = new Audio("/photos/sew.mp3");
      audio.current.volume = 0.7;
    }
    audio.current.currentTime = 0;
    void audio.current.play().catch(() => {});
    setNotes((n) => n + 1);
    if (!reduce && scope.current) {
      void animate(
        scope.current,
        { x: [0, -1.6, 1.6, -1.4, 1.4, -1.2, 1.2, -1, 1, -0.6, 0.6, 0], y: [0, 0.8, -0.8, 0.8, -0.8, 0.6, -0.6, 0.5, -0.5, 0.3, -0.3, 0] },
        { duration: 1.7, ease: "linear" },
      );
    }
  };

  return (
    <div
      className={`relative cursor-pointer ${className ?? ""}`}
      style={className ? undefined : { width }}
      title={credit}
      onPointerDown={(e) => (down.current = { x: e.clientX, y: e.clientY })}
      onPointerUp={(e) => {
        const d = down.current;
        down.current = null;
        if (d && Math.hypot(e.clientX - d.x, e.clientY - d.y) < 6) sew(); // a tap, not a drag
      }}
    >
      <div ref={scope}>
        <img src="/photos/machine.webp" alt="" width={548} height={480} draggable={false} className="h-auto w-full drop-shadow-[0_24px_20px_rgba(0,0,0,0.26)]" />
      </div>
      <AnimatePresence>
        {notes > 0 &&
          [0, 1, 2].map((i) => (
            <motion.span
              key={`${notes}-${i}`}
              aria-hidden
              initial={{ opacity: 0, y: 0, x: 0, scale: 0.6 }}
              animate={{ opacity: [0, 1, 0], y: -54 - i * 10, x: [0, 8, -6][i], scale: 1 }}
              transition={{ duration: 1.4, delay: i * 0.25, ease: "easeOut" }}
              className="pointer-events-none absolute font-hand text-[26px] leading-none text-green"
              style={{ left: `${22 + i * 14}%`, top: "8%" }}
            >
              {i === 1 ? "♫" : "♪"}
            </motion.span>
          ))}
      </AnimatePresence>
    </div>
  );
}

/* ---------- green "verified" sticker: glossy, slightly peeled ---------- */
function Seal({ compact = false }: { compact?: boolean }) {
  return (
    <span
      aria-hidden
      className={`absolute z-10 grid rotate-[14deg] place-items-center rounded-full bg-[radial-gradient(circle_at_35%_30%,#4be3a8,#13a571_55%,#0b7a55)] shadow-[0_8px_14px_-6px_rgba(0,0,0,0.45),inset_0_-3px_6px_rgba(0,60,40,0.35),inset_0_2px_0_rgba(255,255,255,0.5)] ring-2 ring-white ${
        compact ? "-bottom-2 -right-2 size-[34px]" : "-bottom-4 -right-5 size-[58px]"
      }`}
    >
      <svg viewBox="0 0 24 24" className={compact ? "size-4" : "size-7"} fill="none" aria-hidden>
        <path d="M5.5 12.5l4 4 9-9.5" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      {!compact && <span className="absolute right-1 top-1 size-3 rounded-full bg-[linear-gradient(135deg,#f6f5f1_50%,#0b7a55_50%)] opacity-90" />}
    </span>
  );
}

/* ---------- Newspaper clipping (real headline, linked) ---------- */
const TORN = (() => {
  const pts = ["0% 0%", "100% 0%", "100% 93%"];
  const steps = 14;
  for (let i = steps; i >= 0; i--) {
    const x = (i / steps) * 100;
    const y = i % 2 === 0 ? 93 : 98.5 - ((i * 7) % 4);
    pts.push(`${x.toFixed(1)}% ${y}%`);
  }
  return `polygon(${pts.join(", ")})`;
})();

export function NewsClip() {
  return (
    <div className="relative w-[238px]">
      <span className="absolute -top-2.5 left-1/2 z-10 h-5 w-16 -translate-x-1/2 -rotate-3 bg-white/60 shadow-sm backdrop-blur-[1px]" />
      <div className={`newsprint px-4 pb-7 pt-4 ${shadow}`} style={{ clipPath: TORN }}>
        <div className="font-mono text-[9px] tracking-[0.18em] text-ink-3">BUSINESS · DHAKA TRIBUNE</div>
        <div className="mt-1 font-serif text-[22px] leading-[1.02] text-ink">Industrial gas deficit cripples apparel supply chains</div>
        <div className="mt-2.5 space-y-1">
          {[100, 94, 98, 57].map((w, i) => (
            <div key={i} className="h-[3px] bg-ink/15" style={{ width: `${w}%` }} />
          ))}
        </div>
        <a
          href="https://www.dhakatribune.com/business/417030/industrial-gas-deficit-cripples-apparel-supply"
          target="_blank"
          rel="noreferrer"
          onPointerDown={stop}
          className="mt-2.5 inline-block font-mono text-[10px] text-ink-2 underline decoration-ink-3 underline-offset-2 hover:text-ink"
        >
          source ↗
        </a>
      </div>
    </div>
  );
}

/* ---------- Woven garment label (our "HELLO my name is" sticker) ---------- */
export function WovenLabel() {
  return (
    <div className="relative h-[64px] w-[214px]">
      <div className={`woven absolute inset-0 rounded-[3px] ${shadow}`} />
      <div className="absolute inset-y-0 left-0 w-2.5 rounded-l-[3px] bg-black/25" />
      <div className="absolute inset-y-0 right-0 w-2.5 rounded-r-[3px] bg-black/25" />
      <div className="absolute inset-[6px] rounded-[2px] border border-dashed border-[#EADFC2]/70" />
      <div className="relative flex h-full flex-col items-center justify-center text-[#F2E9CF]">
        <div className="font-display text-[19px] font-bold leading-none tracking-[0.34em]">PONEGLYPH</div>
        <div className="mt-1.5 font-mono text-[8.5px] tracking-[0.3em]">MADE IN BANGLADESH</div>
      </div>
    </div>
  );
}

/* ---------- Kraft hangtag ---------- */
const BARCODE = [2, 1, 1, 3, 1, 2, 1, 1, 2, 3, 1, 1, 2, 1, 3, 1, 2, 2, 1, 1, 3, 1, 2, 1];

export function Hangtag() {
  return (
    <div className="relative w-[120px]">
      <svg viewBox="0 0 120 40" className="absolute -top-8 left-0 h-10 w-full" aria-hidden>
        <path d="M60 38 C 58 20, 80 8, 104 4" stroke="#7A5A3A" strokeWidth="1.4" fill="none" strokeLinecap="round" />
      </svg>
      <div
        className={`relative h-[172px] w-[120px] bg-[#D8BB92] px-3 pt-8 text-[#3B2A17] ${shadow}`}
        style={{ clipPath: "polygon(20% 0, 80% 0, 100% 12%, 100% 100%, 0 100%, 0 12%)" }}
      >
        <span className="absolute left-1/2 top-2.5 size-3 -translate-x-1/2 rounded-full bg-paper ring-2 ring-[#B48F63]" />
        <div className="font-mono text-[13px] font-bold">po 4471</div>
        <div className="mt-1 font-mono text-[9px] leading-relaxed tracking-wide">
          knit polo · navy
          <br />
          12,400 pcs
          <br />
          ship by 12 dec
        </div>
        <div className="mt-3 flex h-8 items-stretch gap-[1.5px]">
          {BARCODE.map((w, i) => (
            <span key={i} className="bg-[#2A1D10]" style={{ width: w }} />
          ))}
        </div>
        <div className="mt-1 font-mono text-[8px] tracking-[0.2em]">4 7 1 2 0 0 6 4</div>
        <div className="mt-1 font-mono text-[8px]">made in bangladesh</div>
      </div>
    </div>
  );
}

/* ---------- Thread spools ---------- */
function Spool({ x, color }: { x: number; color: string }) {
  return (
    <g transform={`translate(${x} 0)`}>
      <ellipse cx="22" cy="78" rx="22" ry="6" fill="#A97C4E" />
      <rect x="4" y="16" width="36" height="62" fill={color} />
      {Array.from({ length: 12 }, (_, i) => (
        <line key={i} x1="4" x2="40" y1={20 + i * 5} y2={22 + i * 5} stroke="rgba(0,0,0,0.12)" strokeWidth="1" />
      ))}
      <rect x="4" y="16" width="8" height="62" fill="rgba(255,255,255,0.18)" />
      <ellipse cx="22" cy="14" rx="22" ry="6" fill="#C99B6A" />
      <ellipse cx="22" cy="14" rx="5" ry="1.6" fill="#7A5A3A" />
    </g>
  );
}

export function Spools() {
  return (
    <svg viewBox="0 0 104 90" className="w-[108px] drop-shadow-[0_12px_14px_rgba(0,0,0,0.22)]" aria-hidden>
      <Spool x={0} color="#0B8A5D" />
      <Spool x={56} color="#D64541" />
    </svg>
  );
}

/* ---------- Gas pressure gauge (needle hovering in the red) ---------- */
const polar = (deg: number, r: number) => {
  const a = (deg * Math.PI) / 180;
  return [+(60 + r * Math.sin(a)).toFixed(2), +(60 - r * Math.cos(a)).toFixed(2)] as const;
};
const angleFor = (psi: number) => -135 + (psi / 15) * 270;

export function GasGauge() {
  const reduce = useReducedMotion();
  const needle = angleFor(2.2);
  const [rx1, ry1] = polar(angleFor(0), 46);
  const [rx2, ry2] = polar(angleFor(3), 46);
  return (
    <div className={`w-[136px] rounded-full bg-white p-2 ring-1 ring-black/10 ${shadow}`}>
      <svg viewBox="0 0 120 120" aria-hidden>
        <circle cx="60" cy="60" r="56" fill="#FAFAF8" stroke="#D5D2CB" strokeWidth="2" />
        <path d={`M ${rx1} ${ry1} A 46 46 0 0 1 ${rx2} ${ry2}`} stroke="#E5484D" strokeWidth="7" fill="none" />
        {Array.from({ length: 16 }, (_, i) => {
          const [x1, y1] = polar(angleFor(i), i % 5 === 0 ? 38 : 42);
          const [x2, y2] = polar(angleFor(i), 49);
          return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#3A3F3C" strokeWidth={i % 5 === 0 ? 1.8 : 1} />;
        })}
        {[0, 5, 10, 15].map((v) => {
          const [x, y] = polar(angleFor(v), 29);
          return (
            <text key={v} x={x} y={y + 3} textAnchor="middle" fontSize="8.5" fill="#3A3F3C" fontFamily="var(--font-geist-mono), monospace">
              {v}
            </text>
          );
        })}
        <text x="60" y="47" textAnchor="middle" fontSize="7" fill="#8F9591" fontFamily="var(--font-geist-mono), monospace" letterSpacing="0.5">
          psi
        </text>
        <text x="60" y="104" textAnchor="middle" fontSize="6.5" fill="#8F9591" fontFamily="var(--font-geist-mono), monospace" letterSpacing="0.5">
          gazipur
        </text>
        <motion.g
          initial={{ rotate: needle }}
          animate={reduce ? { rotate: needle } : { rotate: [needle - 4, needle + 3, needle - 2, needle + 1] }}
          transition={{ duration: 3.2, repeat: Infinity, repeatType: "mirror", ease: "easeInOut" }}
        >
          <circle cx="60" cy="60" r="50" fill="transparent" />
          <line x1="60" y1="66" x2="60" y2="19" stroke="#C02727" strokeWidth="2.4" strokeLinecap="round" />
        </motion.g>
        <circle cx="60" cy="60" r="5" fill="#2A2F2C" />
      </svg>
    </div>
  );
}

/* ---------- Banglish floor chatter (heyclicky's emoticons) ---------- */
export function Chatter({ text }: { text: string }) {
  return <span className="whitespace-nowrap font-mono text-[15px] text-ink-2">{text}</span>;
}

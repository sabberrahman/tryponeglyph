"use client";

import { useState, type ReactNode } from "react";
import { motion } from "motion/react";
import { useLang } from "@/lib/lang";
import { sections, type PlanIcon, type PlanItem } from "@/content/sections";
import { more } from "@/content/more";
import { react } from "@/lib/mascot";

/** our own sky: gradient + one static fractal-noise cloud layer (rendered once, no animation) */
function Sky() {
  return (
    <>
      <div aria-hidden className="absolute inset-0 bg-[linear-gradient(180deg,#2c69b8_0%,#3f86d4_30%,#78b1e8_65%,#c3dcf3_100%)]" />
      <svg aria-hidden className="absolute inset-0 h-full w-full" preserveAspectRatio="none">
        <filter id="poneglyph-clouds" x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.0045 0.011" numOctaves="4" seed="11" />
          <feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 1.9 -0.92" />
        </filter>
        <rect width="100%" height="100%" filter="url(#poneglyph-clouds)" opacity="0.9" />
      </svg>
    </>
  );
}

/* ---------- plan illustrations (flat, on-brand) ----------
   Rule: every shape stays inside its viewBox with an 8px margin, and motion only
   scales/fades in place — so nothing ever gets cropped at any card width. */
const INK = "#0B0F0D";
const pop = (delay: number) => ({
  initial: { scale: 0, opacity: 0 },
  whileInView: { scale: 1, opacity: 1 },
  viewport: { once: true, amount: 0.6 },
  transition: { type: "spring" as const, stiffness: 320, damping: 18, delay },
  style: { transformBox: "fill-box" as const, transformOrigin: "center" },
});

function Check({ cx, cy, s = 1, stroke = "#fff" }: { cx: number; cy: number; s?: number; stroke?: string }) {
  return (
    <path
      d={`M${cx - 4 * s} ${cy} l${3 * s} ${3 * s} l${5.5 * s} ${-6 * s}`}
      fill="none"
      stroke={stroke}
      strokeWidth={2 * s}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  );
}
function FactoryGlyph({ x, y, s = 1, fill = "#19C37D" }: { x: number; y: number; s?: number; fill?: string }) {
  return (
    <path
      transform={`translate(${x} ${y}) scale(${s})`}
      d="M0 14 V6 l5 3 V6 l5 3 V6 l5 3 V0 h3.5 v14 z"
      fill={fill}
      stroke={INK}
      strokeWidth={1.2 / s}
      strokeLinejoin="round"
    />
  );
}

/** record: your factory page, claimed — the first on-time shipments are in, the rest are still to come */
function RecordArt() {
  const slots = [0, 1, 2, 3, 4, 5].map((i) => 66 + i * 21.6);
  return (
    <svg viewBox="0 0 240 120" className="h-full w-full" aria-hidden>
      <rect x="44" y="12" width="152" height="94" rx="9" fill="#fff" stroke={INK} strokeWidth="1.6" />
      <rect x="56" y="23" width="28" height="28" rx="7" fill="#E9FBF2" stroke={INK} strokeWidth="1.4" />
      <FactoryGlyph x={61} y={30} />
      <rect x="92" y="27" width="62" height="7" rx="3.5" fill={INK} />
      <rect x="92" y="40" width="40" height="6" rx="3" fill="#D6D3CB" />
      <line x1="56" y1="62" x2="184" y2="62" stroke="#D6D3CB" strokeWidth="1.4" strokeDasharray="3 3" />
      {slots.map((cx, i) =>
        i < 3 ? (
          <motion.g key={i} {...pop(0.15 + i * 0.12)}>
            <circle cx={cx} cy={84} r="8.5" fill="#19C37D" stroke={INK} strokeWidth="1.4" />
            <Check cx={cx} cy={84.5} s={0.85} />
          </motion.g>
        ) : (
          <circle key={i} cx={cx} cy={84} r="8.5" fill="#fff" stroke="#B9B6AE" strokeWidth="1.4" strokeDasharray="2.6 2.6" />
        ),
      )}
      {/* "claim" click on the page */}
      <motion.g {...pop(0.05)}>
        <circle cx="176" cy="34" r="9" fill="#19C37D" stroke={INK} strokeWidth="1.4" />
        <Check cx={176} cy={34.5} s={0.8} />
      </motion.g>
      <path d="M186 42 l0 18 l5 -4.5 l4 7.6 l3.4 -1.6 l-3.9 -7.4 l6.5 0 z" fill="#fff" stroke={INK} strokeWidth="1.4" strokeLinejoin="round" />
      <path d="M180 47 l-4 3 M182 51 l-2 4.5 M178 42.5 l-5 0" stroke={INK} strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  );
}

const TICK: Record<string, string> = { g: "#19C37D", a: "#F5A524", r: "#E5484D" };

/** factory report: one factory's record on a page, a buyer's loupe over it, the score in the corner */
function ReportArt() {
  const ticks = "gggggagg";
  return (
    <svg viewBox="0 0 240 120" className="h-full w-full" aria-hidden>
      {/* the page, with a folded corner */}
      <path d="M58 10 h104 l14 14 v86 h-118 z" fill="#fff" stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M162 10 v14 h14" fill="#F1EFEA" stroke={INK} strokeWidth="1.4" strokeLinejoin="round" />
      <rect x="68" y="20" width="24" height="24" rx="6" fill="#E9FBF2" stroke={INK} strokeWidth="1.3" />
      <FactoryGlyph x={72.5} y={25.5} s={0.82} />
      <rect x="100" y="23" width="48" height="6.5" rx="3.25" fill={INK} />
      <rect x="100" y="35" width="32" height="5.5" rx="2.75" fill="#D6D3CB" />
      {/* the record: one tick per shipment */}
      {ticks.split("").map((c, j) => (
        <motion.rect key={j} x={68 + j * 11.5} y="56" width="8.5" height="8.5" rx="2" fill={TICK[c]} {...pop(0.1 + j * 0.05)} />
      ))}
      <rect x="68" y="76" width="70" height="5" rx="2.5" fill="#D6D3CB" />
      <rect x="68" y="88" width="52" height="5" rx="2.5" fill="#D6D3CB" />
      {/* the score */}
      <motion.g {...pop(0.55)}>
        <circle cx="156" cy="86" r="15" fill="#fff" stroke={INK} strokeWidth="1.5" />
        <path d="M156 71 a15 15 0 1 1 -12.6 6.8" fill="none" stroke="#19C37D" strokeWidth="3" strokeLinecap="round" />
        <text x="156" y="90.5" textAnchor="middle" fontSize="12" fontWeight="700" fontFamily="var(--font-geist-mono), monospace" fill={INK}>
          87
        </text>
      </motion.g>
      {/* the buyer's loupe slides in over the record */}
      <motion.g
        initial={{ x: 26, opacity: 0 }}
        whileInView={{ x: 0, opacity: 1 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ type: "spring", stiffness: 140, damping: 16, delay: 0.2 }}
      >
        <path d="M196 64 l18 18" stroke={INK} strokeWidth="6" strokeLinecap="round" />
        <circle cx="186" cy="54" r="15" fill="#E9FBF2" fillOpacity="0.75" stroke={INK} strokeWidth="2.4" />
        <path d="M177 49 a10 10 0 0 1 6 -5" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" fill="none" />
      </motion.g>
    </svg>
  );
}

/** group: every factory you work with in one watch list — and the one at risk rings */
const ROWS = [
  { score: "96", tile: "#E9FBF2", ticks: "gggggggg" },
  { score: "91", tile: "#E9FBF2", ticks: "gggagggg" },
  { score: "78", tile: "#FFF4D6", ticks: "ggaggarr" },
];
function GroupArt() {
  return (
    <svg viewBox="0 0 240 120" className="h-full w-full" aria-hidden>
      <rect x="28" y="10" width="184" height="100" rx="9" fill="#fff" stroke={INK} strokeWidth="1.6" />
      {ROWS.map((r, i) => {
        const y = 18 + i * 31;
        return (
          <g key={i}>
            {i > 0 && <line x1="38" y1={y - 4} x2="202" y2={y - 4} stroke="#E4E1DA" strokeWidth="1.2" strokeDasharray="3 3" />}
            <rect x="38" y={y} width="23" height="23" rx="6" fill={r.tile} stroke={INK} strokeWidth="1.3" />
            <FactoryGlyph x={42.5} y={y + 5} s={0.78} fill={i === 2 ? "#F5A524" : "#19C37D"} />
            {r.ticks.split("").map((c, j) => (
              <motion.rect
                key={j}
                x={70 + j * 11}
                y={y + 7.5}
                width="8"
                height="8"
                rx="2"
                fill={TICK[c]}
                {...pop(0.08 + i * 0.12 + j * 0.03)}
              />
            ))}
            <text x="180" y={y + 16} textAnchor="end" fontSize="12" fontWeight="600" fontFamily="var(--font-geist-mono), monospace" fill={i === 2 ? "#9A6700" : INK}>
              {r.score}
            </text>
            {i === 2 ? (
              <motion.g
                animate={{ rotate: [0, 14, -12, 8, -4, 0, 0, 0] }}
                transition={{ duration: 1.6, repeat: Infinity, repeatDelay: 1.4, ease: "easeInOut" }}
                style={{ transformBox: "fill-box", transformOrigin: "50% 10%" }}
              >
                <path d={`M188 ${y + 17} v-5.5 a6 6 0 0 1 12 0 v5.5 l1.6 2.2 h-15.2 z`} fill="#F5A524" stroke={INK} strokeWidth="1.3" strokeLinejoin="round" />
                <path d={`M192 ${y + 21.5} h4`} stroke={INK} strokeWidth="1.6" strokeLinecap="round" />
              </motion.g>
            ) : (
              <circle cx="194" cy={y + 11.5} r="4" fill="#19C37D" />
            )}
          </g>
        );
      })}
    </svg>
  );
}

/* ---------- feature list: grouped, icon tiles, tags ---------- */
const ICON: Record<PlanIcon, ReactNode> = {
  chat: <path d="M3 4h10v7H7l-3 2.5V11H3z" />,
  sheet: <><rect x="2.5" y="3" width="11" height="10" rx="1" /><path d="M2.5 6.5h11M2.5 9.5h11M6.5 3v10" /></>,
  factory: <path d="M2 13V7l3 2V7l3 2V7l3 2V3h2.5v10z" />,
  sun: <><circle cx="8" cy="8" r="2.6" /><path d="M8 1.8v1.6M8 12.6v1.6M1.8 8h1.6M12.6 8h1.6M3.6 3.6l1.1 1.1M11.3 11.3l1.1 1.1M3.6 12.4l1.1-1.1M11.3 4.7l1.1-1.1" /></>,
  bell: <><path d="M4 11V7.5a4 4 0 0 1 8 0V11l1 1.5H3z" /><path d="M6.5 14h3" /></>,
  phone: <path d="M4 2.5h2l1 3-1.5 1a7 7 0 0 0 3.5 3.5l1-1.5 3 1v2a1.5 1.5 0 0 1-1.6 1.5A10.5 10.5 0 0 1 2.5 4.1 1.5 1.5 0 0 1 4 2.5z" />,
  plus: <path d="M8 3v10M3 8h10" />,
  board: <><rect x="2.5" y="2.5" width="11" height="9" rx="1" /><path d="M5 5.5h3M5 8h6M6 11.5l-1 2M10 11.5l1 2" /></>,
  gauge: <><path d="M2.8 11a5.4 5.4 0 1 1 10.4 0" /><path d="M8 10l-2.2-3" /></>,
  wrench: <path d="M10.5 2.5a3 3 0 0 0-2.8 4L3 11.2 4.8 13l4.7-4.7a3 3 0 0 0 4-2.8l-1.8 1.8-1.7-.5-.5-1.7z" />,
  send: <path d="M2.5 7.5 13.5 2.5 9.5 13.5 7.5 9z" />,
  shield: <><path d="M8 2l5 1.8v4c0 3-2.2 5-5 6-2.8-1-5-3-5-6v-4z" /><path d="M5.8 8l1.6 1.6L10.4 6.6" /></>,
  doc: <><path d="M4 2h5.5L12 4.5V14H4z" /><path d="M6 7h4M6 9.5h4M6 12h2.5" /></>,
  mic: <><rect x="6" y="2" width="4" height="7.5" rx="2" /><path d="M3.8 8a4.2 4.2 0 0 0 8.4 0M8 12.3V14" /></>,
  group: <><rect x="2" y="7" width="4" height="6" /><rect x="6.5" y="4" width="4" height="9" /><rect x="11" y="8" width="3" height="5" /></>,
  swap: <path d="M3 5.5h9L9.5 3M13 10.5H4L6.5 13" />,
  key: <><circle cx="5.5" cy="10.5" r="2.5" /><path d="M7.3 8.7 13 3M11 5l1.5 1.5" /></>,
  lock: <><rect x="3.5" y="7" width="9" height="6.5" rx="1" /><path d="M5.5 7V5a2.5 2.5 0 0 1 5 0v2" /></>,
  log: <path d="M3 4h1M6 4h7M3 8h1M6 8h7M3 12h1M6 12h7" />,
  replay: <><path d="M3 8a5 5 0 1 0 1.5-3.6" /><path d="M3 2.5v2.6h2.6" /><path d="M8 5.5V8l1.8 1.2" /></>,
  invite: <><circle cx="6" cy="5.5" r="2.5" /><path d="M1.8 13.5a4.2 4.2 0 0 1 8.4 0" /><path d="M12.5 5v4M10.5 7h4" /></>,
  credit: <><rect x="2" y="4.5" width="12" height="8" rx="1.5" /><path d="M2 7.5h12M4.5 10.5h3" /></>,
  api: <path d="M6 3.5c-1.5 0-1.5 1-1.5 2.2S4 8 3 8c1 0 1.5.8 1.5 2.3S4.5 12.5 6 12.5M10 3.5c1.5 0 1.5 1 1.5 2.2S12 8 13 8c-1 0-1.5.8-1.5 2.3s0 2.2-1.5 2.2" />,
};

function FeatureList({ items }: { items: PlanItem[] }) {
  return (
    <div className="mt-2 text-left">
      {items.map((it, i) => {
        const head = i === 0 || items[i - 1].g !== it.g;
        return (
          <div key={it.t}>
            {head && (
              <div className={`flex items-center gap-2 ${i === 0 ? "mt-1" : "mt-4"}`}>
                <span className="font-hand text-[19px] leading-none text-green">{it.g}</span>
                <span className="h-px flex-1 bg-[repeating-linear-gradient(90deg,#d6d3cb_0_4px,transparent_4px_8px)]" />
              </div>
            )}
            <motion.div
              initial={{ opacity: 0, x: -6 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.04 }}
              className="group/item mt-2 flex items-center gap-3"
            >
              <span className="grid size-7 shrink-0 place-items-center rounded-[8px] bg-paper ring-1 ring-line transition-colors group-hover/item:bg-[#E9FBF2] group-hover/item:ring-[#19c37d]/40">
                <svg viewBox="0 0 16 16" className="size-4 text-ink" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                  {ICON[it.i]}
                </svg>
              </span>
              <span className="text-[15px] leading-snug text-ink">{it.t}</span>
              {it.tag && (
                <span
                  className={`ml-auto shrink-0 rounded-full px-2 py-0.5 font-mono text-[10.5px] ${
                    it.tag === "soon" || it.tag === "শীঘ্রই" ? "bg-paper-2 text-ink-3 ring-1 ring-line" : "bg-[#E9FBF2] text-green ring-1 ring-[#19c37d]/40"
                  }`}
                >
                  {it.tag}
                </span>
              )}
            </motion.div>
          </div>
        );
      })}
    </div>
  );
}

const ART: ReactNode[] = [<RecordArt key="r" />, <ReportArt key="p" />, <GroupArt key="g" />];

function HardHat() {
  return (
    <svg viewBox="0 0 80 52" className="w-[64px] drop-shadow-[0_6px_6px_rgba(0,0,0,0.25)]" aria-hidden>
      <path d="M8 40 C 8 18, 24 6, 40 6 C 56 6, 72 18, 72 40 Z" fill="#F5B820" />
      <path d="M36 6 h8 v34 h-8 z" fill="#E3A30F" />
      <path d="M14 22 C 20 12, 30 9, 36 9" stroke="#fff" strokeOpacity="0.6" strokeWidth="3" fill="none" strokeLinecap="round" />
      <rect x="2" y="38" width="76" height="8" rx="4" fill="#E3A30F" />
      <rect x="2" y="38" width="76" height="3" rx="1.5" fill="#FFD25A" />
    </svg>
  );
}

const Lights = () => (
  <span className="flex gap-1.5">
    <span className="size-3 rounded-full bg-[#FF5F57]" />
    <span className="size-3 rounded-full bg-[#FEBC2E]" />
    <span className="size-3 rounded-full bg-[#28C840]" />
  </span>
);

/** heyclicky-style pricing: sky, four window cards with illustrations, glossy pills, stickers */
export function Pricing() {
  const { lang } = useLang();
  const p = sections[lang].pricing;
  const x = more[lang].pricing;
  const [bdt, setBdt] = useState(false);

  const price = (v: { usd: number; bdt: number }) => (bdt ? `৳${v.bdt.toLocaleString("en-IN")}` : `$${v.usd}`);

  return (
    <section id="pricing" className="px-3 py-12 sm:px-5">
      <div className="relative mx-auto max-w-[1440px] overflow-hidden rounded-[28px] px-4 pb-14 pt-20 sm:px-8 md:pt-24">
        <Sky />

        <div className="relative text-center">
          <span className="inline-block rounded-full bg-white/85 px-3 py-1 text-[13px] text-ink-2 shadow-sm ring-1 ring-black/5">{x.pill}</span>
          <h2 className="mt-4 font-display text-[clamp(42px,6.4vw,84px)] font-medium leading-none tracking-[-0.05em] text-white [text-shadow:0_2px_20px_rgba(20,60,120,0.35)]">
            {p.title}
          </h2>
          <p className="mt-3 text-[19px] text-white/95">{p.sub}</p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <div className="flex rounded-full bg-white/25 p-1 shadow-[inset_0_1px_0_rgba(255,255,255,0.6)] ring-1 ring-white/50 backdrop-blur-md">
              {[false, true].map((b) => (
                <button
                  key={String(b)}
                  type="button"
                  onClick={() => {
                    if (b !== bdt) react(b ? "taka" : "usd");
                    setBdt(b);
                  }}
                  className={`rounded-full px-4 py-2 text-[17px] transition-colors ${bdt === b ? "bg-white text-ink shadow-[0_2px_8px_rgba(0,0,0,0.15)]" : "text-white"}`}
                >
                  {b ? "৳" : "$"}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="relative mx-auto mt-14 grid max-w-[1180px] gap-5 md:grid-cols-3">
          {p.plans.map((plan, i) => {
            const popular = i === 2;
            const enterprise = false;
            return (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ delay: i * 0.07, type: "spring", stiffness: 160, damping: 20 }}
                className="relative flex"
              >
                {popular && (
                  <span className="absolute -top-3.5 left-1/2 z-10 -translate-x-1/2 rounded-full border border-[#0a6e4b] bg-[linear-gradient(180deg,#e9fbf2,#c8f3de)] px-3 py-0.5 text-[15px] text-green shadow-sm">
                    {p.popular}
                  </span>
                )}
                <div
                  className={`flex w-full flex-col overflow-hidden rounded-[12px] shadow-[0_30px_60px_-30px_rgba(10,40,90,0.6)] ring-1 ${
                    popular ? "ring-[#0a6e4b]/60" : "ring-black/15"
                  }`}
                >
                  <div
                    className={`flex items-center px-3 py-2.5 ${
                      popular ? "bg-[linear-gradient(180deg,#1fb27a,#0b8a5d)]" : enterprise ? "bg-[linear-gradient(180deg,#2a2e2c,#1c1f1e)]" : "bg-[linear-gradient(180deg,#f4f4f2,#e4e4e0)]"
                    }`}
                  >
                    <Lights />
                  </div>
                  <div className="flex flex-1 flex-col bg-[linear-gradient(180deg,#ffffff_0%,rgba(255,255,255,0.96)_55%,rgba(255,255,255,0.85)_100%)] px-6 pb-7 pt-5 text-center backdrop-blur">
                    <div className="dot-grid mx-auto h-[124px] w-full rounded-[10px] bg-paper/70 px-3 py-1.5 ring-1 ring-line">{ART[i]}</div>
                    <div className={`mt-5 font-display text-[30px] leading-none tracking-[-0.035em] text-ink ${enterprise ? "font-semibold" : ""}`}>{plan.name}</div>
                    <div className="mt-2.5 text-[17px] text-ink">{plan.tag}</div>
                    <div className="mt-1 text-[13px] text-ink-3">{x.best[i]}</div>
                    <div className="mx-auto my-5 w-full border-t border-dashed border-black/15" />
                    <div className="font-sans text-[50px] font-semibold leading-none tracking-[-0.04em] text-ink">{price(plan)}</div>
                    <div className="mt-2.5 h-5 text-[14px] text-ink">{plan.each ? plan.unit.replace("{each}", price(plan.each)) : plan.unit}</div>
                    <div className="mt-2 font-hand text-[20px] leading-tight text-green">{plan.roi}</div>
                    <a
                      href="#demo"
                      className={`gloss mx-auto mt-5 !h-12 !px-7 !text-[17px] ${popular ? "gloss-bar-green" : "gloss-bar-grey"} ${enterprise ? "!font-mono" : ""}`}
                    >
                      {plan.cta}
                    </a>
                    <div className="mx-auto mb-4 mt-6 w-full border-t border-dashed border-black/15" />
                    <div className="text-left text-[14px] text-ink-3">{x.includes}</div>
                    <FeatureList items={plan.items} />
                  </div>
                </div>

                {i === 1 && (
                  <motion.div
                    initial={{ rotate: 14, scale: 0.6, opacity: 0 }}
                    whileInView={{ rotate: 14, scale: 1, opacity: 1 }}
                    whileHover={{ rotate: -4, scale: 1.08 }}
                    viewport={{ once: true }}
                    transition={{ type: "spring", stiffness: 260, damping: 14, delay: 0.4 }}
                    className="absolute -right-1 top-10 z-10 flex flex-col items-center sm:-right-4"
                  >
                    <HardHat />
                    <span className="-mt-1 rotate-[-6deg] font-hand text-[18px] font-semibold text-ink [text-shadow:0_1px_0_rgba(255,255,255,0.9)]">{x.helmet}</span>
                  </motion.div>
                )}
              </motion.div>
            );
          })}
        </div>

        <p className="relative mt-6 text-center text-[13px] text-white/90">{x.foot}</p>
      </div>
    </section>
  );
}

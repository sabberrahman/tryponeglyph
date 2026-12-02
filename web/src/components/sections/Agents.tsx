"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { animate, motion, useInView, useMotionValue, useReducedMotion, useTransform } from "motion/react";
import { useLang } from "@/lib/lang";
import { more } from "@/content/more";
import { SectionHead } from "@/components/primitives/SectionHead";
import { Brackets } from "@/components/primitives/Brackets";
import { LogoMark } from "@/components/brand/Logo";

// four engines in a chain (graph → ripple → ledger → score), each needing the one before,
// all feeding one factory record. every micro-visual keeps its geometry inside its viewBox.

const INK = "#0B0F0D";
const EASE = [0.2, 0.8, 0.2, 1] as const;
const pad = (n: number) => String(n).padStart(2, "0");

/* ---------- 16px stroke icons, placed inside svg nodes ---------- */
const ICON = {
  factory: <path d="M2 13.5V7l3 2V7l3 2V7l3 2V2.5h2.5v11z" />,
  bag: <path d="M3.5 5.5h9l-.8 8H4.3zM6 5.5v-1a2 2 0 0 1 4 0v1" />,
  anchor: (
    <>
      <circle cx="8" cy="3.5" r="1.5" />
      <path d="M8 5v8.5M5.5 7.5h5M2.5 9.5c0 2.3 2.5 4 5.5 4s5.5-1.7 5.5-4" />
    </>
  ),
  flame: <path d="M8 1.8c.4 2.4 3.8 3.8 3.8 7.6A3.8 3.8 0 0 1 8 13.2a3.8 3.8 0 0 1-3.8-3.8c0-1.6.8-2.6 1.6-3.4.2 1.2.8 1.8 1.5 2C7 6 7.4 3.8 8 1.8z" />,
};
function Node({ cx, cy, icon, fill = "#fff", s = 1.05 }: { cx: number; cy: number; icon: ReactNode; fill?: string; s?: number }) {
  return (
    <g>
      <circle cx={cx} cy={cy} r="15" fill={fill} stroke={INK} strokeWidth="1.4" />
      <g transform={`translate(${cx - 8 * s} ${cy - 8 * s}) scale(${s})`} fill="none" stroke={INK} strokeWidth={1.4 / s} strokeLinecap="round" strokeLinejoin="round">
        {icon}
      </g>
    </g>
  );
}

/* ---------- micro-visuals (viewBox 200 × 90) ---------- */
function GraphViz() {
  return (
    <svg viewBox="0 0 200 90" className="h-full w-full" aria-hidden>
      {[
        "M57 45 L143 22",
        "M57 45 L143 68",
        "M158 37 L158 53",
      ].map((d) => (
        <g key={d}>
          <path d={d} stroke="#c9c6be" strokeWidth="1.4" />
          <path d={d} stroke="#19C37D" strokeWidth="1.6" strokeDasharray="4 3" className="flow-dash" />
        </g>
      ))}
      <Node cx={42} cy={45} icon={ICON.factory} fill="#E9FBF2" />
      <Node cx={158} cy={20} icon={ICON.bag} />
      <Node cx={158} cy={70} icon={ICON.anchor} />
    </svg>
  );
}

function RippleViz({ reduce }: { reduce: boolean }) {
  return (
    <svg viewBox="0 0 200 90" className="h-full w-full" aria-hidden>
      {[0, 1, 2].map((i) => (
        <motion.path
          key={i}
          d="M0 27 Q 12 45 0 63"
          fill="none"
          stroke="#F5A524"
          strokeWidth="2"
          strokeLinecap="round"
          initial={{ x: 52, opacity: 0 }}
          animate={reduce ? { x: 60 + i * 20, opacity: 0.7 } : { x: [52, 108], opacity: [0, 0.9, 0] }}
          transition={reduce ? { duration: 0 } : { duration: 2.4, repeat: Infinity, delay: i * 0.8, ease: "easeOut" }}
        />
      ))}
      <Node cx={34} cy={45} icon={ICON.flame} fill="#FFF4D6" />
      <rect x="124" y="27" width="64" height="36" rx="7" fill="#fff" stroke={INK} strokeWidth="1.4" />
      <text x="133" y="43" fontSize="10" fill={INK} fontFamily="var(--font-geist-mono), monospace">po 4471</text>
      <rect x="133" y="50" width="30" height="4" rx="2" fill="#E4E1DA" />
      <motion.circle
        cx="176"
        cy="52"
        r="4"
        fill="#F5A524"
        animate={reduce ? undefined : { opacity: [1, 0.35, 1] }}
        transition={{ duration: 1.2, repeat: Infinity }}
      />
    </svg>
  );
}

const LEDGER = [
  { po: "4310", tone: "#19C37D", mark: "✓" },
  { po: "4355", tone: "#F5A524", mark: "!" },
  { po: "4402", tone: "#19C37D", mark: "✓" },
];
function LedgerViz({ reduce }: { reduce: boolean }) {
  return (
    <svg viewBox="0 0 200 90" className="h-full w-full" aria-hidden>
      {LEDGER.map((r, i) => {
        const y = 12 + i * 24;
        return (
          <g key={r.po}>
            <rect x="12" y={y} width="132" height="18" rx="4" fill="#fff" stroke="#E4E1DA" strokeWidth="1.2" />
            <text x="21" y={y + 12.5} fontSize="9.5" fill={INK} fontFamily="var(--font-geist-mono), monospace">po {r.po}</text>
            <rect x="74" y={y + 7} width="36" height="4" rx="2" fill="#E4E1DA" />
            <circle cx="132" cy={y + 9} r="6" fill={r.tone} />
            <text x="132" y={y + 12.3} textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#fff" fontFamily="var(--font-geist-mono), monospace">
              {r.mark}
            </text>
          </g>
        );
      })}
      {/* lock: the shackle snaps shut, again and again */}
      <motion.path
        d="M163 46 v-7 a9 9 0 0 1 18 0 v7"
        fill="none"
        stroke={INK}
        strokeWidth="2.6"
        strokeLinecap="round"
        animate={reduce ? { y: 0 } : { y: [-6, -6, 0, 0] }}
        transition={{ duration: 2.6, repeat: Infinity, times: [0, 0.35, 0.45, 1], ease: "easeIn" }}
      />
      <rect x="157" y="45" width="30" height="24" rx="5" fill={INK} />
      <circle cx="172" cy="55" r="2.6" fill="#19C37D" />
      <rect x="171" y="56" width="2" height="6" rx="1" fill="#19C37D" />
    </svg>
  );
}

function ScoreViz({ run, reduce }: { run: boolean; reduce: boolean }) {
  const mv = useMotionValue(reduce ? 87 : 0);
  const shown = useTransform(mv, (v) => Math.round(v));
  const arc = useTransform(mv, (v) => v / 100);
  useEffect(() => {
    if (!run || reduce) return;
    const c = animate(mv, 87, { duration: 1.8, delay: 0.7, ease: [0.25, 0.8, 0.25, 1] });
    return () => c.stop();
  }, [run, reduce, mv]);
  return (
    <div className="relative h-full w-full">
      <svg viewBox="0 0 200 90" className="h-full w-full" aria-hidden>
        <path d="M52 80 A48 48 0 0 1 148 80" fill="none" stroke="#E4E1DA" strokeWidth="10" strokeLinecap="round" />
        <motion.path d="M52 80 A48 48 0 0 1 148 80" fill="none" stroke="#19C37D" strokeWidth="10" strokeLinecap="round" style={{ pathLength: arc }} />
      </svg>
      <div className="absolute inset-x-0 bottom-[6px] flex items-baseline justify-center gap-0.5">
        <motion.span className="font-display text-[30px] font-semibold leading-none tracking-[-0.04em] text-ink">{shown}</motion.span>
        <span className="font-mono text-[10px] text-ink-3">/100</span>
      </div>
    </div>
  );
}

/* ---------- arrow chips between steps ---------- */
function Arrow({ dir }: { dir: "right" | "down" }) {
  return (
    <span className="grid size-8 place-items-center rounded-full bg-white text-green shadow-sm ring-1 ring-line">
      <svg viewBox="0 0 16 16" className={`size-4 ${dir === "down" ? "rotate-90" : ""}`} fill="none" aria-hidden>
        <path d="M3 8h9m0 0L8.5 4.5M12 8l-3.5 3.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  );
}

/* ---------- stats row ---------- */
type Stat = { big: string; value: number; label: string; chips?: string[] };

/** number that counts from `from` to its value once in view (motion value → text, no React re-renders) */
function CountUp({ to, from, run, reduce, lang, delay = 0 }: { to: number; from: number; run: boolean; reduce: boolean; lang: string; delay?: number }) {
  const fmt = new Intl.NumberFormat(lang === "bn" ? "bn-BD" : "en-US");
  const mv = useMotionValue(reduce ? to : from);
  const text = useTransform(mv, (v) => fmt.format(Math.round(v)));
  useEffect(() => {
    if (!run || reduce) return;
    const c = animate(mv, to, { duration: Math.abs(to - from) > 50 ? 1.6 : 0.9, delay, ease: [0.25, 0.8, 0.25, 1] });
    return () => c.stop();
  }, [run, reduce, to, delay, mv]);
  return <motion.span>{text}</motion.span>;
}

/* ---------- stats: one open band, no cards — numbers in a row with a tiny inline proof each ---------- */

/** 1,800: a short row of factory dots that light up in a sweep */
function DotsLine({ run }: { run: boolean }) {
  return (
    <span className="flex gap-[5px]" aria-hidden>
      {Array.from({ length: 14 }, (_, i) => (
        <span
          key={i}
          className="size-[6px] rounded-full"
          style={{
            background: run ? (i % 7 === 3 ? "#006a4e" : i % 3 === 0 ? "#7fdcb4" : "#19c37d") : "#e4e1da",
            transition: "background 0.4s ease",
            transitionDelay: `${run ? 300 + i * 55 : 0}ms`,
          }}
        />
      ))}
    </span>
  );
}

/** the outside checks (buyer ✓ customs ✓), ticking in one after another */
function ChecksLine({ chips, run, reduce }: { chips: string[]; run: boolean; reduce: boolean }) {
  return (
    <span className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 font-mono text-[12px] text-ink-2 md:justify-start">
      {chips.map((c, i) => (
        <span key={c} className="flex items-center gap-1">
          {c}
          <motion.span
            initial={reduce ? false : { scale: 0, opacity: 0 }}
            animate={run || reduce ? { scale: 1, opacity: 1 } : undefined}
            transition={{ delay: 0.4 + i * 0.28, type: "spring", stiffness: 420, damping: 18 }}
            className="grid size-[15px] place-items-center rounded-full bg-[#19c37d] text-white"
          >
            <svg viewBox="0 0 12 12" className="size-2" fill="none" aria-hidden>
              <path d="M2.5 6.2l2.2 2.2 4.8-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </motion.span>
        </span>
      ))}
    </span>
  );
}

/** 0: a little server + "erp", struck through by hand (soft grey, not red) */
function NoErpLine({ chip, run, reduce }: { chip: string; run: boolean; reduce: boolean }) {
  return (
    <span className="relative flex w-fit items-center gap-2 text-ink-3">
      <svg viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" aria-hidden>
        <rect x="2.5" y="2.5" width="11" height="4.5" rx="1" />
        <rect x="2.5" y="9" width="11" height="4.5" rx="1" />
        <path d="M5 4.75h.01M5 11.25h.01M8 4.75h3M8 11.25h3" />
      </svg>
      <span className="font-mono text-[12px]">{chip}</span>
      <svg viewBox="0 0 100 20" preserveAspectRatio="none" className="pointer-events-none absolute -inset-x-1 top-1/2 h-4 w-[calc(100%+8px)] -translate-y-1/2" aria-hidden>
        <motion.path
          d="M3 14 C 30 10, 65 8, 97 5"
          fill="none"
          stroke="#8f9591"
          strokeWidth="2.4"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
          initial={reduce ? false : { pathLength: 0 }}
          animate={run || reduce ? { pathLength: 1 } : undefined}
          transition={{ duration: 0.45, delay: 1.1, ease: [0.4, 0.1, 0.2, 1] }}
        />
      </svg>
    </span>
  );
}

function StatsRow({ stats, lang, reduce }: { stats: Stat[]; lang: string; reduce: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const run = useInView(ref, { once: true, amount: 0.4 });
  return (
    <div ref={ref} className="mx-auto mt-16 max-w-[1180px] px-5 sm:px-6">
      <div className="relative border-y border-line py-8 sm:py-10">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between md:gap-6">
          {stats.map((s, i) => (
            <div key={s.label} className="flex justify-center md:contents">
              {i > 0 && <span aria-hidden className="hidden self-center font-mono text-[14px] text-ink-3 md:block">+</span>}
              <motion.div
                initial={reduce ? false : { opacity: 0, y: 12 }}
                animate={run || reduce ? { opacity: 1, y: 0 } : undefined}
                transition={{ duration: 0.6, delay: i * 0.12, ease: EASE }}
                className="flex flex-col items-center gap-3 text-center md:flex-row md:items-start md:gap-4 md:text-left"
              >
                <div
                  className={`relative font-display text-[clamp(56px,6vw,84px)] font-light leading-[0.9] tracking-[-0.04em] ${i === 1 ? "text-green" : "text-ink"} ${i === 2 ? "md:mr-2" : ""}`}
                >
                  <CountUp to={s.value} from={i === 2 ? 9 : 0} run={run} reduce={reduce} lang={lang} delay={0.15 + i * 0.12} />
                  {i === 2 && (
                    <svg viewBox="0 0 120 100" preserveAspectRatio="none" className="pointer-events-none absolute left-1/2 top-[50%] h-[1.15em] w-[1.1em] -translate-x-1/2 -translate-y-1/2" aria-hidden>
                      <motion.path
                        d="M78 12 C 52 2, 18 14, 14 46 C 10 80, 50 96, 80 86 C 108 76, 112 40, 96 22 C 88 13, 74 9, 62 10"
                        fill="none"
                        stroke="#19c37d"
                        strokeWidth="3"
                        strokeLinecap="round"
                        vectorEffect="non-scaling-stroke"
                        initial={reduce ? false : { pathLength: 0 }}
                        animate={run || reduce ? { pathLength: 1 } : undefined}
                        transition={{ duration: 0.8, delay: 1.3, ease: [0.4, 0.1, 0.2, 1] }}
                      />
                    </svg>
                  )}
                </div>
                <div className="flex flex-col items-center gap-2.5 md:items-start md:pt-1.5">
                  <div className="max-w-[260px] font-display text-[clamp(18px,1.6vw,22px)] md:max-w-[200px] leading-[1.15] tracking-[-0.03em] text-ink">{s.label}</div>
                  {i === 0 && <DotsLine run={run || reduce} />}
                  {i === 1 && <ChecksLine chips={s.chips ?? []} run={run} reduce={reduce} />}
                  {i === 2 && <NoErpLine chip={s.chips?.[0] ?? "erp"} run={run} reduce={reduce} />}
                </div>
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

const TICKS = ["g", "g", "g", "g", "a", "g", "g", "g", "g", "g", "g", "g"];

/** four engines → one record */
export function Agents() {
  const { lang } = useLang();
  const v = more[lang].venn;
  const stats = more[lang].stats;
  const reduce = !!useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { once: true, amount: 0.25 });

  const viz = [<GraphViz key="g" />, <RippleViz key="r" reduce={reduce} />, <LedgerViz key="l" reduce={reduce} />, <ScoreViz key="s" run={seen} reduce={reduce} />];
  const show = (delay: number) =>
    reduce
      ? {}
      : { initial: { opacity: 0, y: 14 }, animate: seen ? { opacity: 1, y: 0 } : undefined, transition: { duration: 0.55, ease: EASE, delay } };

  return (
    <section id="agents" className="bg-paper py-20 md:py-28">
      <SectionHead kicker={v.kicker} title={v.title} sub={v.sub} />

      <div ref={ref} className="mx-auto mt-10 max-w-[560px] px-5 sm:px-6 lg:max-w-[1120px]">
        {/* the chain */}
        <div className="grid gap-6 lg:grid-cols-4 lg:gap-5">
          {v.engines.map((e, i) => (
            <motion.div key={i} {...show(i * 0.18)} className="relative">
              <div className="flex h-full flex-col rounded-[14px] bg-white p-4 shadow-[0_10px_24px_-18px_rgba(0,0,0,0.35)] ring-1 ring-line">
                <div className="flex flex-wrap items-baseline justify-between gap-x-2">
                  <div className="flex items-baseline gap-2">
                    <span className="font-mono text-[12px] text-green">{pad(i + 1)}</span>
                    <span className="font-display text-[26px] leading-none tracking-[-0.04em] text-ink">{e.name}</span>
                  </div>
                  {i > 0 && (
                    <span className="whitespace-nowrap font-hand text-[18px] leading-none text-green">
                      ← {v.needs} {pad(i)}
                    </span>
                  )}
                </div>
                <p className="mt-1.5 text-[14px] leading-snug text-ink-2">{e.does}</p>
                <div className="dot-grid mt-3 h-[92px] rounded-[10px] bg-paper/70 px-1.5 ring-1 ring-line">{viz[i]}</div>
                <div className="mt-3 flex flex-wrap items-center gap-1.5">
                  <span className="rounded-full bg-[#E9FBF2] px-2 py-0.5 font-mono text-[11px] text-green ring-1 ring-[#19c37d]/40">
                    {v.agentWord} · {e.agent}
                  </span>
                </div>
                <div className="mt-2 flex flex-wrap items-center gap-1.5">
                  <span className="font-mono text-[10.5px] text-ink-3">{i === 3 ? v.forLabel : v.readsLabel}</span>
                  {e.reads.map((r) => (
                    <span key={r} className="whitespace-nowrap rounded-full bg-paper px-2 py-0.5 text-[12px] text-ink-2 ring-1 ring-line">
                      {r}
                    </span>
                  ))}
                </div>
              </div>
              {/* arrow to the next step: right on desktop, down on mobile */}
              {i < 3 && (
                <div className="absolute -right-[18px] top-1/2 z-10 hidden -translate-y-1/2 lg:block">
                  <Arrow dir="right" />
                </div>
              )}
              <div className="absolute -bottom-[20px] left-1/2 z-10 -translate-x-1/2 lg:hidden">
                <Arrow dir="down" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* all four feed one record (desktop funnel) */}
        <svg viewBox="0 0 1000 70" preserveAspectRatio="none" className="hidden h-[70px] w-full lg:block" aria-hidden>
          {["M118 0 C118 40, 500 26, 500 70", "M373 0 C373 40, 500 36, 500 70", "M627 0 C627 40, 500 36, 500 70", "M882 0 C882 40, 500 26, 500 70"].map((d, i) => (
            <g key={d}>
              <path d={d} fill="none" stroke="#c9c6be" strokeWidth="1.3" strokeDasharray="4 4" vectorEffect="non-scaling-stroke" />
              <path d={d} fill="none" stroke="#19C37D" strokeWidth="2" vectorEffect="non-scaling-stroke" className="tree-pulse" style={{ animationDelay: `${i * 0.35}s` }} />
            </g>
          ))}
        </svg>

        {/* the record */}
        <motion.div {...show(0.85)} className="group relative mx-auto mt-6 max-w-[760px] p-[6px] lg:mt-0">
          <Brackets size={10} className="text-ink-3" />
          <div className="rounded-[16px] bg-white p-5 shadow-[0_24px_50px_-30px_rgba(0,0,0,0.45)] ring-1 ring-line sm:p-6">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <LogoMark className="size-7" />
              <span className="font-hand text-[24px] leading-none text-green">{v.record.label}</span>
              <span className="ml-auto font-mono text-[12px] text-ink-2">{v.record.factory}</span>
            </div>
            <div className="mt-5 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <div className="flex items-baseline gap-1.5">
                  <span className="font-display text-[64px] font-semibold leading-[0.9] tracking-[-0.05em] text-ink">87</span>
                  <span className="font-mono text-[13px] text-ink-3">/100</span>
                  <span className="ml-1 text-[14px] font-semibold text-green-2">↑2</span>
                </div>
                <div className="mt-1 font-mono text-[11.5px] text-ink-3">{v.record.score}</div>
              </div>
              <div>
                <div className="flex gap-[5px]">
                  {TICKS.map((t, i) => (
                    <motion.span
                      key={i}
                      initial={reduce ? false : { scale: 0 }}
                      animate={seen ? { scale: 1 } : undefined}
                      transition={{ type: "spring", stiffness: 380, damping: 20, delay: 1.1 + i * 0.05 }}
                      className={`size-[15px] rounded-[4px] sm:size-[18px] ${t === "a" ? "bg-amber" : "bg-green-2"}`}
                    />
                  ))}
                </div>
                <div className="mt-1.5 font-mono text-[11.5px] text-ink-3">{v.record.ticks}</div>
              </div>
            </div>
            <div className="mt-5 flex flex-wrap gap-1.5 border-t border-dashed border-line pt-4">
              {v.record.checks.map((c) => (
                <span key={c} className="rounded-full bg-[#E9FBF2] px-2.5 py-0.5 font-mono text-[11.5px] text-green ring-1 ring-[#19c37d]/40">
                  {c}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      {/* stats row: each number counts in and gets a tiny proof */}
      <StatsRow stats={stats} lang={lang} reduce={reduce} />
    </section>
  );
}

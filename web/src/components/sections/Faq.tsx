"use client";

import { useEffect, useState, type ReactNode } from "react";
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from "motion/react";
import { useLang } from "@/lib/lang";
import type { Lang } from "@/content/copy";
import { sections, type FaqLabels, type FaqViz } from "@/content/sections";
import { SectionHead } from "@/components/primitives/SectionHead";
import { Brackets } from "@/components/primitives/Brackets";
import { LogoMark } from "@/components/brand/Logo";
import { react } from "@/lib/mascot";

const EASE = [0.2, 0.8, 0.2, 1] as const;
const pad = (n: number) => String(n).padStart(2, "0");

/* ---------- tiny icon set (16px grid, stroke) ---------- */
const I = {
  eye: (
    <>
      <path d="M1.5 8S3.9 3.5 8 3.5 14.5 8 14.5 8 12.1 12.5 8 12.5 1.5 8 1.5 8z" />
      <circle cx="8" cy="8" r="2" />
    </>
  ),
  lock: (
    <>
      <rect x="3.5" y="7" width="9" height="6.5" rx="1" />
      <path d="M5.5 7V5a2.5 2.5 0 0 1 5 0v2" />
    </>
  ),
  unlock: (
    <>
      <rect x="3.5" y="7" width="9" height="6.5" rx="1" />
      <path d="M5.5 7V5a2.5 2.5 0 0 1 4.8-1" />
    </>
  ),
  factory: <path d="M2 13.5V7l3 2V7l3 2V7l3 2V2.5h2.5v11z" />,
  bag: (
    <>
      <path d="M3.5 5.5h9l-.8 8H4.3z" />
      <path d="M6 5.5v-1a2 2 0 0 1 4 0v1" />
    </>
  ),
  anchor: (
    <>
      <circle cx="8" cy="3.5" r="1.5" />
      <path d="M8 5v8.5M5.5 7.5h5M2.5 9.5c0 2.3 2.5 4 5.5 4s5.5-1.7 5.5-4" />
    </>
  ),
  check: <path d="M3.5 8.5l3 3 6-7" />,
  cross: <path d="M4.5 4.5l7 7M11.5 4.5l-7 7" />,
  sheet: (
    <>
      <rect x="2.5" y="2.5" width="11" height="11" rx="1.5" />
      <path d="M2.5 6.5h11M2.5 10h11M6.5 2.5v11" />
    </>
  ),
  mail: (
    <>
      <rect x="2" y="3.5" width="12" height="9" rx="1.5" />
      <path d="M2.5 4.5 8 9l5.5-4.5" />
    </>
  ),
  doc: (
    <>
      <path d="M4 2h5.5L12 4.5V14H4z" />
      <path d="M6 7h4M6 9.5h4M6 12h2.5" />
    </>
  ),
  box: (
    <>
      <path d="M2.5 5 8 2.5 13.5 5v6.5L8 14l-5.5-2.5z" />
      <path d="M2.5 5 8 7.5 13.5 5M8 7.5V14" />
    </>
  ),
  person: (
    <>
      <circle cx="8" cy="5" r="2.5" />
      <path d="M3 14c.5-2.8 2.5-4.3 5-4.3s4.5 1.5 5 4.3" />
    </>
  ),
  clock: (
    <>
      <circle cx="8" cy="8" r="5.5" />
      <path d="M8 5v3.2l2 1.3" />
    </>
  ),
  trend: <path d="M2 12.5 6 8.5l2.5 2.5L14 5.5M10.5 5.5H14V9" />,
  bolt: <path d="M9 1.5 3.5 9H8l-1 5.5L12.5 7H8z" />,
  shield: <path d="M8 1.8 13 3.8v4c0 3.2-2.2 5.3-5 6.4-2.8-1.1-5-3.2-5-6.4v-4z" />,
  replay: (
    <>
      <path d="M3 8a5 5 0 1 0 1.5-3.6" />
      <path d="M2.5 2.5v2.8h2.8" />
    </>
  ),
  left: <path d="M10 3.5 5.5 8l4.5 4.5" />,
  right: <path d="M6 3.5 10.5 8 6 12.5" />,
};

function Svg({ children, className = "size-4" }: { children: ReactNode; className?: string }) {
  return (
    <svg viewBox="0 0 16 16" className={className} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      {children}
    </svg>
  );
}

function Tile({ children, tone = "plain" }: { children: ReactNode; tone?: "plain" | "green" | "muted" }) {
  const cls =
    tone === "green" ? "bg-[#E9FBF2] text-green ring-[#19c37d]/40" : tone === "muted" ? "bg-paper-2 text-ink-3 ring-line" : "bg-paper text-ink ring-line";
  return <span className={`grid size-7 shrink-0 place-items-center rounded-[8px] ring-1 transition-colors duration-300 ${cls}`}>{children}</span>;
}

function Pill({ on, children, className = "" }: { on: boolean; children: ReactNode; className?: string }) {
  return (
    <span
      className={`shrink-0 whitespace-nowrap rounded-full px-2 py-0.5 text-[11.5px] ring-1 transition-colors duration-300 ${
        on ? "bg-[#E9FBF2] text-green ring-[#19c37d]/40" : "bg-paper-2 text-ink-3 ring-line"
      } ${className}`}
    >
      {children}
    </span>
  );
}

const card = "rounded-[12px] bg-white shadow-[0_10px_24px_-18px_rgba(0,0,0,0.35)] ring-1 ring-line";

/* ---------- one visual proof per answer ---------- */
type VizProps = { l: FaqLabels; reduce: boolean; lang: Lang };

const bnNum = (n: number) => n.toLocaleString("en-US").replace(/\d/g, (d) => "০১২৩৪৫৬৭৮৯"[+d]);

function SampleTag({ children }: { children: ReactNode }) {
  return <span className="ml-auto shrink-0 rounded-full bg-paper-2 px-1.5 py-0.5 font-mono text-[10px] text-ink-3 ring-1 ring-line">{children}</span>;
}

function Tick({ tone = "green" }: { tone?: "green" | "muted" }) {
  return (
    <span className={`grid size-4 shrink-0 place-items-center rounded-full ${tone === "green" ? "bg-green-2 text-white" : "bg-paper-2 text-ink-3 ring-1 ring-line"}`}>
      <Svg className="size-2.5">{I.check}</Svg>
    </span>
  );
}

function Stamp({ children, delay, reduce }: { children: ReactNode; delay: number; reduce: boolean }) {
  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, scale: 0.85 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: reduce ? 0 : delay, type: "spring", stiffness: 320, damping: 18 }}
      className="mt-3 flex justify-center"
    >
      <span className="inline-flex items-center gap-1.5 rounded-full bg-ink px-3 py-1 text-[12.5px] text-white">
        <Svg className="size-3.5">{I.lock}</Svg>
        {children}
      </span>
    </motion.div>
  );
}

/** one question, answered from evidence: running today, its on-time record, how it handled november */
function DeliverViz({ l, reduce }: VizProps) {
  const at = (k: number) => (reduce ? 0 : 0.25 + k * 0.3);
  return (
    <div className={`${card} w-full max-w-[340px] p-3.5`}>
      <div className="flex items-center gap-2">
        <Tile>
          <Svg className="size-3.5">{I.factory}</Svg>
        </Tile>
        <span className="min-w-0 truncate font-mono text-[11.5px] text-ink-2">{l.factory}</span>
        <SampleTag>{l.sample}</SampleTag>
      </div>
      <div className="mt-3 flex items-center justify-between gap-3">
        <span className="font-display text-[23px] leading-none tracking-[-0.02em] text-ink">{l.canDeliver}</span>
        <motion.span
          initial={reduce ? false : { scale: 0, rotate: -14 }}
          animate={{ scale: 1, rotate: -4 }}
          transition={{ delay: at(3), type: "spring", stiffness: 380, damping: 14 }}
          className="shrink-0 rounded-full bg-green-2 px-3 py-1 text-[15px] font-medium text-white"
        >
          {l.yes}
        </motion.span>
      </div>
      <div className="mt-3 space-y-1.5 border-t border-dashed border-line pt-3">
        {[l.runningToday, l.onTime, l.keptRunning].map((t, i) => (
          <motion.div key={t} initial={reduce ? false : { opacity: 0, x: -6 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: at(i), duration: 0.3, ease: EASE }} className="flex items-center gap-2">
            <Tick />
            <span className="text-[13px] text-ink">{t}</span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

/** buyers pay per report (the price comes from the pricing section); factories never pay */
function PaysViz({ l, reduce, lang }: VizProps) {
  const plan = sections[lang].pricing.plans.find((p) => p.usd > 0 && !p.each);
  const price = plan ? (lang === "bn" ? `৳${bnNum(plan.bdt)}` : `$${plan.usd}`) : "";
  const rows = [
    {
      icon: I.bag,
      who: l.buyers,
      tag: (
        <span className="shrink-0 whitespace-nowrap rounded-full bg-ink px-2.5 py-0.5 text-[12px] text-white">
          {price} <span className="text-white/55">· {l.perReport}</span>
        </span>
      ),
    },
    { icon: I.factory, who: l.factories, tag: <Pill on>{l.free}</Pill> },
  ];
  return (
    <div className="w-full max-w-[340px] space-y-2">
      {rows.map((r, i) => (
        <motion.div
          key={r.who}
          initial={reduce ? false : { opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: reduce ? 0 : 0.2 + i * 0.3, duration: 0.35, ease: EASE }}
          className={`${card} flex items-center gap-2.5 px-2.5 py-2`}
        >
          <Tile tone={i === 0 ? "plain" : "green"}>
            <Svg className="size-3.5">{r.icon}</Svg>
          </Tile>
          <span className="min-w-0 flex-1 text-[13.5px] leading-snug text-ink">{r.who}</span>
          {r.tag}
        </motion.div>
      ))}
    </div>
  );
}

// a sample november: running all 18 days, through a two-day gas cut
const NOV_GAS = [5, 6];

/** november, day by day: every bar green, two days under a gas cut, and the month becomes proof */
function JoinViz({ l, reduce }: VizProps) {
  return (
    <div className={`${card} w-full max-w-[340px] p-3.5`}>
      <div className="flex items-center font-mono text-[11px] text-ink-3">
        <span>{l.november}</span>
        <SampleTag>{l.sample}</SampleTag>
      </div>
      <div className="mt-3 grid grid-cols-[repeat(18,minmax(0,1fr))] items-end gap-[3px]">
        {Array.from({ length: 18 }, (_, i) => {
          const gas = NOV_GAS.includes(i);
          return (
            <div key={i} className="flex flex-col items-center gap-1">
              <span className={`size-1.5 rounded-full ${gas ? "bg-amber" : "bg-transparent"}`} />
              <motion.span
                initial={reduce ? false : { scaleY: 0 }}
                animate={{ scaleY: 1 }}
                transition={{ delay: reduce ? 0 : 0.15 + i * 0.045, duration: 0.25, ease: EASE }}
                className="h-8 w-full origin-bottom rounded-[3px] bg-green-2"
              />
            </div>
          );
        })}
      </div>
      <div className="mt-2 flex items-center gap-3 text-[11.5px] text-ink-2">
        <span className="flex items-center gap-1.5">
          <span className="size-2 rounded-[2px] bg-green-2" />
          {l.running}
        </span>
        <span className="flex items-center gap-1.5">
          <span className="size-1.5 rounded-full bg-amber" />
          {l.gasCut}
        </span>
      </div>
      <Stamp delay={1.2} reduce={reduce}>
        {l.proof}
      </Stamp>
    </div>
  );
}

/** a one-page report: six things tick in, then it's frozen */
function ReportViz({ l, reduce }: VizProps) {
  const icons = [I.factory, I.trend, I.bolt, I.clock, I.shield, I.replay];
  return (
    <div className={`${card} w-full max-w-[360px] p-3.5`}>
      <div className="flex items-center gap-2">
        <Svg className="size-4 text-ink-2">{I.doc}</Svg>
        <span className="text-[13.5px] font-medium text-ink">{l.reportTitle}</span>
        <SampleTag>{l.sample}</SampleTag>
      </div>
      <div className="mt-1 font-mono text-[11px] text-ink-3">{l.factory}</div>
      <div className="mt-3 grid grid-cols-1 gap-x-3 gap-y-1.5 border-t border-dashed border-line pt-3 min-[380px]:grid-cols-2">
        {l.reportItems.map((t, i) => (
          <motion.div key={t} initial={reduce ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: reduce ? 0 : 0.2 + i * 0.14, duration: 0.3 }} className="flex items-center gap-1.5">
            <Svg className="size-3.5 shrink-0 text-green">{icons[i]}</Svg>
            <span className="min-w-0 text-[12.5px] leading-snug text-ink">{t}</span>
          </motion.div>
        ))}
      </div>
      <Stamp delay={1.2} reduce={reduce}>
        {l.frozen}
      </Stamp>
    </div>
  );
}

/** november in public numbers: $254m of orders left, while on 1 nov only 529 of 2,134 factories were disrupted */
function NowViz({ l, reduce }: VizProps) {
  const hit = (529 / 2134) * 100;
  return (
    <div className={`${card} w-full max-w-[340px] p-3.5`}>
      <div className="flex flex-wrap items-baseline gap-x-2">
        <span className="font-display text-[34px] leading-none tracking-[-0.03em] text-risk">{l.money}</span>
        <span className="text-[13px] text-ink-2">{l.ordersLeft}</span>
      </div>
      <div className="mt-3.5 font-mono text-[11px] text-ink-3">{l.onDay}</div>
      <div className="mt-1.5 flex h-3 gap-[2px] overflow-hidden rounded-full">
        <motion.span className="h-full rounded-l-full bg-risk" initial={reduce ? false : { width: 0 }} animate={{ width: `${hit}%` }} transition={{ delay: reduce ? 0 : 0.3, duration: 0.6, ease: EASE }} />
        <motion.span className="h-full flex-1 origin-left rounded-r-full bg-green-2" initial={reduce ? false : { scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: reduce ? 0 : 0.7, duration: 0.8, ease: EASE }} />
      </div>
      <div className="mt-1.5 flex justify-between gap-2 text-[12px] text-ink-2">
        <span>
          <span className="font-medium text-risk">{l.disruptedN}</span> {l.disrupted}
        </span>
        <span>
          <span className="font-medium text-green">{l.notDisruptedN}</span> {l.notDisrupted}
        </span>
      </div>
      <div className="mt-3 border-t border-dashed border-line pt-2 font-mono text-[10.5px] text-ink-3">{l.sourceNote}</div>
    </div>
  );
}

/** the factory's claim only counts once the buyer and customs agree — then it's locked */
function FakeViz({ l, reduce }: VizProps) {
  const at = (k: number) => (reduce ? 0 : 0.25 + k * 0.45);
  const steps = [
    { icon: I.factory, text: l.factorySays, sub: l.shipped, check: false },
    { icon: I.bag, text: l.buyer, check: true },
    { icon: I.anchor, text: l.customs, check: true },
  ];
  return (
    <div className="w-full max-w-[340px]">
      <div className="relative space-y-2.5">
        <span aria-hidden className="absolute bottom-4 left-[20px] top-4 border-l border-dashed border-ink-3/70" />
        {steps.map((s, i) => (
          <motion.div
            key={s.text}
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: at(i) - 0.2 > 0 ? at(i) - 0.2 : 0, duration: 0.3 }}
            className={`${card} relative flex items-center gap-2.5 py-1 pl-1.5 pr-2`}
          >
            <Tile tone={s.check ? "plain" : "muted"}>
              <Svg className="size-3.5">{s.icon}</Svg>
            </Tile>
            <span className="min-w-0 text-[13.5px] leading-tight text-ink">
              {s.text}
              {s.sub && <span className="font-mono text-[11.5px] text-ink-3"> · {s.sub}</span>}
            </span>
            <span className="ml-auto grid size-5 shrink-0 place-items-center">
              {s.check ? (
                <motion.span
                  initial={reduce ? false : { scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: at(i) + 0.25, type: "spring", stiffness: 420, damping: 16 }}
                  className="grid size-5 place-items-center rounded-full bg-green-2 text-white"
                >
                  <Svg className="size-3">{I.check}</Svg>
                </motion.span>
              ) : (
                <span className="grid size-5 place-items-center rounded-full border border-dashed border-ink-3 font-mono text-[10px] text-ink-3">?</span>
              )}
            </span>
          </motion.div>
        ))}
      </div>
      <Stamp delay={at(3)} reduce={reduce}>
        {l.locked}
      </Stamp>
    </div>
  );
}

function Down({ reduce }: { reduce: boolean }) {
  return (
    <svg viewBox="0 0 12 18" className="mx-auto h-[18px] w-3" fill="none" aria-hidden>
      <path d="M6 1v13" stroke="#19c37d" strokeWidth="1.5" strokeDasharray="3 2.5" className={reduce ? "" : "flow-dash"} />
      <path d="M2.5 11.5 6 15l3.5-3.5" stroke="#19c37d" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** not a wrapper: verified sources → four agents → a record nobody can rewrite */
function MoatViz({ l, reduce }: VizProps) {
  const at = (k: number) => (reduce ? 0 : 0.15 + k * 0.1);
  return (
    <div className="w-full max-w-[360px]">
      <div className="font-mono text-[10.5px] text-ink-3">{l.verified}</div>
      <div className="mt-1 flex flex-wrap gap-1">
        {l.sources.map((s, i) => (
          <motion.span
            key={s}
            initial={reduce ? false : { opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: at(i), duration: 0.25 }}
            className="inline-flex items-center gap-1 rounded-full bg-white py-0.5 pl-1 pr-2 text-[11.5px] text-ink ring-1 ring-line"
          >
            <Tick />
            {s}
          </motion.span>
        ))}
      </div>
      <Down reduce={reduce} />
      <div className={`${card} p-2`}>
        <div className="px-0.5 font-mono text-[10.5px] text-ink-3">{l.agentsTitle}</div>
        <div className="mt-1 grid grid-cols-2 gap-1.5">
          {l.agents.map((a, i) => (
            <motion.div
              key={a.name}
              initial={reduce ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: at(6 + i), duration: 0.3 }}
              className="rounded-[8px] bg-paper px-2 py-1.5 ring-1 ring-line"
            >
              <div className="text-[12.5px] font-medium leading-tight text-ink">{a.name}</div>
              <div className="mt-0.5 text-[11px] leading-tight text-ink-3">{a.does}</div>
            </motion.div>
          ))}
        </div>
      </div>
      <Down reduce={reduce} />
      <motion.div initial={reduce ? false : { opacity: 0, scale: 0.85 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: at(11), type: "spring", stiffness: 320, damping: 18 }} className="flex justify-center">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-ink px-3 py-1 text-[12.5px] text-white">
          <Svg className="size-3.5">{I.lock}</Svg>
          {l.record}
          <span className="text-white/55">· {l.recordNote}</span>
        </span>
      </motion.div>
    </div>
  );
}

const VIZ: Record<FaqViz, (p: VizProps) => ReactNode> = {
  deliver: DeliverViz,
  pays: PaysViz,
  join: JoinViz,
  report: ReportViz,
  now: NowViz,
  fake: FakeViz,
  moat: MoatViz,
};

function Proof({ kind, l, reduce, lang, className = "" }: { kind: FaqViz; l: FaqLabels; reduce: boolean; lang: Lang; className?: string }) {
  const V = VIZ[kind];
  // min-height, never a fixed height: if a label runs long the panel grows instead of cropping
  return (
    <div className={`dot-grid grid place-items-center rounded-[12px] bg-paper/70 p-2.5 ring-1 ring-line sm:p-4 ${className}`}>
      <V l={l} reduce={reduce} lang={lang} />
    </div>
  );
}

/** tab list + answer stage (desktop) / accordion (mobile). every answer ships with a tiny proof. */
export function Faq() {
  const { lang } = useLang();
  const f = sections[lang].faq;
  const reduce = useReducedMotion() ?? false;
  const n = f.items.length;
  const [active, setActive] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(true);
  const it = f.items[active];

  const pick = (i: number) => {
    if (i === active) setMobileOpen((o) => !o);
    else {
      react("faqPick");
      setActive(i);
      setMobileOpen(true);
    }
  };
  const step = (d: number) => {
    setActive((a) => (a + d + n) % n);
    setMobileOpen(true);
  };

  // deep links from anywhere (e.g. the footer): #faq-public, #faq-workers … open that answer
  useEffect(() => {
    const open = (viz: string | undefined) => {
      const i = f.items.findIndex((x) => x.viz === viz);
      if (i < 0) return;
      setActive(i);
      setMobileOpen(true);
      // jump after the answer has swapped (a smooth scroll gets cancelled when content above it resizes)
      requestAnimationFrame(() =>
        requestAnimationFrame(() => {
          const el = document.getElementById("faq");
          if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 72 });
        }),
      );
    };
    const fromHash = () => open(window.location.hash.match(/^#faq-([a-z]+)$/)?.[1]);
    const fromEvent = (e: Event) => open((e as CustomEvent<string>).detail);
    fromHash();
    window.addEventListener("hashchange", fromHash);
    window.addEventListener("faq:open", fromEvent);
    return () => {
      window.removeEventListener("hashchange", fromHash);
      window.removeEventListener("faq:open", fromEvent);
    };
  }, [f.items]);

  const swap = reduce
    ? { initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 } }
    : {
        initial: { opacity: 0, y: 8, filter: "blur(6px)" },
        animate: { opacity: 1, y: 0, filter: "blur(0px)" },
        exit: { opacity: 0, y: -6, filter: "blur(6px)" },
      };

  return (
    <section id="faq" className="bg-paper py-20 md:py-28">
      <SectionHead kicker={f.kicker} title={f.title} />

      <div className="mx-auto mt-6 grid max-w-[1120px] gap-10 px-5 sm:px-6 lg:mt-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:items-start">
        {/* questions */}
        <div>
          <LayoutGroup id="faq">
            <ul className="border-y border-line">
              {f.items.map((q, i) => {
                const on = i === active;
                const open = on && mobileOpen;
                return (
                  <li
                    key={q.viz}
                    className={`relative border-line [&:not(:first-child)]:border-t ${open ? "max-lg:my-1.5 max-lg:rounded-[14px] max-lg:border-t-0 max-lg:bg-white max-lg:ring-1 max-lg:ring-line" : ""}`}
                  >
                    {on && (
                      <motion.span
                        layoutId="faq-active"
                        aria-hidden
                        transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 36 }}
                        className="absolute inset-x-0 inset-y-1 hidden rounded-[12px] bg-white shadow-[0_8px_20px_-14px_rgba(0,0,0,0.3)] ring-1 ring-line lg:block"
                      />
                    )}
                    <button
                      type="button"
                      onClick={() => pick(i)}
                      aria-expanded={open}
                      aria-controls={`faq-a-${i}`}
                      className="group relative flex w-full items-center gap-4 px-4 py-[18px] text-left"
                    >
                      <span className={`font-mono text-[12px] tabular-nums transition-colors ${on ? "text-green" : "text-ink-3"}`}>{pad(i + 1)}</span>
                      <span className={`flex-1 text-[17px] leading-snug transition-colors sm:text-[18px] ${on ? "text-ink" : "text-ink-2 group-hover:text-ink"}`}>{q.q}</span>
                      {/* mobile: plus → close */}
                      <motion.span
                        animate={{ rotate: open ? 45 : 0 }}
                        transition={{ duration: reduce ? 0 : 0.25, ease: EASE }}
                        className="text-[22px] leading-none text-ink-2 lg:hidden"
                        aria-hidden
                      >
                        +
                      </motion.span>
                      {/* desktop: arrow on the active row */}
                      <span aria-hidden className={`hidden transition-colors lg:block ${on ? "text-green" : "text-transparent group-hover:text-ink-3"}`}>
                        <Svg className="size-4">{I.right}</Svg>
                      </span>
                    </button>

                    {/* mobile accordion body */}
                    <AnimatePresence initial={false}>
                      {open && (
                        <motion.div
                          id={`faq-a-${i}`}
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: reduce ? 0 : 0.3, ease: EASE }}
                          className="relative overflow-hidden lg:hidden"
                        >
                          <div className="px-3 pb-3">
                            <p className="px-1 text-[16px] leading-relaxed text-ink-2">{q.a}</p>
                            <Proof kind={q.viz} l={f.labels} reduce={reduce} lang={lang} className="mt-3 min-h-[184px]" />
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </li>
                );
              })}
            </ul>
          </LayoutGroup>

          <a href="#demo" className="group mt-6 inline-flex items-center gap-2 font-hand text-[22px] leading-none text-green">
            {f.more}
            <svg viewBox="0 0 34 14" className="h-3.5 w-[34px]" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <path d="M1.5 8.5c8-3.5 18-4.5 29-1.5" />
              <path d="M25.5 2.5l5.5 4.5-6 4" />
            </svg>
          </a>
        </div>

        {/* answer stage (desktop) */}
        <div className="hidden lg:sticky lg:top-24 lg:block">
          <div className="group relative p-[6px]">
            <Brackets size={10} className="text-ink-3" />
            <div className="flex min-h-[452px] flex-col rounded-[16px] bg-white p-6 shadow-[0_40px_80px_-50px_rgba(0,0,0,0.45)] ring-1 ring-line">
              <div className="flex items-center gap-2">
                <LogoMark className="size-6" />
                <span className="text-[14px] font-medium text-ink">{f.says}</span>
                <span className="ml-auto font-mono text-[12px] tabular-nums text-ink-3">
                  {pad(active + 1)} / {pad(n)}
                </span>
              </div>

              <div aria-live="polite" className="mt-5 flex-1">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={`${lang}-${active}`}
                    {...swap}
                    transition={{ duration: reduce ? 0.15 : 0.3, ease: EASE }}
                  >
                    <p className="min-h-[2.4em] font-display text-[27px] leading-[1.18] tracking-[-0.03em] text-ink">{it.a}</p>
                    <Proof kind={it.viz} l={f.labels} reduce={reduce} lang={lang} className="mt-4 min-h-[212px]" />
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="mt-5 flex items-center gap-3 border-t border-dashed border-line pt-4">
                <button type="button" onClick={() => step(-1)} aria-label={f.prev} className="grid size-9 place-items-center rounded-full bg-white text-ink ring-1 ring-line transition-colors hover:bg-paper">
                  <Svg className="size-4">{I.left}</Svg>
                </button>
                <button type="button" onClick={() => step(1)} aria-label={f.next} className="grid size-9 place-items-center rounded-full bg-white text-ink ring-1 ring-line transition-colors hover:bg-paper">
                  <Svg className="size-4">{I.right}</Svg>
                </button>
                <div className="ml-auto flex items-center gap-1.5">
                  {f.items.map((q, i) => (
                    <button
                      key={q.viz}
                      type="button"
                      onClick={() => setActive(i)}
                      aria-label={q.q}
                      className={`h-1.5 rounded-full transition-all duration-300 ${i === active ? "w-6 bg-green-2" : "w-1.5 bg-line hover:bg-ink-3"}`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

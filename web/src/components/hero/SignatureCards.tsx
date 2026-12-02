"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";

// Three small cards under the headline, each one thing the product does, on sample data:
// a gas shock in one belt, a factory checking in from its phone, and a factory's record.

const EASE = [0.2, 0.8, 0.2, 1] as const;

// gas pressure over the last 24 hours: steady, then the drop at 06:10
const GAS = [74, 78, 76, 80, 77, 79, 75, 78, 81, 77, 76, 79, 78, 74, 77, 80, 76, 78, 75, 77, 79, 76, 78, 74, 61, 38, 24, 21, 19, 22, 20, 18, 21, 19, 20, 22];
const DROP = 24;

// the last 48 shipments: two late, both waiting on the buyer's approval
const RECORD = Array.from({ length: 48 }, (_, i) => (i === 17 || i === 38 ? "late" : "ok"));

function Card({ title, tag, children, meta, action, delay }: { title: string; tag: string; children: ReactNode; meta: string; action: string; delay: number }) {
  const reduce = useReducedMotion();
  return (
    <motion.article
      initial={reduce ? false : { opacity: 0, y: 18, filter: "blur(6px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, delay, ease: EASE }}
      className="sig-card"
    >
      <header className="flex items-center gap-2 border-b border-line px-4 py-3">
        <span className="text-[13px] font-medium text-ink">{title}</span>
        <svg viewBox="0 0 16 16" className="size-3.5 text-ink-3" fill="none" aria-hidden>
          <circle cx="8" cy="8" r="6.2" stroke="currentColor" strokeWidth="1.2" />
          <path d="M8 7.2v3.6M8 5.2v.1" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
        <span className="ml-auto rounded-full bg-paper px-2 py-0.5 font-mono text-[10.5px] text-ink-2 ring-1 ring-line">{tag}</span>
        <svg viewBox="0 0 16 16" className="size-3.5 text-ink-3" fill="none" aria-hidden>
          <path d="M3 5h10M3 11h10M6 3.5v3M10 9.5v3" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
        </svg>
        <svg viewBox="0 0 16 16" className="size-3 text-ink-3" fill="none" aria-hidden>
          <path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      </header>
      <div className="px-4 pb-4 pt-3.5">{children}</div>
      <footer className="flex items-center gap-2 border-t border-line px-4 py-2.5">
        <span className="text-ink-3">⋮</span>
        <span className="font-mono text-[10.5px] text-ink-3">{meta}</span>
        <span className="ml-auto inline-flex items-center gap-1.5 rounded-full bg-accent px-3 py-1.5 text-[12px] font-medium text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.25)]">
          {action}
          <svg viewBox="0 0 16 16" className="size-3" fill="none" aria-hidden>
            <path d="M3 8h9m0 0L8.5 4.5M12 8l-3.5 3.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
      </footer>
    </motion.article>
  );
}

function Label({ left, right }: { left: string; right?: string }) {
  return (
    <div className="flex items-center justify-between font-mono text-[10.5px] text-ink-3">
      <span>{left}</span>
      {right && <span>{right}</span>}
    </div>
  );
}

function GasCard() {
  const reduce = useReducedMotion();
  return (
    <Card title="gas supply" tag="gazipur belt" meta="updated 09:40" action="see plans" delay={0.05}>
      <Label left="pressure · last 24 h" right="06:10 drop" />
      <div className="mt-2 flex items-baseline gap-2">
        <span className="font-display text-[40px] leading-none text-ink">low</span>
        <span className="rounded-full bg-[#fff0e8] px-2 py-0.5 text-[11.5px] text-accent-ink ring-1 ring-accent/25">since 06:10</span>
      </div>
      <div className="mt-3 flex h-14 items-end gap-[3px]">
        {GAS.map((h, i) => (
          <motion.span
            key={i}
            className={`flex-1 rounded-[2px] ${i >= DROP ? "bg-accent" : "bg-ink/15"}`}
            initial={reduce ? false : { height: 0 }}
            whileInView={{ height: `${h}%` }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 + i * 0.02, ease: EASE }}
            style={reduce ? { height: `${h}%` } : undefined}
          />
        ))}
      </div>
      <ul className="mt-3.5 space-y-1.5 text-[12.5px]">
        <li className="flex items-center justify-between">
          <span className="text-ink-2">your factories nearby</span>
          <span className="font-medium text-ink">7</span>
        </li>
        <li className="flex items-center justify-between">
          <span className="flex items-center gap-1.5 text-ink-2">
            <span className="size-1.5 rounded-full bg-amber" />
            plan ready
          </span>
          <span className="font-medium text-ink">5</span>
        </li>
        <li className="flex items-center justify-between">
          <span className="flex items-center gap-1.5 text-ink-2">
            <span className="size-1.5 rounded-full ring-[1.5px] ring-inset ring-ink-3" />
            no response yet
          </span>
          <span className="font-medium text-ink">2</span>
        </li>
      </ul>
    </Card>
  );
}

const STEPS = [
  { t: "06:10", text: "gas pressure low in the belt", dot: "bg-accent" },
  { t: "08:52", text: "plan attached: second shift", dot: "bg-amber" },
  { t: "09:40", text: "checked in: running", dot: "bg-green-2" },
];

function CheckinCard() {
  const reduce = useReducedMotion();
  return (
    <Card title="check-in" tag="GZP-118 · knit" meta="from the factory's phone" action="share with buyers" delay={0.15}>
      <Label left="09:40 · in bangla" right="sample data" />
      <p lang="bn" className="mt-2 font-bangla text-[22px] font-semibold leading-snug text-ink">
        আজ আমরা চালু আছি
      </p>
      <p className="text-[13px] text-ink-2">we&apos;re running today.</p>
      <ol className="mt-3.5 space-y-2 border-l border-line pl-3.5">
        {STEPS.map((s, i) => (
          <motion.li
            key={s.t}
            className="relative flex items-baseline gap-2.5 text-[12.5px]"
            initial={reduce ? false : { opacity: 0, x: -6 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: 0.5 + i * 0.35, ease: EASE }}
          >
            <span className={`absolute -left-[18px] top-[5px] size-[7px] rounded-full ring-2 ring-white ${s.dot}`} />
            <span className="font-mono text-[11px] text-ink-3">{s.t}</span>
            <span className="text-ink-2">{s.text}</span>
          </motion.li>
        ))}
      </ol>
      <div className="mt-3.5 inline-flex items-center gap-1.5 rounded-full bg-[#E9FBF2] px-2.5 py-1 text-[12px] text-green ring-1 ring-[#19c37d]/35">
        <span className="size-1.5 rounded-full bg-green-2" />
        running
      </div>
    </Card>
  );
}

function RecordCard() {
  const reduce = useReducedMotion();
  return (
    <Card title="record" tag="GZP-118" meta="set in stone · 48 entries" action="replay nov" delay={0.25}>
      <Label left="on time · last 48 shipments" right="since jan 2026" />
      <div className="mt-2 flex items-baseline gap-2">
        <span className="font-display text-[40px] leading-none text-ink">96%</span>
        <span className="text-[12px] text-ink-3">46 of 48</span>
      </div>
      <div className="mt-3 grid grid-cols-[repeat(24,minmax(0,1fr))] gap-[3px]">
        {RECORD.map((r, i) => (
          <motion.span
            key={i}
            className={`aspect-square rounded-[2px] ${r === "late" ? "bg-amber" : "bg-green-2"}`}
            initial={reduce ? false : { opacity: 0, scale: 0.4 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.3, delay: 0.35 + i * 0.015 }}
          />
        ))}
      </div>
      <ul className="mt-3.5 space-y-1.5 text-[12.5px]">
        <li className="flex items-center justify-between">
          <span className="flex items-center gap-1.5 text-ink-2">
            <span className="size-1.5 rounded-[1px] bg-amber" />
            late
          </span>
          <span className="font-medium text-ink">2</span>
        </li>
        <li className="flex items-center justify-between">
          <span className="text-ink-2">caused by</span>
          <span className="font-medium text-ink">buyer approval, both</span>
        </li>
        <li className="flex items-center justify-between">
          <span className="text-ink-2">november, gas cut</span>
          <span className="font-medium text-ink">kept running</span>
        </li>
      </ul>
    </Card>
  );
}

export function SignatureCards() {
  return (
    <div id="preview" className="relative z-10 mx-auto max-w-[1080px] scroll-mt-24 pb-20">
      <div className="mb-4 flex items-center justify-center gap-2 text-[12px] text-ink-3">
        <span className="size-[6px] rounded-[1.5px] bg-ink-3" />
        sample data
      </div>
      <div className="sig-rail">
        <GasCard />
        <CheckinCard />
        <RecordCard />
      </div>
    </div>
  );
}

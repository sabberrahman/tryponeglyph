"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import { useLang } from "@/lib/lang";
import { sections, type DataIcon } from "@/content/sections";
import { SectionHead } from "@/components/primitives/SectionHead";
import { Brackets } from "@/components/primitives/Brackets";
import { LogoMark } from "@/components/brand/Logo";

/* ---------- icons (16px grid, stroke) ---------- */
const ICON: Record<DataIcon, ReactNode> = {
  badge: (
    <>
      <circle cx="8" cy="6.5" r="3.8" />
      <path d="M5.8 9.6 5 14l3-1.6 3 1.6-.8-4.4" />
    </>
  ),
  anchor: (
    <>
      <circle cx="8" cy="3.5" r="1.5" />
      <path d="M8 5v8.5M5.5 7.5h5M2.5 9.5c0 2.3 2.5 4 5.5 4s5.5-1.7 5.5-4" />
    </>
  ),
  shield: (
    <>
      <path d="M8 2l5 1.8v4c0 3-2.2 5-5 6-2.8-1-5-3-5-6v-4z" />
      <path d="M5.8 8l1.6 1.6L10.4 6.6" />
    </>
  ),
  id: (
    <>
      <rect x="2" y="3.5" width="12" height="9" rx="1.5" />
      <circle cx="5.8" cy="7.4" r="1.4" />
      <path d="M4 10.6c.4-1 1-1.4 1.8-1.4s1.4.4 1.8 1.4M9.5 6.5h3M9.5 9h2.2" />
    </>
  ),
  flame: <path d="M8 14c-2.6 0-4.3-1.8-4.3-4.1 0-2.6 2.2-3.6 2.5-6.4 1.9 1 2.6 2.6 2.4 4 .8-.3 1.3-1 1.5-1.8 1.4 1.1 2.2 2.6 2.2 4.2 0 2.3-1.7 4.1-4.3 4.1z" />,
  bolt: <path d="M9 1.8 3.5 9h4l-1 5.2L12.5 7h-4z" />,
  sheet: (
    <>
      <rect x="2.5" y="2.5" width="11" height="11" rx="1.5" />
      <path d="M2.5 6.5h11M2.5 10h11M6.5 2.5v11" />
    </>
  ),
  bag: (
    <>
      <path d="M3.5 5.5h9l-.8 8H4.3z" />
      <path d="M6 5.5v-1a2 2 0 0 1 4 0v1" />
    </>
  ),
};

// family tints: public records = green, live feeds = amber, yours = paper
const TINT = ["bg-[#E9FBF2] text-green ring-[#19c37d]/35", "bg-[#FFF4D6] text-[#9A6700] ring-[#f5a524]/40", "bg-paper text-ink ring-line"];

function Status({ kind }: { kind: "check" | "live" | "sync" }) {
  if (kind === "live")
    return (
      <span className="relative flex size-2.5 shrink-0" aria-hidden>
        <span className="absolute inset-0 animate-ping rounded-full bg-green-2 opacity-60 motion-reduce:animate-none" />
        <span className="relative size-2.5 rounded-full bg-green-2" />
      </span>
    );
  if (kind === "sync")
    return (
      <svg viewBox="0 0 16 16" className="size-4 shrink-0 text-ink-3" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <path d="M13 6.5A5 5 0 0 0 3.6 5M3 9.5A5 5 0 0 0 12.4 11M3.4 2.6V5.2H6M12.6 13.4v-2.6H10" />
      </svg>
    );
  return (
    <span className="grid size-[18px] shrink-0 place-items-center rounded-full bg-green-2" aria-hidden>
      <svg viewBox="0 0 16 16" className="size-3" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 8.4l2.6 2.6L12 5.6" />
      </svg>
    </span>
  );
}

function Tile({ name, note, icon, status, tint }: { name: string; note: string; icon: DataIcon; status: "check" | "live" | "sync"; tint: string }) {
  return (
    <div className="flex h-[60px] items-center gap-3 rounded-[10px] bg-white px-3 shadow-[0_8px_18px_-14px_rgba(0,0,0,0.35)] ring-1 ring-line">
      <span className={`grid size-8 shrink-0 place-items-center rounded-[8px] ring-1 ${tint}`}>
        <svg viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          {ICON[icon]}
        </svg>
      </span>
      <span className="min-w-0 flex-1">
        <span className="block truncate text-[14.5px] font-medium leading-tight text-ink">{name}</span>
        <span className="block truncate font-mono text-[10.5px] leading-snug text-ink-3">{note}</span>
      </span>
      <Status kind={status} />
    </div>
  );
}

function FamilyLabel({ children }: { children: ReactNode }) {
  return <div className="flex h-7 items-end pb-1.5 font-hand text-[21px] leading-none text-green">{children}</div>;
}

/* ---------- desktop geometry (px): tiles 60 tall, 10 apart; labels 28; families 20 apart ---------- */
const TH = 60;
const GAP = 10;
const LBL = 28;
const FAM = 20;
const H = 336; // right column: 2 families of 2 tiles
const LEFT_TOP = (H - (LBL + 4 * TH + 3 * GAP)) / 2;
const leftYs = [0, 1, 2, 3].map((i) => LEFT_TOP + LBL + TH / 2 + i * (TH + GAP));
const rightYs = [0, 1].map((i) => LBL + TH / 2 + i * (TH + GAP)).concat([0, 1].map((i) => LBL + 2 * TH + GAP + FAM + LBL + TH / 2 + i * (TH + GAP)));
const W = 320;
const NODE = { x: W / 2, y: 140, r: 44 };
const CH = 364; // centre column height (room for the record chip under the node)
const CHIP_Y = 284;

function Wires({ reduce }: { reduce: boolean }) {
  const paths = [
    ...leftYs.map((y) => `M 4 ${y} C ${W * 0.3} ${y}, ${NODE.x - NODE.r - 50} ${NODE.y}, ${NODE.x - NODE.r} ${NODE.y}`),
    ...rightYs.map((y) => `M ${W - 4} ${y} C ${W * 0.7} ${y}, ${NODE.x + NODE.r + 50} ${NODE.y}, ${NODE.x + NODE.r} ${NODE.y}`),
  ];
  const out = `M ${NODE.x} ${NODE.y + NODE.r} V ${CHIP_Y}`;
  return (
    <svg viewBox={`0 0 ${W} ${CH}`} width={W} height={CH} className="absolute inset-0" aria-hidden>
      {paths.map((d, i) => (
        <g key={i}>
          <path d={d} fill="none" stroke="#E4E1DA" strokeWidth="1.5" />
          <circle cx={i < 4 ? 4 : W - 4} cy={i < 4 ? leftYs[i] : rightYs[i - 4]} r="3" fill="#fff" stroke="#cdc9c0" strokeWidth="1.2" />
          {!reduce && (
            <circle r="3.2" fill="#19c37d">
              <animateMotion dur="2.6s" begin={`${(i * 0.37) % 2.6}s`} repeatCount="indefinite" path={d} keyPoints="0;1" keyTimes="0;1" calcMode="spline" keySplines="0.4 0 0.6 1" />
              <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;0.1;0.85;1" dur="2.6s" begin={`${(i * 0.37) % 2.6}s`} repeatCount="indefinite" />
            </circle>
          )}
        </g>
      ))}
      {/* the one verified record comes out the bottom */}
      <path d={out} fill="none" stroke="#19c37d" strokeOpacity="0.35" strokeWidth="2" />
      <path d={out} fill="none" stroke="#19c37d" strokeWidth="2" strokeDasharray="3 4" strokeLinecap="round" className="flow-dash" />
    </svg>
  );
}

function VerifyNode({ reduce }: { reduce: boolean }) {
  return (
    <div className="group relative p-[6px]">
      <Brackets size={10} />
      {!reduce && <span aria-hidden className="absolute inset-[6px] animate-ping rounded-[10px] ring-2 ring-green-2/40 [animation-duration:2.4s]" />}
      <div className="relative grid size-[76px] place-items-center rounded-[10px] bg-white shadow-[0_14px_30px_-16px_rgba(0,106,78,0.6)] ring-1 ring-line">
        <LogoMark className="size-11" />
        <span className="absolute -bottom-2 -right-2 grid size-6 place-items-center rounded-full bg-green-2 ring-2 ring-white" aria-hidden>
          <svg viewBox="0 0 16 16" className="size-3.5" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4 8.4l2.6 2.6L12 5.6" />
          </svg>
        </span>
      </div>
    </div>
  );
}

/** the output: one factory record, verified — and every shipment adds a tick */
function RecordChip({ name, reduce }: { name: string; reduce: boolean }) {
  const ticks = [1, 1, 1, 1, 0, 1, 1, 1];
  return (
    <div className="group relative p-[5px]">
      <Brackets size={8} className="text-ink-3" />
      <div className="flex items-center gap-3 rounded-[10px] bg-white px-3 py-2.5 shadow-[0_16px_30px_-18px_rgba(0,0,0,0.45)] ring-1 ring-line">
        <div className="min-w-0">
          <div className="whitespace-nowrap font-mono text-[11px] text-ink-2">{name} ✓</div>
          <motion.div
            className="mt-1.5 flex gap-[3px]"
            initial={reduce ? false : "hidden"}
            whileInView="show"
            viewport={{ once: true, amount: 0.5 }}
            transition={{ staggerChildren: 0.08, delayChildren: 0.3 }}
          >
            {ticks.map((t, i) => (
              <motion.span
                key={i}
                variants={{ hidden: { scale: 0, opacity: 0 }, show: { scale: 1, opacity: 1, transition: { type: "spring", stiffness: 400, damping: 20 } } }}
                className={`size-[9px] rounded-[2.5px] ${t ? "bg-green-2" : "bg-amber"}`}
              />
            ))}
            {!reduce && <span className="size-[9px] animate-pulse rounded-[2.5px] border border-dashed border-ink-3/70" />}
          </motion.div>
        </div>
        <div className="border-l border-dashed border-line pl-3 font-display text-[30px] font-semibold leading-none tracking-[-0.05em] text-ink">87</div>
      </div>
    </div>
  );
}

/** sources flow INTO poneglyph, get cross-checked, and come out as one verified record */
export function DataTree() {
  const { lang } = useLang();
  const d = sections[lang].data;
  const reduce = !!useReducedMotion();
  const [pub, live, yours] = d.families;

  return (
    <section id="data" className="bg-paper py-20 md:py-28">
      <SectionHead kicker={d.kicker} title={d.title} sub={d.sub} />

      {/* desktop: sources ← left | node + record | right → */}
      <div className="mx-auto mt-12 hidden max-w-[1120px] grid-cols-[minmax(0,1fr)_320px_minmax(0,1fr)] px-6 lg:grid">
        <div style={{ paddingTop: LEFT_TOP }}>
          <FamilyLabel>{pub.label}</FamilyLabel>
          <div className="flex flex-col" style={{ gap: GAP }}>
            {pub.tiles.map((t) => (
              <Tile key={t.name} {...t} tint={TINT[0]} />
            ))}
          </div>
        </div>

        <div className="relative" style={{ height: CH }}>
          <Wires reduce={reduce} />
          <div className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2" style={{ top: NODE.y }}>
            <VerifyNode reduce={reduce} />
          </div>
          <div className="absolute left-1/2 -translate-x-1/2" style={{ top: CHIP_Y }}>
            <RecordChip name={d.record} reduce={reduce} />
          </div>
        </div>

        <div>
          {[live, yours].map((f, fi) => (
            <div key={f.label} style={{ marginTop: fi ? FAM : 0 }}>
              <FamilyLabel>{f.label}</FamilyLabel>
              <div className="flex flex-col" style={{ gap: GAP }}>
                {f.tiles.map((t) => (
                  <Tile key={t.name} {...t} tint={TINT[fi + 1]} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* mobile + tablet: families stacked, flowing down into the node, then the record */}
      <div className="mx-auto mt-10 max-w-[720px] px-5 lg:hidden">
        <div className="space-y-5">
          {d.families.map((f, fi) => (
            <div key={f.label}>
              <FamilyLabel>{f.label}</FamilyLabel>
              <div className="grid grid-cols-1 gap-2.5 min-[420px]:grid-cols-2">
                {f.tiles.map((t) => (
                  <Tile key={t.name} {...t} tint={TINT[fi]} />
                ))}
              </div>
            </div>
          ))}
        </div>
        <div className="flex flex-col items-center">
          <svg viewBox="0 0 12 48" className="h-12 w-3" aria-hidden>
            <path d="M6 0 V48" stroke="#19c37d" strokeOpacity="0.35" strokeWidth="2" />
            <path d="M6 0 V48" stroke="#19c37d" strokeWidth="2" strokeDasharray="3 4" strokeLinecap="round" className="flow-dash" />
          </svg>
          <VerifyNode reduce={reduce} />
          <svg viewBox="0 0 12 40" className="h-10 w-3" aria-hidden>
            <path d="M6 0 V40" stroke="#19c37d" strokeOpacity="0.35" strokeWidth="2" />
            <path d="M6 0 V40" stroke="#19c37d" strokeWidth="2" strokeDasharray="3 4" strokeLinecap="round" className="flow-dash" />
          </svg>
          <RecordChip name={d.record} reduce={reduce} />
        </div>
      </div>
    </section>
  );
}

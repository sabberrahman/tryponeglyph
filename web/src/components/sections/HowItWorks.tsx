"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion, useInView } from "motion/react";
import { useLang } from "@/lib/lang";
import { more } from "@/content/more";
import { sections } from "@/content/sections";
import { SectionHead } from "@/components/primitives/SectionHead";

/* ---------- glass tiles (gojiberry's glass 3D icons, done in CSS) ---------- */
function Glass({ children, tint, className = "" }: { children: ReactNode; tint: string; className?: string }) {
  return (
    <div
      className={`relative grid size-28 place-items-center rounded-[26px] ring-1 ring-white/60 backdrop-blur-md ${className}`}
      style={{
        background: `linear-gradient(145deg, rgba(255,255,255,0.75) 0%, ${tint}33 45%, rgba(255,255,255,0.25) 100%)`,
        boxShadow: `inset 0 2px 0 rgba(255,255,255,0.9), inset 0 -10px 24px ${tint}40, 0 30px 50px -24px ${tint}aa, 0 2px 6px rgba(0,0,0,0.06)`,
      }}
    >
      <span className="pointer-events-none absolute inset-x-3 top-2 h-1/3 rounded-full bg-gradient-to-b from-white/80 to-transparent" />
      {children}
    </div>
  );
}

function ClaimVisual() {
  return (
    <div className="relative h-64">
      <motion.div className="absolute left-[8%] top-[10%]" animate={{ y: [0, -8, 0], rotate: [-8, -5, -8] }} transition={{ duration: 6, repeat: Infinity }}>
        <Glass tint="#006A4E">
          <svg viewBox="0 0 24 24" className="size-12" fill="none" stroke="#004d39" strokeWidth="1.8"><path d="M6 3h9l4 4v14H6z" strokeLinejoin="round" /><path d="M9.5 13.5l2 2 3.5-4" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </Glass>
      </motion.div>
      <motion.div className="absolute left-[42%] top-[38%]" animate={{ y: [0, 10, 0], rotate: [6, 9, 6] }} transition={{ duration: 7, repeat: Infinity }}>
        <Glass tint="#107C41">
          <svg viewBox="0 0 24 24" className="size-12" fill="none" stroke="#0b5a30" strokeWidth="1.8"><rect x="3" y="4" width="18" height="16" rx="2" /><path d="M3 10h18M3 15h18M9 4v16M15 4v16" /></svg>
        </Glass>
      </motion.div>
      <motion.div className="absolute right-[6%] top-[4%]" animate={{ y: [0, -6, 0], rotate: [10, 7, 10] }} transition={{ duration: 6.5, repeat: Infinity }}>
        <Glass tint="#EA4335" className="size-24">
          <svg viewBox="0 0 24 24" className="size-10" fill="none" stroke="#a3271b" strokeWidth="1.8"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 7l9 6 9-6" /></svg>
        </Glass>
      </motion.div>
    </div>
  );
}

function WatchVisual({ agents }: { agents: string[] }) {
  return (
    <div className="relative grid h-64 place-items-center">
      <div className="absolute size-52 rounded-full border border-dashed border-ink/20" />
      <motion.div className="absolute size-52" animate={{ rotate: 360 }} transition={{ duration: 18, repeat: Infinity, ease: "linear" }}>
        {agents.map((a, i) => {
          const ang = (i / agents.length) * Math.PI * 2;
          return (
            <motion.span
              key={a}
              animate={{ rotate: -360 }}
              transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
              className="absolute rounded-full bg-ink px-3 py-1 text-[12.5px] text-paper shadow"
              style={{ left: `${50 + Math.cos(ang) * 50}%`, top: `${50 + Math.sin(ang) * 50}%`, translate: "-50% -50%" }}
            >
              {a}
            </motion.span>
          );
        })}
      </motion.div>
      <Glass tint="#19c37d" className="size-24">
        <span className="font-hand text-[24px] text-green">poneglyph</span>
      </Glass>
    </div>
  );
}

function ProveVisual() {
  const [ok, setOk] = useState(false);
  return (
    <div className="grid h-64 place-items-center">
      <div className="w-full max-w-[300px] rounded-[16px] bg-white p-4 shadow-[0_24px_50px_-24px_rgba(0,0,0,0.4)] ring-1 ring-black/10">
        <div className="font-mono text-[11px] text-ink-3">PO#4471 · shipped 12 dec</div>
        <div className="mt-2 flex flex-wrap gap-1.5">
          <span className="rounded-full bg-[#E9FBF2] px-2 py-0.5 font-mono text-[11px] text-green">buyer confirmed ✓</span>
          <span className="rounded-full bg-[#E9FBF2] px-2 py-0.5 font-mono text-[11px] text-green">customs matched ✓</span>
        </div>
        <button type="button" onClick={() => setOk(true)} className="gloss gloss-green mt-3 !h-10 !px-5 !text-[15px]">
          {ok ? "🔒 locked" : "add to record"}
        </button>
        {ok && <div className="mt-2 font-hand text-[20px] leading-none text-green">trust score 87 → 88</div>}
      </div>
    </div>
  );
}

function Step({ i, title, lines, onActive, visual }: { i: number; title: string; lines: [string, string]; onActive: (i: number) => void; visual: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.55 });
  useEffect(() => {
    if (inView) onActive(i);
  }, [inView, i, onActive]);
  return (
    <div ref={ref} className="grid items-center gap-6 py-10 md:grid-cols-[1.1fr_1fr] md:py-14">
      <div>
        <span className="inline-flex items-center gap-2 rounded-[8px] bg-[#E9FBF2] px-2.5 py-1 font-mono text-[14px] text-green">
          <svg viewBox="0 0 16 16" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M13 4v3a3 3 0 0 1-3 3H3m0 0 3-3M3 10l3 3" strokeLinecap="round" strokeLinejoin="round" /></svg>
          0{i + 1}
        </span>
        <h3 className="mt-4 font-display text-[clamp(30px,3.6vw,46px)] leading-[1.04] tracking-[-0.045em] text-ink">{title}</h3>
        <div className="mt-5 divide-y divide-line border-t border-line">
          {lines.map((l) => (
            <p key={l} className="py-3 pl-6 text-[16px] text-ink-2">
              {l}
            </p>
          ))}
        </div>
      </div>
      {visual}
    </div>
  );
}

/** gojiberry's "3 minutes to set up": sticky nav on the left, dashed timeline, steps with glass visuals */
export function HowItWorks() {
  const { lang } = useLang();
  const h = more[lang].how;
  const agents = sections[lang].how.agents;
  const [active, setActive] = useState(0);
  const visuals = [<ClaimVisual key="c" />, <WatchVisual key="w" agents={agents} />, <ProveVisual key="p" />];

  return (
    <section id="how" className="overflow-x-clip bg-paper py-20 md:py-28">
      <SectionHead kicker={h.kicker} title={h.title} />
      <div className="mx-auto mt-6 grid max-w-[1180px] gap-6 px-5 sm:px-6 lg:grid-cols-[220px_1fr]">
        <aside className="hidden lg:block">
          <div className="sticky top-28 space-y-5">
            {h.steps.map((s, i) => (
              <div key={s.nav} className="border-b border-line pb-3">
                <span className={`font-display text-[34px] leading-none tracking-[-0.04em] transition-colors duration-500 ${active === i ? "text-green" : "text-ink-3/60"}`}>
                  {s.nav}
                </span>
              </div>
            ))}
          </div>
        </aside>
        <div className="relative border-l border-dashed border-ink/25 pl-6 sm:pl-10">
          {h.steps.map((s, i) => (
            <Step key={s.nav} i={i} title={s.title} lines={s.lines} onActive={setActive} visual={visuals[i]} />
          ))}
        </div>
      </div>
    </section>
  );
}

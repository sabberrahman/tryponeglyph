"use client";

import { useState, type ReactNode } from "react";
import { motion } from "motion/react";
import { useLang } from "@/lib/lang";
import { sections } from "@/content/sections";
import { SectionHead } from "@/components/primitives/SectionHead";
import { Brackets } from "@/components/primitives/Brackets";

/* ---------- live graphics, one per job ---------- */
const inView = { initial: "hidden", whileInView: "show", viewport: { once: true, amount: 0.4 } } as const;

function DelayGraphic() {
  const tags = [
    { t: "gas low · gazipur", c: "text-[#C02727] bg-[#FDECEC]", x: "8%", y: "14%" },
    { t: "dye house stopped", c: "text-[#9A6700] bg-[#FFF4D6]", x: "56%", y: "8%" },
    { t: "power cut · ashulia", c: "text-[#9A6700] bg-[#FFF4D6]", x: "60%", y: "72%" },
  ];
  return (
    <motion.div {...inView} className="relative h-full min-h-[260px]">
      {tags.map((g, i) => (
        <motion.span
          key={g.t}
          variants={{ hidden: { opacity: 0, scale: 0.8 }, show: { opacity: 1, scale: 1, transition: { delay: 0.2 + i * 0.25 } } }}
          className={`absolute rounded-full px-3 py-1 font-mono text-[11.5px] ring-1 ring-black/5 ${g.c}`}
          style={{ left: g.x, top: g.y }}
        >
          {g.t}
        </motion.span>
      ))}
      <motion.div
        variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0, transition: { delay: 0.1 } } }}
        className="absolute left-1/2 top-1/2 w-[250px] -translate-x-1/2 -translate-y-1/2 rounded-[14px] bg-white p-4 shadow-[0_20px_40px_-20px_rgba(0,0,0,0.4)] ring-1 ring-black/10"
      >
        <div className="flex items-center justify-between font-mono text-[11px] text-ink-3">
          <span>PO#4471</span>
          <span>12 dec</span>
        </div>
        <div className="mt-1 text-[15px] font-medium text-ink">12,400 knit polos</div>
        <div className="mt-3 h-2 overflow-hidden rounded-full bg-paper-2">
          <motion.div
            variants={{ hidden: { width: "20%", backgroundColor: "#19c37d" }, show: { width: "78%", backgroundColor: "#e5484d", transition: { delay: 1, duration: 1.2 } } }}
            className="h-full rounded-full"
          />
        </div>
        <motion.div variants={{ hidden: { opacity: 0 }, show: { opacity: 1, transition: { delay: 1.6 } } }} className="mt-2 font-hand text-[22px] leading-none text-risk">
          9 days late · 3 weeks warning
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

function LedgerGraphic() {
  const rows = [
    { po: "4310", p: "02 jun", a: "01 jun", tone: "ok" },
    { po: "4355", p: "20 jun", a: "24 jun", tone: "warned" },
    { po: "4402", p: "15 jul", a: "15 jul", tone: "ok" },
    { po: "4438", p: "30 sep", a: "29 sep", tone: "ok" },
  ] as const;
  return (
    <motion.div {...inView} className="flex h-full min-h-[260px] flex-col justify-center">
      <div className="flex items-center justify-between font-mono text-[11px] text-ink-3">
        <span>promise ledger · demo knit ltd</span>
        <span>🔒 locked</span>
      </div>
      <div className="mt-3 space-y-2">
        {rows.map((r, i) => (
          <motion.div
            key={r.po}
            variants={{ hidden: { opacity: 0, x: -12 }, show: { opacity: 1, x: 0, transition: { delay: 0.15 * i } } }}
            className="grid grid-cols-[52px_1fr_auto] items-center gap-3 rounded-[10px] bg-white px-3 py-2 ring-1 ring-line"
          >
            <span className="font-mono text-[12px] text-ink-2">{r.po}</span>
            <span className="font-mono text-[12px] text-ink">
              {r.p} → <span className={r.tone === "warned" ? "text-[#9A6700]" : ""}>{r.a}</span>
            </span>
            {r.tone === "ok" ? (
              <span className="rounded-full bg-[#E9FBF2] px-2 py-0.5 font-mono text-[10.5px] text-green">buyer ✓ customs ✓</span>
            ) : (
              <span className="rounded-full bg-[#FFF4D6] px-2 py-0.5 font-mono text-[10.5px] text-[#9A6700]">warned 19d early</span>
            )}
          </motion.div>
        ))}
      </div>
      <motion.div variants={{ hidden: { opacity: 0 }, show: { opacity: 1, transition: { delay: 0.9 } } }} className="mt-3 font-hand text-[22px] leading-none text-ink-2">
        you can add to it. nobody can edit it.
      </motion.div>
    </motion.div>
  );
}

function FixGraphic() {
  const [ok, setOk] = useState(false);
  const opts = [
    { t: "subcontract dyeing · savar", c: "$3.1k", best: true },
    { t: "air freight later", c: "$48k" },
    { t: "ask buyer +9 days", c: "−6%" },
  ];
  return (
    <motion.div {...inView} className="flex h-full min-h-[260px] flex-col justify-center gap-2.5">
      {opts.map((o, i) => (
        <motion.div
          key={o.t}
          variants={{ hidden: { opacity: 0, x: 16 }, show: { opacity: 1, x: 0, transition: { delay: 0.12 * i } } }}
          className={`flex items-center justify-between rounded-[12px] px-4 py-3 ring-1 ${o.best ? "bg-[#E9FBF2] ring-[#19c37d]/50" : "bg-white ring-line"}`}
        >
          <span className="text-[14.5px] text-ink">{o.t}</span>
          <span className={`font-mono text-[14px] ${o.best ? "font-semibold text-green" : "text-ink-3"}`}>{o.c}</span>
        </motion.div>
      ))}
      <button type="button" onClick={() => setOk(true)} className="gloss gloss-green mt-2 w-fit !h-11 !text-[15px]">
        {ok ? "✓ approved · buyer updated" : "approve the $3.1k fix"}
      </button>
    </motion.div>
  );
}

function ScoreGraphic() {
  const bars = [
    { t: "on time vs original date", v: 91 },
    { t: "warns early · avg 18 days", v: 82 },
    { t: "recovers fast · avg 4 days", v: 76 },
  ];
  return (
    <motion.div {...inView} className="flex h-full min-h-[260px] items-center justify-center">
      <div className="w-full max-w-[320px] rounded-[14px] bg-ink p-4 text-white shadow-[0_20px_40px_-20px_rgba(0,0,0,0.5)]">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[11px] text-white/55">trust score · demo knit ltd</span>
          <span className="rounded-full bg-white/10 px-2 py-0.5 font-mono text-[10.5px] text-green-2">✓ verified</span>
        </div>
        <div className="mt-1 flex items-baseline gap-2">
          <span className="font-mono text-[46px] font-semibold leading-none tracking-[-0.04em]">87</span>
          <span className="text-[13px] text-white/55">/100</span>
        </div>
        <div className="mt-3 space-y-2.5">
          {bars.map((b, i) => (
            <div key={b.t}>
              <div className="flex justify-between text-[11.5px] text-white/70">
                <span>{b.t}</span>
                <span className="font-mono">{b.v}</span>
              </div>
              <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-white/12">
                <motion.div
                  variants={{ hidden: { width: 0 }, show: { width: `${b.v}%`, transition: { delay: 0.2 + 0.15 * i, duration: 1 } } }}
                  className="h-full rounded-full bg-green-2"
                />
              </div>
            </div>
          ))}
        </div>
        <div className="mt-3 font-hand text-[21px] leading-none text-green-2">share it with any buyer or bank</div>
      </div>
    </motion.div>
  );
}

const GRAPHICS: ReactNode[] = [<DelayGraphic key="d" />, <FixGraphic key="f" />, <LedgerGraphic key="l" />, <ScoreGraphic key="s" />];

/** gojiberry-style sticky stacked cards 1/4 → 4/4 */
export function FeatureStack() {
  const { lang } = useLang();
  const f = sections[lang].features;

  return (
    <section id="product" className="bg-paper py-20 md:py-28">
      <SectionHead kicker={f.kicker} title={f.title} />
      <div className="mx-auto mt-10 max-w-[1120px] px-5 sm:px-6">
        {f.items.map((item, i) => (
          <div key={item.title} className="sticky pb-6" style={{ top: 88 + i * 18 }}>
            <div className="group relative p-[5px]">
              <Brackets size={10} />
              <div className="grid overflow-hidden rounded-[14px] bg-white shadow-[0_24px_50px_-30px_rgba(0,0,0,0.35)] ring-1 ring-line md:grid-cols-2">
                <div className="flex flex-col justify-center p-6 sm:p-9">
                  <span className="w-fit rounded-[8px] bg-[#E9FBF2] px-2.5 py-1 font-hand text-[20px] leading-none text-green">
                    {i + 1}/{f.items.length}
                  </span>
                  <h3 className="mt-4 font-display text-[clamp(28px,3.4vw,44px)] leading-[1.05] tracking-[-0.045em] text-ink">{item.title}</h3>
                  <p className="mt-3 max-w-[420px] text-[16px] leading-relaxed text-ink-2">{item.body}</p>
                </div>
                <div className="dot-grid border-t border-line p-5 md:border-l md:border-t-0 sm:p-7">{GRAPHICS[i]}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

"use client";

import { LogoMark } from "@/components/brand/Logo";
import { Polaroid } from "@/components/hero/objects";

const TICKS = ["g", "g", "g", "g", "g", "a", "g", "g", "g", "g", "g", "g"];

/** the share card: what people see when the link is posted (whatsapp, linkedin, x, slack…) */
export function OgCard() {
  return (
    <div
      id="og"
      className="dot-grid relative overflow-hidden bg-paper"
      style={{ width: 1200, height: 630, position: "fixed", left: 0, top: 0, zIndex: 100 }}
    >
      {/* soft green light behind the words */}
      <div aria-hidden className="absolute -left-40 top-10 size-[720px] rounded-full bg-[radial-gradient(closest-side,rgba(25,195,125,0.16),transparent)]" />

      {/* left: brand + promise */}
      <div className="absolute left-[72px] top-[70px] w-[720px]">
        <div className="flex items-center gap-4">
          <LogoMark className="size-[76px]" detail="full" live={false} />
          <span className="font-display text-[46px] font-semibold tracking-[-0.045em] text-ink">poneglyph</span>
        </div>

        <h1 className="mt-14 font-display text-[54px] font-medium leading-[1.08] tracking-[-0.05em] text-ink">
          <span className="block whitespace-nowrap">every factory in bangladesh,</span>
          <span className="block">
            <span className="relative inline-block font-serif font-normal italic tracking-[-0.02em] text-green">
              in plain sight.
              <svg viewBox="0 0 200 14" preserveAspectRatio="none" className="absolute -bottom-1 left-0 h-[12px] w-full" aria-hidden>
                <path d="M3 9 C 45 3, 95 3, 140 7 S 185 11, 197 5" fill="none" stroke="#19C37D" strokeWidth="3.4" strokeLinecap="round" />
              </svg>
            </span>
          </span>
        </h1>

        <p className="mt-9 -rotate-1 font-hand text-[34px] leading-none text-ink">so you always know what ships, and when.</p>

        <div className="mt-8 inline-flex items-center gap-3 font-mono text-[18px] text-ink-2">
          <svg viewBox="0 0 20 12" className="h-[14px] w-[24px] rounded-[2px]" aria-hidden>
            <rect width="20" height="12" fill="#006A4E" />
            <circle cx="9" cy="6" r="3.6" fill="#F42A41" />
          </svg>
          made in bangladesh · for the world&apos;s #2 garment exporter
        </div>
      </div>

      {/* right: the story in real photos + the record it builds */}
      <div className="absolute right-[64px] top-[58px] h-[520px] w-[400px]">
        <div className="absolute left-[10px] top-[6px] -rotate-[7deg]">
          <Polaroid src="/photos/line.webp" size={160} tape={-5} caption="the line · gazipur" />
        </div>
        <div className="absolute right-[0px] top-[40px] rotate-[6deg]">
          <Polaroid src="/photos/sea.webp" size={150} tape={4} caption="at sea · on time" />
        </div>

        {/* the record */}
        <div className="absolute bottom-[8px] left-[18px] w-[370px] rotate-[-1.5deg] rounded-[18px] bg-white p-5 shadow-[0_30px_50px_-28px_rgba(11,15,13,0.5)] ring-1 ring-line">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[14px] text-ink-3">demo knit ltd · gazipur</span>
            <LogoMark className="size-7" live={false} />
          </div>
          <div className="mt-2 flex items-end gap-3">
            <span className="font-display text-[64px] font-medium leading-[0.9] tracking-[-0.05em] text-ink">87</span>
            <span className="mb-1 font-mono text-[15px] text-ink-3">/100 trust score</span>
            <span className="mb-1 ml-auto font-hand text-[24px] leading-none text-green">↑2</span>
          </div>
          <div className="mt-4 flex gap-[6px]">
            {TICKS.map((t, i) => (
              <span key={i} className="h-[18px] flex-1 rounded-[4px]" style={{ background: t === "a" ? "#F5A524" : "#19C37D" }} />
            ))}
          </div>
          <div className="mt-3 flex gap-2 font-mono text-[13px]">
            {["buyer ✓", "customs ✓", "warned early ✓"].map((c) => (
              <span key={c} className="rounded-full bg-[#E9FBF2] px-2.5 py-0.5 text-green ring-1 ring-[#19c37d]/40">
                {c}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

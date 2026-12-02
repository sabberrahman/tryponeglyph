"use client";

import { useState, type ReactNode } from "react";
import Image from "next/image";
import { useLang } from "@/lib/lang";
import { more, type IconKey } from "@/content/more";
import { SectionHead } from "@/components/primitives/SectionHead";
import { Brackets } from "@/components/primitives/Brackets";

// pre-rendered glass objects (scripts/render-glass.mjs) — static images, no runtime 3D
const GLASS: Record<IconKey, string> = {
  sun: "/glass/sun.png",
  alert: "/glass/gauge.png",
  bars: "/glass/factory.png",
  chat: "/glass/chat.png",
  shield: "/glass/shield.png",
  plane: "/glass/container.png",
};

const PILL = ["bg-[#FFF27A] text-[#5a5200]", "bg-[#FFC2B0] text-[#7a2a12]", "bg-[#A8F0D8] text-[#0b5a43]"];

function Card({ tag, title, icon, desc, pills, dup }: { tag: string; title: string; icon: IconKey; desc: string; pills: string[]; dup?: boolean }): ReactNode {
  const [hasImg, setHasImg] = useState(true);
  const [open, setOpen] = useState(false); // tap to open — phones have no hover
  const flip = () => setOpen((o) => !o);
  return (
    <div
      role="button"
      tabIndex={dup ? -1 : 0}
      aria-expanded={open}
      onClick={flip}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          flip();
        }
      }}
      className="group relative w-[300px] shrink-0 cursor-pointer select-none p-[5px] [-webkit-tap-highlight-color:transparent] sm:w-[410px]"
    >
      <Brackets size={10} />
      <div className="relative h-[300px] overflow-hidden bg-white ring-1 ring-line sm:h-[340px]">
        {hasImg && <Image
          onError={() => setHasImg(false)}
          src={GLASS[icon]}
          alt=""
          width={420}
          height={420}
          className={`pointer-events-none absolute -right-10 w-[260px] transition-all duration-500 group-hover:-top-12 group-hover:opacity-60 group-hover:grayscale-0 sm:w-[300px] ${open ? "-top-12 opacity-60 grayscale-0" : "-top-8 opacity-25 grayscale"}`}
        />}
        <div className="absolute inset-x-0 bottom-0 p-6">
          <div className="relative inline-flex items-center gap-2 px-2 py-1 text-[14px] text-ink-2">
            <Brackets size={6} className="text-ink-3" />
            <span className="grid size-4 place-items-center rounded-full bg-paper-2 ring-1 ring-line">
              <span className="size-1.5 rounded-full bg-ink" />
            </span>
            {tag}
          </div>
          <div className="mt-3 font-display text-[26px] leading-[1.08] tracking-[-0.035em] text-ink sm:text-[30px]">{title}</div>
          <div className={`grid transition-[grid-template-rows] duration-500 group-hover:grid-rows-[1fr] ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
            <div className="overflow-hidden">
              <p className="pt-3 text-[15px] leading-snug text-ink-2">{desc}</p>
              <div className="flex flex-wrap gap-2 pt-3">
                {pills.map((p, i) => (
                  <span key={p} className={`rounded-full px-2.5 py-1 font-mono text-[11.5px] ${PILL[i % PILL.length]}`}>
                    {p}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/** gojiberry's sliding cards: bracketed tag, big faded object, opens on hover (or tap).
 *  on touch screens the auto-slide stops and the row becomes a swipeable, snapping carousel (see .bento-rail in globals.css) */
export function Bento() {
  const { lang } = useLang();
  const b = more[lang].bento;
  const row = [...b.items, ...b.items];

  return (
    <section id="handles" className="overflow-hidden bg-paper py-20 md:py-28">
      <SectionHead kicker={b.kicker} title={b.title} />
      <div className="bento-rail marquee relative mt-12 [mask-image:linear-gradient(90deg,transparent,#000_5%,#000_95%,transparent)]">
        <div className="marquee-track gap-5" style={{ animationDuration: "60s" }}>
          {row.map((it, i) => (
            <div key={i} aria-hidden={i >= b.items.length}>
              <Card {...it} dup={i >= b.items.length} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

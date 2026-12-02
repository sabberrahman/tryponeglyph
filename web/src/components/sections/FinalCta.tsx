"use client";

import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { useLang } from "@/lib/lang";
import { sections } from "@/content/sections";
import { GlossButton } from "@/components/primitives/GlossButton";
import { Brackets } from "@/components/primitives/Brackets";

// The last word: one line and one button.

const EASE = [0.2, 0.8, 0.2, 1] as const;

/** words blur in; the accent word (`*word*`) gets a marker underline that draws itself */
function Heading({ text, on, reduce }: { text: string; on: boolean; reduce: boolean }) {
  const words = text.split(" ");
  const show = on || reduce;
  return (
    <h2 className="font-display text-[clamp(44px,8vw,120px)] leading-[0.98] tracking-[-0.055em] text-ink">
      {words.map((w, i) => {
        const m = w.match(/^\*([^*]+)\*(.*)$/);
        const word = (
          <motion.span
            initial={reduce ? false : { opacity: 0, y: 14, filter: "blur(10px)" }}
            animate={show ? { opacity: 1, y: 0, filter: "blur(0px)" } : undefined}
            transition={{ duration: 0.7, delay: i * 0.07, ease: EASE }}
            className="inline-block"
          >
            {m ? (
              <>
                <span className="relative inline-block text-accent">
                  {m[1]}
                  <svg viewBox="0 0 200 14" preserveAspectRatio="none" className="absolute -bottom-[0.04em] left-0 h-[0.16em] w-full overflow-visible" aria-hidden>
                    <motion.path
                      d="M3 9 C 45 3, 95 3, 140 7 S 185 11, 197 5"
                      fill="none"
                      stroke="#19C37D"
                      strokeWidth="4"
                      strokeLinecap="round"
                      vectorEffect="non-scaling-stroke"
                      initial={reduce ? false : { pathLength: 0 }}
                      animate={{ pathLength: show ? 1 : 0 }}
                      transition={{ duration: 0.8, delay: words.length * 0.07 + 0.35, ease: [0.3, 0.7, 0.2, 1] }}
                    />
                  </svg>
                </span>
                {m[2]}
              </>
            ) : (
              w
            )}
          </motion.span>
        );
        return (
          <span key={i}>
            {word}
            {i < words.length - 1 ? " " : ""}
          </span>
        );
      })}
    </h2>
  );
}

function ArrowIcon() {
  return (
    <svg viewBox="0 0 20 20" className="ml-1.5 inline-block size-[18px] align-[-4px] transition-transform group-hover:translate-x-0.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M4 10h11M11 5.5 15.5 10 11 14.5" />
    </svg>
  );
}

export function FinalCta() {
  const { lang } = useLang();
  const f = sections[lang].final;
  const reduce = !!useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { once: true, amount: 0.5 });

  return (
    <section id="demo" className="dot-grid relative overflow-hidden bg-paper">
      {/* a soft glow behind the line, and the dot grid fading out at the edges */}
      <div aria-hidden className="pointer-events-none absolute left-1/2 top-1/2 size-[min(900px,150vw)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(238,91,35,0.08)_0%,rgba(25,195,125,0.05)_40%,transparent_68%)]" />
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_45%,var(--paper)_85%)]" />

      <div>
        <div ref={ref} className="relative mx-auto max-w-[1100px] px-5 py-28 text-center md:py-40">
          <Heading key={lang} text={f.title} on={seen} reduce={reduce} />

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={seen || reduce ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.6, delay: reduce ? 0 : 0.7, ease: EASE }}
            className="mt-12 flex justify-center md:mt-14"
          >
            <div className="group relative inline-flex p-2.5">
              <Brackets size={11} className="text-ink-3" />
              <GlossButton href="#pricing" variant="accent">
                {f.cta}
                <ArrowIcon />
              </GlossButton>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

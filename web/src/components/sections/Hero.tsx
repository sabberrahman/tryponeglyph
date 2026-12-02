"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion, type Variants } from "motion/react";
import { useLang } from "@/lib/lang";
import { GlossButton } from "@/components/primitives/GlossButton";
import { AsciiField } from "@/components/hero/AsciiField";
import { HeroVideo } from "@/components/sections/HeroVideo";
import { LINKS } from "@/components/site/links";



const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
};
const item: Variants = {
  hidden: { opacity: 0, y: 14, filter: "blur(8px)" },
  show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.7, ease: [0.2, 0.8, 0.2, 1] } },
};

function FlagDot() {
  return (
    <svg viewBox="0 0 20 12" className="h-2.5 w-4 shrink-0 rounded-[1px] sm:h-3 sm:w-5" aria-hidden>
      <rect width="20" height="12" fill="#006A4E" />
      <circle cx="9" cy="6" r="3.6" fill="#F42A41" />
    </svg>
  );
}

function DocIcon() {
  return (
    <svg viewBox="0 0 20 20" className="size-[18px]" fill="none" aria-hidden>
      <path d="M5.5 2.8h6l3 3v11.4h-9z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M11.5 2.8v3h3M7.8 10h4.6M7.8 13h4.6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function PlayIcon() {
  return (
    <svg viewBox="0 0 20 20" className="size-5" fill="none" aria-hidden>
      <circle cx="10" cy="10" r="7.5" stroke="currentColor" strokeWidth="1.6" />
      <path d="M8.5 7.2v5.6l4.5-2.8z" fill="currentColor" />
    </svg>
  );
}

/** `*word*` in a line → the accent: orange, set in a dot-matrix face (bangla keeps its own) */
function Accent({ text, bangla, reduce }: { text: string; bangla: boolean; reduce: boolean }) {
  return (
    <>
      {text.split(/(\*[^*]+\*)/).map((part, i) =>
        part.startsWith("*") ? (
          <span
            key={i}
            className={`relative inline-block text-accent ${
              bangla ? "font-bangla font-semibold tracking-normal" : "font-dot text-[0.86em] font-black tracking-[-0.04em]"
            }`}
          >
            <motion.span
              className="sheen -mr-[0.1em] pr-[0.1em]"
              initial={reduce ? false : { filter: "blur(9px)", opacity: 0.25 }}
              animate={{ filter: "blur(0px)", opacity: 1 }}
              transition={{ duration: 1.1, delay: 0.55, ease: [0.3, 0.7, 0.2, 1] }}
            >
              {part.slice(1, -1)}
            </motion.span>
          </span>
        ) : (
          <span key={i}>{part}</span>
        ),
      )}
    </>
  );
}

export function Hero({ map }: { map: ReactNode }) {
  const { t, lang } = useLang();
  const reduce = useReducedMotion();

  return (
    <section id="top" className="relative overflow-hidden border-b border-line">
      <AsciiField />
      <div className="relative mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="grid items-center gap-10 pb-12 pt-6 sm:pt-8 lg:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)] lg:gap-12 lg:pb-16 lg:pt-8">
          {/* the words, on the left */}
          <motion.div key={lang} variants={container} initial={reduce ? false : "hidden"} animate="show" className="relative z-10 flex flex-col items-start">
            <motion.div variants={item} className="relative inline-flex max-w-full items-center gap-1.5 rounded-full bg-white px-3 py-1.5 ring-1 ring-line sm:gap-2.5 sm:px-4 sm:py-2">
              <FlagDot />
              <span
                className={`whitespace-nowrap text-ink-2 ${
                  lang === "bn" ? "font-bangla text-[clamp(9px,2.9vw,13px)] sm:text-[13px]" : "font-sans text-[clamp(8.5px,2.85vw,12px)] sm:font-mono sm:text-[12px]"
                }`}
              >
                {t.hero.badge}
              </span>
            </motion.div>

            <motion.h1
              variants={item}
              className={`mt-6 text-ink ${
                lang === "bn"
                  ? "font-bangla text-[8vw] font-semibold leading-[1.35] tracking-normal sm:text-[clamp(22px,3.5vw,46px)]"
                  : "font-display text-[11vw] leading-[1.0] sm:text-[clamp(26px,4.2vw,58px)]"
              }`}
            >
              <span className="block">
                <Accent text={t.hero.line1} bangla={lang === "bn"} reduce={!!reduce} />
              </span>
              {t.hero.line2 && (
                <span className="mt-1 block whitespace-nowrap">
                  <Accent text={t.hero.line2} bangla={lang === "bn"} reduce={!!reduce} />
                </span>
              )}
            </motion.h1>

            {t.hero.sub && (
              <motion.p
                variants={item}
                className={`mt-5 max-w-[520px] leading-snug text-ink-2 ${lang === "bn" ? "font-bangla text-[clamp(14px,1.7vw,17px)]" : "text-[clamp(15px,1.35vw,16px)]"}`}
              >
                {t.hero.sub}
              </motion.p>
            )}

            <motion.div variants={item} className="mt-8 flex flex-wrap items-center gap-2.5">
              <GlossButton href={LINKS.research} variant="cotton" icon={<DocIcon />}>
                {t.hero.cta2}
              </GlossButton>
              <GlossButton href="#how" icon={<PlayIcon />}>
                {t.hero.cta1}
              </GlossButton>
            </motion.div>

            <motion.div variants={item} className="mt-5 flex items-center gap-2.5 font-mono text-[11.5px] text-ink-3">
              <span className="flex gap-[3px]" aria-hidden>
                <span className="h-3 w-[2px] bg-accent" />
                <span className="h-3 w-[2px] bg-accent/70" />
                <span className="h-3 w-[2px] bg-accent/40" />
              </span>
              {t.hero.note}
            </motion.div>
          </motion.div>

          {/* the country, on the right */}
          <div className="relative z-10 mx-auto w-full max-w-[300px] sm:max-w-[340px] lg:mx-0 lg:ml-auto">
            {map}
          </div>
        </div>

        {/* the product film (the frame waits here until the cut is in) */}
        <HeroVideo />

      </div>
    </section>
  );
}

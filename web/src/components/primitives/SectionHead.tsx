"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import { Brackets } from "./Brackets";

function Word({ word, accent, progress, range }: { word: string; accent: boolean; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.18, 1]);
  const blur = useTransform(progress, range, [8, 0]);
  const filter = useTransform(blur, (b) => `blur(${b}px)`);
  return (
    <motion.span style={{ opacity, filter }} className={`inline-block ${accent ? "text-accent" : ""}`}>
      {word}&nbsp;
    </motion.span>
  );
}

/** gojiberry-style blur → sharp heading, word by word, driven by scroll. `*word*` = accent. */
export function BlurReveal({ text, className = "" }: { text: string; className?: string }) {
  const ref = useRef<HTMLHeadingElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.92", "start 0.5"] });
  const words = text.split(" ");
  if (reduce) {
    return (
      <h2 ref={ref} className={className}>
        {words.map((w, i) => {
          const accent = w.startsWith("*");
          return (
            <span key={i} className={accent ? "text-accent" : ""}>
              {w.replace(/\*/g, "")}{" "}
            </span>
          );
        })}
      </h2>
    );
  }
  return (
    <h2 ref={ref} className={className}>
      {words.map((w, i) => (
        <Word
          key={i}
          word={w.replace(/\*/g, "")}
          accent={w.startsWith("*")}
          progress={scrollYProgress}
          range={[i / words.length, Math.min(1, (i + 1.5) / words.length)]}
        />
      ))}
    </h2>
  );
}

/** small label kicker + blur-reveal heading inside corner brackets */
export function SectionHead({ kicker, title, sub, align = "left" }: { kicker: string; title: string; sub?: string; align?: "left" | "center" }) {
  return (
    <div className={`group relative mx-auto max-w-[1120px] px-5 py-6 sm:px-6 ${align === "center" ? "text-center" : ""}`}>
      <Brackets size={10} className="text-ink-3" />
      <div className={`flex items-center gap-2 text-[13px] font-medium leading-none text-ink-2 ${align === "center" ? "justify-center" : ""}`}>
        <span className="size-[7px] rounded-[1.5px] bg-ink" />
        {kicker}
      </div>
      <BlurReveal text={title} className="mt-3 font-display text-[clamp(32px,4.6vw,60px)] font-normal leading-[1.04] tracking-[-0.05em] text-ink" />
      {sub && <p className="mt-3 text-[17px] leading-relaxed text-ink-2">{sub}</p>}
    </div>
  );
}

/** "+" crosshair hairline divider (gojiberry) */
export function Crosshair() {
  return (
    <div aria-hidden className="relative mx-auto max-w-[1360px] px-5">
      <div className="h-px bg-line" />
      <span className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 bg-paper px-1 font-mono text-[14px] leading-none text-ink-3">+</span>
    </div>
  );
}

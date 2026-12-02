"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useLang } from "@/lib/lang";
import { problemStory, type StepKey } from "@/content/problem-story";
import { SectionHead } from "@/components/primitives/SectionHead";
import dynamic from "next/dynamic";

const RealFactory3D = dynamic(() => import("@/components/hero/RealFactory3D"), { ssr: false });

// The problem as one factory's story, told as you scroll beside a live 3D model of it: tabs that play on their own (a line
// fills under the one that's on), the same factory from the same camera in every step, and small
// cards that come and go around it. It only plays while it's on screen, and it stops for good once
// you pick a step yourself.

const EASE = [0.2, 0.8, 0.2, 1] as const;

function Chip({ children, tone = "light", className = "" }: { children: React.ReactNode; tone?: "light" | "ok" | "warn" | "bad" | "dark"; className?: string }) {
  const tones = {
    light: "bg-white text-ink shadow-[0_8px_20px_-10px_rgba(0,0,0,0.6)]",
    ok: "bg-[#E9FBF2] text-green ring-1 ring-[#19c37d]/40",
    warn: "bg-[#fff0e8] text-accent-ink ring-1 ring-accent/35",
    bad: "bg-[#fdecec] text-[#c0393d] ring-1 ring-[#e5484d]/35",
    dark: "bg-ink text-white shadow-[0_8px_20px_-10px_rgba(0,0,0,0.6)]",
  };
  return <span className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-3 py-1.5 text-[12.5px] font-medium ${tones[tone]} ${className}`}>{children}</span>;
}

function Dot({ className }: { className: string }) {
  return <span className={`size-1.5 rounded-full ${className}`} />;
}

const pop = { initial: { opacity: 0, y: 10, scale: 0.94 }, animate: { opacity: 1, y: 0, scale: 1 }, exit: { opacity: 0, y: -6, scale: 0.96 } };

function Overlays({ step, c }: { step: StepKey; c: Record<StepKey, string> }) {
  const tone: Record<StepKey, { tone: "ok" | "warn" | "bad" | "dark"; dot?: string }> = {
    running: { tone: "ok", dot: "bg-green-2" },
    shaky: { tone: "warn", dot: "bg-accent" },
    blind: { tone: "dark" },
    late: { tone: "bad", dot: "bg-[#e5484d]" },
    leave: { tone: "bad" },
    shut: { tone: "bad" },
  };
  const k = tone[step];
  return (
    <AnimatePresence mode="wait">
      <motion.div key={step} {...pop} transition={{ duration: 0.4, ease: EASE }} className="absolute bottom-[4%] left-1/2 -translate-x-1/2">
        <Chip tone={k.tone}>
          {k.dot && <Dot className={k.dot} />}
          {c[step]}
        </Chip>
      </motion.div>
    </AnimatePresence>
  );
}

export function FactoryLife() {
  const { lang } = useLang();
  const s = problemStory[lang];
  const [i, setI] = useState(0);
  const steps = useRef<(HTMLLIElement | null)[]>([]);
  const step = s.steps[i].key;

  // the story moves with the page: a step is on once it crosses the middle of the screen
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setI(Number((e.target as HTMLElement).dataset.n));
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );
    steps.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, [lang]);

  const [ready, setReady] = useState(false);
  const markReady = useCallback(() => setReady(true), []);

  const go = (n: number) => steps.current[n]?.scrollIntoView({ behavior: "smooth", block: "center" });

  return (
    <section id="problem" className="bg-paper pt-20 md:pt-28">
      <SectionHead kicker={s.kicker} title={s.title} />

      <div className="mx-auto mt-6 grid max-w-[1180px] gap-x-14 px-5 sm:px-6 lg:grid-cols-[0.85fr_1.15fr]">
        {/* the factory stays put while the story scrolls past it */}
        <div className="life-sticky sticky top-[80px] z-10 -mx-5 bg-paper px-5 pb-2 lg:self-start lg:top-0 lg:col-start-2 lg:row-start-1 lg:mx-0 lg:flex lg:h-svh lg:items-center lg:bg-transparent lg:px-0 lg:pb-0">
          <div className="life-stage relative w-full py-2 lg:py-8" data-step={step}>
            <span className="life-noise absolute -inset-6" aria-hidden />
            <div className="life-model relative mx-auto aspect-[890/664] w-full max-lg:max-h-[42svh] max-lg:w-auto">
              <div className={`life-canvas absolute inset-0 transition-opacity duration-700 ${ready ? "" : "opacity-0"}`}>
                <RealFactory3D step={step} onReady={markReady} />
              </div>
              <div className="life-front absolute inset-0">
                <Overlays step={step} c={s.chips} />
              </div>
            </div>
            {/* where you are in the story */}
            <ol className="mt-3 flex justify-center gap-1.5" aria-hidden>
              {s.steps.map((st, n) => (
                <li key={st.key}>
                  <button type="button" tabIndex={-1} onClick={() => go(n)} className={`block h-1.5 rounded-full transition-all duration-300 ${n === i ? "w-6 bg-accent" : "w-1.5 bg-line hover:bg-ink-3"}`} />
                </li>
              ))}
            </ol>
          </div>
        </div>

        {/* the story, one step per screen */}
        <div className="lg:col-start-1 lg:row-start-1">
          <h3 className={`pt-6 text-ink ${lang === "bn" ? "font-bangla text-[clamp(20px,2.4vw,28px)] font-semibold leading-snug" : "font-display text-[clamp(26px,2.8vw,36px)] leading-[1.05]"}`}>{s.sub}</h3>
          <ol>
            {s.steps.map((st, n) => {
              const on = n === i;
              return (
                <li
                  key={st.key}
                  data-n={n}
                  ref={(el) => {
                    steps.current[n] = el;
                  }}
                  className="flex min-h-[58svh] items-center lg:min-h-[78svh]"
                >
                  <div className={`transition-opacity duration-500 ${on ? "opacity-100" : "opacity-25"}`}>
                    <span className={`font-mono text-[12px] ${on ? "text-accent" : "text-ink-3"}`}>0{n + 1}</span>
                    <p className={`mt-2 text-ink ${lang === "bn" ? "font-bangla text-[clamp(24px,3vw,36px)] font-semibold leading-snug" : "font-display text-[clamp(34px,4vw,56px)] leading-[1.02]"}`}>{st.head}</p>
                    <p className={`mt-3 max-w-[36ch] text-[17px] leading-snug text-ink-2 ${lang === "bn" ? "font-bangla" : ""}`}>{st.sub}</p>
                  </div>
                </li>
              );
            })}
          </ol>
          <div className="pb-16 font-mono text-[11px] text-ink-3">
            {s.sources.map((src) => (
              <a key={src.href} href={src.href} target="_blank" rel="noreferrer" className="mr-3 underline decoration-line underline-offset-2 hover:text-ink">
                {src.label} ↗
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

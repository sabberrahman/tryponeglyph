"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useLang } from "@/lib/lang";
import { Brackets } from "@/components/primitives/Brackets";
import { STORY, layersForStep, type Layers, type Mode } from "./story";

// The 3D chunk (three.js + map data) is only fetched when the section nears the viewport.
const MapScene = dynamic(() => import("./MapScene"), { ssr: false, loading: () => null });

function GlobeHud({ show }: { show: boolean }) {
  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute inset-0 grid place-items-center transition-opacity duration-700 ${show ? "opacity-100" : "opacity-0"}`}
    >
      <svg viewBox="0 0 400 400" className="h-[86%] max-h-[640px] w-auto">
        <circle cx="200" cy="200" r="190" fill="none" stroke="#5ec8ff" strokeOpacity="0.14" />
        <circle cx="200" cy="200" r="176" fill="none" stroke="#5ec8ff" strokeOpacity="0.22" strokeDasharray="2 6" />
        <circle cx="200" cy="200" r="196" fill="none" stroke="#5ec8ff" strokeOpacity="0.4" strokeDasharray="40 260" className="hud-spin" />
        {Array.from({ length: 72 }, (_, i) => {
          const a = (i / 72) * Math.PI * 2;
          const r1 = i % 6 === 0 ? 181 : 184;
          return (
            <line key={i} x1={200 + Math.cos(a) * r1} y1={200 + Math.sin(a) * r1} x2={200 + Math.cos(a) * 188} y2={200 + Math.sin(a) * 188} stroke="#5ec8ff" strokeOpacity="0.35" />
          );
        })}
      </svg>
    </div>
  );
}

export function MapSection() {
  const { t, lang } = useLang();
  const m = t.map;
  const reduce = useReducedMotion();
  const frameRef = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);
  const [inView, setInView] = useState(false);
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [mode, setMode] = useState<Mode>("3d");
  const [layers, setLayers] = useState<Layers>(layersForStep(0));
  const [focus, setFocus] = useState<number | null>(null);
  const [approved, setApproved] = useState(false);

  // load when within ~800px; render frames only while visible
  useEffect(() => {
    const el = frameRef.current;
    if (!el) return;
    const nearIO = new IntersectionObserver(([e]) => e.isIntersecting && setNear(true), { rootMargin: "800px 0px" });
    const viewIO = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.12 });
    nearIO.observe(el);
    viewIO.observe(el);
    return () => {
      nearIO.disconnect();
      viewIO.disconnect();
    };
  }, []);

  useEffect(() => {
    if (reduce) setPlaying(false);
  }, [reduce]);

  useEffect(() => {
    setLayers(layersForStep(step));
  }, [step]);

  // auto-advance the story while visible
  useEffect(() => {
    if (!playing || !inView || focus !== null || step >= STORY.length - 1) return;
    const id = window.setTimeout(() => setStep((s) => s + 1), STORY[step].ms);
    return () => window.clearTimeout(id);
  }, [step, playing, inView, focus]);

  const go = (s: number) => {
    setFocus(null);
    if (s < STORY.length - 1) setApproved(false);
    setStep(s);
  };
  const replay = () => {
    setFocus(null);
    setApproved(false);
    setStep(0);
    setPlaying(true);
  };
  const s = STORY[step];
  const storyDone = step === STORY.length - 1;

  return (
    <section id="map" className="relative bg-paper py-24 md:py-32">
      <div className="mx-auto max-w-[1360px] px-5">
        {/* header (goji style) */}
        <div className="group relative mx-auto max-w-[1120px] px-6 py-6">
          <Brackets size={10} className="text-ink-3" />
          <div className="flex items-center gap-2 font-hand text-[24px] leading-none text-green">
            <span className="grid size-4 place-items-center rounded-full bg-paper-2 ring-1 ring-line">
              <span className="size-1.5 rounded-full bg-green" />
            </span>
            {m.kicker}
          </div>
          <h2 className="mt-3 font-display text-[clamp(36px,5vw,64px)] font-normal leading-[1.02] tracking-[-0.05em] text-ink">{m.title}</h2>
          <p className="mt-3 max-w-[720px] text-[17px] leading-relaxed text-ink-2">{m.sub}</p>
        </div>

        {/* app window */}
        <div className="group relative mx-auto mt-10 max-w-[1240px] p-[6px]">
          <Brackets size={12} />
          <div className="overflow-hidden rounded-[18px] bg-[#040c14] shadow-[0_40px_80px_-40px_rgba(0,20,40,0.8)] ring-1 ring-black/60">
            <div className="flex items-center gap-3 border-b border-white/5 bg-[#071420] px-4 py-2.5">
              <span className="flex gap-1.5">
                <span className="size-2.5 rounded-full bg-[#FF5F57]" />
                <span className="size-2.5 rounded-full bg-[#FEBC2E]" />
                <span className="size-2.5 rounded-full bg-[#28C840]" />
              </span>
              <span className="mx-auto rounded-md bg-white/5 px-4 py-1 font-mono text-[11px] text-[#8fb3c9]">poneglyph / map</span>
              <span className="hidden items-center gap-1.5 font-mono text-[11px] text-[#8fb3c9] sm:flex">
                <span className="size-1.5 animate-pulse rounded-full bg-[#19c37d]" />
                {m.live}
              </span>
            </div>

            <div
              ref={frameRef}
              className="relative aspect-[3/4] w-full bg-[radial-gradient(ellipse_at_50%_40%,#0b2a44_0%,#061523_45%,#03080e_100%)] sm:aspect-[16/10] lg:max-h-[760px]"
            >
              {near && (
                <MapScene step={step} mode={mode} layers={layers} focus={focus} lang={lang} approved={approved} active={inView} onFocus={(id) => {
                  setFocus(id);
                  if (id !== null) setPlaying(false);
                }} />
              )}
              {!near && (
                <div className="absolute inset-0 grid place-items-center font-mono text-[12px] text-[#8fb3c9]">{m.loading}</div>
              )}

              <GlobeHud show={step === 0} />

              {/* HUD: title (tweet style) */}
              <div className="pointer-events-none absolute left-4 top-4 sm:left-6 sm:top-5">
                <div className="hidden font-hand text-[18px] leading-none text-[#6f93ab] sm:block">poneglyph map</div>
                <div className="mt-1.5 flex items-stretch gap-2.5">
                  <span className="w-[2px] rounded-full bg-[#5ec8ff]" />
                  <div>
                    <div className="font-bangla text-[15px] font-semibold leading-tight text-white sm:text-[17px]">
                      {lang === "bn" ? m.hudTitle : "বাংলাদেশ · লাইভ ঝুঁকি মানচিত্র"}
                    </div>
                    <div className="font-mono text-[11px] text-[#9cc9e4]">{lang === "bn" ? m.hudSub : m.hudTitle}</div>
                  </div>
                </div>
              </div>

              {/* HUD: mode + replay */}
              <div className="absolute right-4 top-4 flex items-center gap-2 sm:right-6 sm:top-5">
                <div className="flex rounded-md bg-white/5 p-0.5 ring-1 ring-white/10">
                  {(["3d", "2d"] as const).map((v) => (
                    <button
                      key={v}
                      type="button"
                      onClick={() => setMode(v)}
                      className={`rounded-[5px] px-2.5 py-1 font-mono text-[11px] transition-colors ${mode === v ? "bg-[#5ec8ff] text-[#03101a]" : "text-[#9cc9e4] hover:text-white"}`}
                    >
                      {v}
                    </button>
                  ))}
                </div>
                <button type="button" onClick={replay} className="rounded-md bg-white/5 px-2.5 py-1.5 font-mono text-[11px] text-[#9cc9e4] ring-1 ring-white/10 transition-colors hover:text-white">
                  ↻ {m.replay}
                </button>
              </div>

              {/* HUD: layers */}
              <AnimatePresence>
                {step >= 1 && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-x-3 top-[4.3rem] flex flex-row flex-wrap gap-1.5 sm:inset-x-auto sm:left-6 sm:top-auto sm:bottom-14 sm:flex-col"
                  >
                    {(Object.keys(layers) as (keyof Layers)[]).map((k) => (
                      <button
                        key={k}
                        type="button"
                        onClick={() => setLayers((l) => ({ ...l, [k]: !l[k] }))}
                        className={`flex w-fit items-center gap-1.5 rounded-full px-2 py-0.5 font-mono text-[10px] ring-1 transition-colors sm:gap-2 sm:px-2.5 sm:py-1 sm:text-[11px] ${
                          layers[k] ? "bg-white/10 text-white ring-white/25" : "bg-transparent text-[#6f93ab] ring-white/10"
                        }`}
                      >
                        <span
                          className="size-2 rounded-full"
                          style={{ background: layers[k] ? { factories: "#ffd27a", gas: "#ff6b72", unrest: "#f5a524", orders: "#ff9f43" }[k] : "#33506a" }}
                        />
                        {m.layers[k]}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>

              {/* HUD: story card */}
              <div className="absolute inset-x-3 bottom-12 sm:inset-x-auto sm:bottom-16 sm:right-6 sm:w-[340px]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={`${step}-${lang}`}
                    initial={{ opacity: 0, y: 10, filter: "blur(6px)" }}
                    animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    exit={{ opacity: 0, y: -6, filter: "blur(4px)" }}
                    transition={{ duration: 0.35 }}
                    className="rounded-[14px] bg-[#04111d]/80 p-3 ring-1 ring-[#5ec8ff]/25 backdrop-blur-md sm:p-4"
                  >
                    <div className="flex items-baseline gap-2 font-hand text-[21px] leading-none text-[#5ec8ff]">
                      <span className="font-mono text-[11px] text-[#4f7088]">{step + 1}/{STORY.length}</span>
                      {s.kicker[lang]}
                    </div>
                    <div className="mt-1 font-display text-[18px] leading-tight tracking-[-0.03em] text-white sm:text-[22px]">{s.title[lang]}</div>
                    <p className="mt-1 text-[13px] leading-snug text-[#b7d3e4] sm:text-[14px]">{s.body[lang]}</p>
                    {step === 3 && (
                      <div className="mt-3 grid grid-cols-3 gap-2 font-mono text-[11px]">
                        <div className="rounded-md bg-[#ff6b72]/12 px-2 py-1.5 text-[#ffb3b6] ring-1 ring-[#ff6b72]/30">78%<div className="text-[9.5px] text-[#ff8a8f]">late risk</div></div>
                        <div className="rounded-md bg-[#ff6b72]/12 px-2 py-1.5 text-[#ffb3b6] ring-1 ring-[#ff6b72]/30">+9 d<div className="text-[9.5px] text-[#ff8a8f]">delay</div></div>
                        <div className="rounded-md bg-[#f5a524]/12 px-2 py-1.5 text-[#ffe0a3] ring-1 ring-[#f5a524]/30">$48k<div className="text-[9.5px] text-[#f5c46a]">air if late</div></div>
                      </div>
                    )}
                    {step === 4 && (
                      <div className="mt-3">
                        <div className="flex items-center gap-2 font-mono text-[12px]">
                          <span className="rounded-md bg-[#19c37d]/15 px-2 py-1 text-[#9ff0c9] ring-1 ring-[#19c37d]/40">$3k subcontract</span>
                          <span className="text-[#6f93ab]">vs</span>
                          <span className="rounded-md bg-white/5 px-2 py-1 text-[#8fb3c9] line-through ring-1 ring-white/10">$48k air</span>
                        </div>
                        {approved ? (
                          <div className="mt-3 font-mono text-[12px] text-[#9ff0c9]">{m.approved}</div>
                        ) : (
                          <button type="button" onClick={() => setApproved(true)} className="gloss gloss-green mt-3 !h-10 !px-5 !text-[15px]">
                            {m.approve}
                          </button>
                        )}
                      </div>
                    )}
                    {storyDone && approved && <div className="mt-2 font-mono text-[10.5px] text-[#6f93ab]">{m.explore}</div>}
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* HUD: progress */}
              <div className="absolute inset-x-3 bottom-3 flex items-center gap-3 sm:inset-x-6 sm:bottom-5">
                <button
                  type="button"
                  onClick={() => (storyDone ? replay() : setPlaying((p) => !p))}
                  aria-label={playing ? m.pause : m.play}
                  className="grid size-7 shrink-0 place-items-center rounded-full bg-white/10 text-white ring-1 ring-white/15 hover:bg-white/15"
                >
                  {playing && !storyDone ? (
                    <svg viewBox="0 0 12 12" className="size-3" fill="currentColor"><rect x="2" y="1.5" width="3" height="9" rx="1" /><rect x="7" y="1.5" width="3" height="9" rx="1" /></svg>
                  ) : (
                    <svg viewBox="0 0 12 12" className="ml-0.5 size-3" fill="currentColor"><path d="M2.5 1.5v9l8-4.5z" /></svg>
                  )}
                </button>
                <div className="flex flex-1 gap-1.5">
                  {STORY.map((st, i) => (
                    <button key={i} type="button" onClick={() => go(i)} className="group/seg flex-1 py-2" aria-label={st.title[lang]}>
                      <span className="relative block h-[3px] overflow-hidden rounded-full bg-white/12">
                        <span
                          key={`${i}-${step}-${playing}-${inView}-${focus}`}
                          className="absolute inset-y-0 left-0 rounded-full bg-[#5ec8ff]"
                          style={
                            i < step
                              ? { width: "100%" }
                              : i === step
                                ? playing && inView && focus === null && !storyDone
                                  ? { width: "100%", animation: `mapfill ${st.ms}ms linear forwards` }
                                  : { width: "100%" }
                                : { width: "0%" }
                          }
                        />
                      </span>
                    </button>
                  ))}
                </div>
              </div>

            </div>
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/5 bg-[#071420] px-4 py-2 font-mono text-[10px] text-[#5d8199]">
              <span>{m.attribution}</span>
              <span className="hidden md:inline">{m.explore}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

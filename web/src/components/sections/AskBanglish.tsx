"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useInView } from "motion/react";
import { useRef } from "react";
import { useLang } from "@/lib/lang";
import { sections } from "@/content/sections";
import { react } from "@/lib/mascot";
import { LogoMark } from "@/components/brand/Logo";

// the bangla voice note
const VOICE = "/audio/alert-bn.m4a";

const WAVE = [6, 10, 16, 12, 20, 14, 8, 18, 22, 12, 9, 15, 19, 11, 7, 13, 21, 16, 10, 8];

/** the factory hears first: the alert in the factory app (voice note in bangla → the fix → one-tap approve) */
export function AskBanglish() {
  const { lang } = useLang();
  const a = sections[lang].ask;
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { once: true, amount: 0.45 });
  const [stage, setStage] = useState(0);
  const [approved, setApproved] = useState(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!seen) return;
    const ids = [window.setTimeout(() => setStage(1), 200), window.setTimeout(() => setStage(2), 1100), window.setTimeout(() => setStage(3), 2000)];
    return () => ids.forEach((id) => window.clearTimeout(id));
  }, [seen]);

  // the real voice note; loads only when someone presses play
  const audio = useRef<HTMLAudioElement | null>(null);
  const toggleVoice = () => {
    if (!audio.current) {
      audio.current = new Audio(VOICE);
      audio.current.addEventListener("ended", () => setPlaying(false));
    }
    const v = audio.current;
    if (playing) {
      v.pause();
      v.currentTime = 0;
      setPlaying(false);
    } else {
      react("brief");
      v.currentTime = 0;
      void v.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
    }
  };
  useEffect(() => () => audio.current?.pause(), []);

  const PlayGlyph = ({ cls }: { cls: string }) =>
    playing ? (
      <svg viewBox="0 0 12 12" className={cls} fill="currentColor"><rect x="2" y="1.5" width="3" height="9" rx="1" /><rect x="7" y="1.5" width="3" height="9" rx="1" /></svg>
    ) : (
      <svg viewBox="0 0 12 12" className={`ml-0.5 ${cls}`} fill="currentColor"><path d="M2.5 1.5v9l8-4.5z" /></svg>
    );

  return (
    <section id="ask" className="bg-paper py-20 md:py-28">
      <div ref={ref} className="mx-auto grid max-w-[1180px] items-center gap-10 px-5 sm:px-6 lg:grid-cols-[1.25fr_1fr] lg:gap-16">
        {/* window */}
        <div className="overflow-hidden rounded-[16px] bg-white shadow-[0_40px_80px_-40px_rgba(0,0,0,0.45)] ring-1 ring-black/10">
          <div className="flex items-center gap-2 border-b border-black/5 bg-[#F6F6F6] px-3 py-2">
            <span className="flex gap-1.5">
              <span className="size-2.5 rounded-full bg-[#FF5F57]" />
              <span className="size-2.5 rounded-full bg-[#FEBC2E]" />
              <span className="size-2.5 rounded-full bg-[#28C840]" />
            </span>
            <span className="mx-auto font-mono text-[11px] text-ink-3">poneglyph · factory app</span>
          </div>
          <div className="wa-chat flex min-h-[360px] flex-col gap-3 p-4 sm:p-6">
            <AnimatePresence>
              {stage >= 1 && (
                <motion.div
                  key="voice"
                  initial={{ opacity: 0, y: 10, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  className="w-fit max-w-[88%] rounded-[20px] rounded-bl-[6px] bg-white px-3 py-2.5 shadow-sm ring-1 ring-black/5"
                >
                  <div className="mb-1.5 flex items-center gap-1.5 font-mono text-[11px] text-ink-3">
                    <LogoMark className="size-4" live={false} />
                    {a.from}
                  </div>
                  <button type="button" onClick={toggleVoice} aria-label={a.voice} className="flex items-center gap-2.5">
                    <span className="grid size-8 place-items-center rounded-full bg-green text-white">
                      <PlayGlyph cls="size-3" />
                    </span>
                    <span className="flex h-6 items-center gap-[3px]">
                      {WAVE.slice(0, 14).map((h, i) => (
                        <motion.span
                          key={i}
                          className="w-[3px] rounded-full bg-green-2"
                          animate={playing ? { height: [h * 0.35, h * 0.9, h * 0.5] } : { height: h * 0.45 }}
                          transition={playing ? { duration: 0.5, repeat: Infinity, repeatType: "mirror", delay: i * 0.04 } : { duration: 0.3 }}
                        />
                      ))}
                    </span>
                    <span className="font-mono text-[11px] text-ink-3">{a.voiceNote}</span>
                  </button>
                </motion.div>
              )}
              {stage >= 2 && (
                <motion.div
                  key="bangla"
                  initial={{ opacity: 0, y: 10, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ type: "spring", stiffness: 300, damping: 18 }}
                  className="gloss-bubble-coral w-fit max-w-[88%] rounded-[20px] rounded-bl-[6px] px-4 py-2 font-bangla text-[17px] font-medium leading-snug text-[#5a2a10]"
                >
                  {a.bangla}
                </motion.div>
              )}
              {stage >= 3 && (
                <motion.div
                  key="fix"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="w-full max-w-[92%] rounded-[14px] rounded-tl-[6px] bg-white p-4 shadow-sm ring-1 ring-black/5"
                >
                  <p className="text-[15px] leading-relaxed text-ink">{a.answer}</p>
                  <div className="mt-3 flex items-center gap-3">
                    <button type="button" onClick={() => {
                        if (!approved) react("approve");
                        setApproved(true);
                      }} className="gloss gloss-green !h-10 !px-5 !text-[15px]">
                      {approved ? "✓" : a.approve}
                    </button>
                    {approved && <span className="font-hand text-[20px] leading-tight text-green">{a.done}</span>}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* copy */}
        <div className="lg:order-none">
          <button type="button" onClick={toggleVoice} className="flex items-center gap-3" aria-label={a.voice}>
            <span className="grid size-9 place-items-center rounded-full bg-ink text-white">
              <PlayGlyph cls="size-3" />
            </span>
            <span className="flex h-7 items-center gap-[3px]">
              {WAVE.map((h, i) => (
                <motion.span
                  key={i}
                  className="w-[4px] rounded-full bg-ink/70"
                  animate={playing ? { height: [h * 0.4, h, h * 0.6] } : { height: h * 0.5 }}
                  transition={playing ? { duration: 0.6, repeat: Infinity, repeatType: "mirror", delay: i * 0.04 } : { duration: 0.3 }}
                />
              ))}
            </span>
            <span className="font-hand text-[20px] text-ink-2">
              {a.voice} <span className="font-mono text-[11px] text-ink-3">({a.voiceNote})</span>
            </span>
          </button>
          <div className="mt-6 font-hand text-[24px] leading-none text-green">{a.kicker}</div>
          <h2 className="mt-2 font-display text-[clamp(32px,4vw,52px)] leading-[1.04] tracking-[-0.05em] text-ink">{a.title}</h2>
          <p className="mt-3 max-w-[420px] text-[17px] leading-relaxed text-ink-2">{a.body}</p>
        </div>
      </div>
    </section>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";
import { MOODY, type MoodyLine } from "@/content/moody-lines";
import { SAY, STAMP, say } from "./speech";

// Moody's speech bubble, under the header Moody. It says hello once, says a line for each part of
// the page you scroll into (only if that part has lines, once per visit, never over itself), and
// replays the next moment when you tap Moody. A dated line rewinds the timer on Moody's forehead to
// that day. Lines type themselves out; screen readers get the whole line at once.

const TYPE_MS = 24;
const readFor = (text: string) => Math.max(3000, 1400 + text.length * 45);
const fmtDate = (d: string) => `${d.slice(0, 2)}.${d.slice(2, 4)}.${d.slice(4, 6)}`;

export default function MoodySpeech({ headId }: { headId: string }) {
  const [line, setLine] = useState<(MoodyLine & { id: number }) | null>(null);
  const [typed, setTyped] = useState(0);
  const speaking = useRef(false);
  const hideT = useRef(0);

  // the bubble listens to Moody's voice
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const onSay = (e: Event) => {
      const l = (e as CustomEvent<MoodyLine>).detail;
      const ms = readFor(l.text);
      window.clearTimeout(hideT.current);
      speaking.current = true;
      setLine({ ...l, id: performance.now() });
      setTyped(reduce ? l.text.length : 0);
      window.dispatchEvent(new CustomEvent(STAMP, { detail: { digits: l.date ?? null, ms } }));
      hideT.current = window.setTimeout(() => {
        speaking.current = false;
        setLine(null);
      }, ms);
    };
    window.addEventListener(SAY, onSay);
    return () => {
      window.removeEventListener(SAY, onSay);
      window.clearTimeout(hideT.current);
    };
  }, []);

  // type the line out
  useEffect(() => {
    if (!line || typed >= line.text.length) return;
    const t = window.setTimeout(() => setTyped((n) => n + 1), TYPE_MS);
    return () => window.clearTimeout(t);
  }, [line, typed]);

  // hello, taps, and a line for each part of the page you scroll into
  useEffect(() => {
    const counters: Record<string, number> = {};
    const next = (key: string, list: MoodyLine[]) => {
      const i = counters[key] ?? 0;
      counters[key] = i + 1;
      return list[i % list.length];
    };

    const hello = window.setTimeout(() => say(MOODY.hello), 1400);

    const head = document.getElementById(headId);
    const onTap = () => say(next("taps", MOODY.taps));
    head?.addEventListener("click", onTap);

    // a part speaks when at least 40% of it has been on screen for a moment
    const timers = new Map<Element, number>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          const name = e.target.getAttribute("data-moody-section") ?? "";
          const lines = MOODY.sections[name];
          if (!lines?.length) continue;
          window.clearTimeout(timers.get(e.target));
          if (!e.isIntersecting) continue;
          timers.set(
            e.target,
            window.setTimeout(() => {
              if (!speaking.current) say(next(`s:${name}`, lines));
            }, 900),
          );
        }
      },
      { threshold: 0.4 },
    );
    // the hello covers the top, so the parts start listening only once it has been said
    const start = window.setTimeout(() => {
      document.querySelectorAll("[data-moody-section]").forEach((el) => io.observe(el));
    }, 6000);

    return () => {
      window.clearTimeout(hello);
      window.clearTimeout(start);
      timers.forEach((t) => window.clearTimeout(t));
      io.disconnect();
      head?.removeEventListener("click", onTap);
    };
  }, [headId]);

  return (
    <div className={`bubble${line ? " on" : ""}`} aria-live="polite">
      {line && (
        <>
          <span className="bubble-text" aria-hidden="true">
            {line.date && <span className="bubble-stamp">{fmtDate(line.date)}</span>}
            {line.text.slice(0, typed)}
            <span className={`caret${typed >= line.text.length ? " done" : ""}`} />
          </span>
          <span className="sr-only">{line.date ? `${fmtDate(line.date)}: ${line.text}` : line.text}</span>
        </>
      )}
    </div>
  );
}

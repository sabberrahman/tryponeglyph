"use client";

import { useEffect, useState } from "react";
import { useLang } from "@/lib/lang";
import { wire, type WireItem } from "@/content/wire";

const toneDot: Record<WireItem["tone"], string> = {
  risk: "bg-risk",
  warn: "bg-amber",
  info: "bg-green-2",
};

function useDhakaClock() {
  const [time, setTime] = useState<string | null>(null);
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Dhaka",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    });
    const tick = () => setTime(fmt.format(new Date()));
    tick();
    const id = window.setInterval(tick, 15_000);
    return () => window.clearInterval(id);
  }, []);
  return time;
}

/** heyclicky's fake macOS menu bar → our "factory wire": sourced facts scrolling like a news wire. */
export function StatusBar() {
  const { t } = useLang();
  const time = useDhakaClock();

  return (
    <div className="relative z-50 flex h-8 items-center border-b border-line bg-paper-2 font-mono text-[11px] text-ink-2">
      <div className="flex h-full shrink-0 items-center gap-2 border-r border-line pl-4 pr-3 text-ink">
        <span className="relative flex size-2">
          <span className="absolute inline-flex size-full animate-ping rounded-full bg-risk opacity-60 motion-reduce:animate-none" />
          <span className="relative inline-flex size-2 rounded-full bg-risk" />
        </span>
        <span className="hidden sm:inline">{t.wire.label}</span>
      </div>

      <div className="marquee relative h-full flex-1 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_3%,#000_97%,transparent)]">
        <div className="marquee-track h-full">
          {[0, 1].map((copyIdx) => (
            <div key={copyIdx} className="flex h-full items-center" aria-hidden={copyIdx === 1}>
              {wire.map((item) => (
                <a
                  key={`${copyIdx}-${item.tag}`}
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  tabIndex={copyIdx === 1 ? -1 : 0}
                  title={`source: ${item.source}`}
                  className="flex h-full items-center gap-2 px-5 transition-colors hover:text-ink"
                >
                  <span className={`size-1.5 rounded-full ${toneDot[item.tone]}`} />
                  <span className="text-ink">{item.tag}</span>
                  <span>{item.text}</span>
                  <span className="text-ink-3">↗</span>
                </a>
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="flex h-full shrink-0 items-center gap-2 border-l border-line px-4 text-ink">
        <span className="text-ink-3">{t.wire.dhaka}</span>
        <span className="tabular-nums">{time ?? "--:--"}</span>
      </div>
    </div>
  );
}

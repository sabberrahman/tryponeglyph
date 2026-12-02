"use client";

import { useRef, useState, type ReactNode } from "react";
import { useLang } from "@/lib/lang";
import { ACCORD } from "@/content/districts";

// Hover (or tap) a district on the hex board: its pillars are copied into the top layer and lifted out
// of the board, the rest dims, and a small card gives its count from the Accord list.

const BN_DIGITS = "০১২৩৪৫৬৭৮৯";
const bn = (s: string) => s.replace(/\d/g, (d) => BN_DIGITS[+d]);

type Card = { name: string; n: number; x: number; y: number };

export function HexHover({ children }: { children: ReactNode }) {
  const box = useRef<HTMLDivElement>(null);
  const current = useRef<string | null>(null);
  const [card, setCard] = useState<Card | null>(null);
  const { lang } = useLang();

  function show(name: string | null) {
    const root = box.current;
    const svg = root?.querySelector("svg");
    const lift = svg?.querySelector<SVGGElement>(".hx-lift");
    if (!root || !svg || !lift || current.current === name) return;
    current.current = name;
    svg.querySelectorAll(".hx-off").forEach((el) => el.classList.remove("hx-off"));
    lift.replaceChildren();
    svg.classList.toggle("is-hover", !!name);
    if (!name) return setCard(null);

    const own = svg.querySelectorAll<SVGGElement>(`.hx-row [data-d="${CSS.escape(name)}"]`);
    own.forEach((g) => {
      lift.appendChild(g.cloneNode(true));
      g.classList.add("hx-off");
    });
    lift.classList.remove("is-up");
    void lift.getBoundingClientRect(); // restart the lift animation
    lift.classList.add("is-up");

    const r = lift.getBoundingClientRect();
    const b = root.getBoundingClientRect();
    setCard({ name, n: +(own[0]?.dataset.n ?? 0), x: r.left + r.width / 2 - b.left, y: r.top - b.top });
  }

  const share = card ? Math.round((card.n / ACCORD.total) * 1000) / 10 : 0;

  return (
    <div
      ref={box}
      className="relative"
      onPointerOver={(e) => {
        const g = (e.target as Element).closest<SVGGElement>(".hx-row [data-d], .hx-lift [data-d]");
        if (g) show(g.dataset.d!);
      }}
      onPointerLeave={() => show(null)}
    >
      {children}
      {card && (
        <div
          className="hx-card pointer-events-none absolute z-10 -translate-x-1/2 -translate-y-full whitespace-nowrap rounded-xl bg-ink px-3 py-2 text-white shadow-lg"
          style={{ left: card.x, top: card.y - 10 }}
        >
          <div className="font-mono text-[11px] text-white/60">{card.name}</div>
          <div className={lang === "bn" ? "font-bangla text-[15px]" : "text-[15px]"}>
            {lang === "bn" ? `${bn(String(card.n))}টি কারখানা` : `${card.n.toLocaleString("en-US")} ${card.n === 1 ? "factory" : "factories"}`}
          </div>
          {card.n > 0 && (
            <div className="mt-1.5 flex items-center gap-2">
              <span className="h-1 w-20 overflow-hidden rounded-full bg-white/15">
                <span className="block h-full rounded-full bg-accent" style={{ width: `${Math.max(2, share)}%` }} />
              </span>
              <span className="font-mono text-[10.5px] text-white/60">{lang === "bn" ? `${bn(String(share))}%` : `${share}%`}</span>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

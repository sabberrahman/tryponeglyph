"use client";

import { useEffect, useState } from "react";
import { useLang } from "@/lib/lang";

function LangSwitch() {
  const { lang, setLang } = useLang();
  return (
    <div className="flex items-center rounded-full bg-paper-2 p-[3px] ring-1 ring-line" role="group" aria-label="Language">
      {(["en", "bn"] as const).map((l) => (
        <button
          key={l}
          type="button"
          onClick={() => setLang(l)}
          aria-pressed={lang === l}
          className={`rounded-full px-2.5 py-[3px] text-[12.5px] leading-5 transition-all ${
            lang === l ? "bg-white text-ink shadow-[0_1px_2px_rgba(0,0,0,0.08)] ring-1 ring-line" : "text-ink-3 hover:text-ink"
          } ${l === "bn" ? "font-bangla" : ""}`}
        >
          {l === "en" ? "EN" : "বাং"}
        </button>
      ))}
    </div>
  );
}

/** a plain bar at the top of the page that folds into a floating pill once you scroll */
export function Nav() {
  const { t } = useLang();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    let on = false;
    const check = () => {
      const next = window.scrollY > 12;
      if (next !== on) {
        on = next;
        setScrolled(next);
      }
    };
    check();
    window.addEventListener("scroll", check, { passive: true });
    return () => window.removeEventListener("scroll", check);
  }, []);

  return (
    <header className="sticky top-0 z-40 flow-root h-[72px] px-3 sm:px-5">
      <div className={`nav-bar ${scrolled ? "is-pill" : ""}`}>
        <a href="#top" aria-label="poneglyph home" className="flex items-center gap-2">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo-bare.png" alt="" width={48} height={48} className="nav-logo" />
          <span className="text-[19px] font-semibold tracking-[-0.035em] text-ink">poneglyph</span>
        </a>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Main">
          {t.nav.links.map((link) => (
            <a key={link.href} href={link.href} className="text-[14px] text-ink-2 transition-colors hover:text-ink">
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center justify-end gap-2.5">
          <LangSwitch />
          <a
            href="#how"
            className="gloss gloss-green !hidden !h-9 !gap-1.5 !rounded-[10px] !px-3.5 !text-[13.5px] sm:!inline-flex"
          >
            {t.nav.cta}
            <svg viewBox="0 0 16 16" className="size-3.5" fill="none" aria-hidden>
              <path d="M3 8h9m0 0L8.5 4.5M12 8l-3.5 3.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
        </div>
      </div>
    </header>
  );
}

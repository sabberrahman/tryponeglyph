"use client";

import { Fragment, useCallback, useEffect, useRef, useState, type PointerEvent, type RefObject } from "react";
import { createPortal } from "react-dom";
import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { useLang } from "@/lib/lang";
import { react } from "@/lib/mascot";
import { FILM_CHAPTERS, FILM_LINES, captionAt, chapterAt, lineAt } from "@/content/film";

const PILL = { w: 168, h: 50 }; // keep in sync with the pill's size below — used to clamp it inside the frame
const EDGE = 14;

function PlayIcon({ big }: { big?: boolean }) {
  return (
    <svg viewBox="0 0 16 16" className={big ? "ml-1 size-8" : "size-[18px]"} fill="currentColor" aria-hidden>
      <path d="M4.5 2.6v10.8a.8.8 0 0 0 1.2.7l8.6-5.4a.8.8 0 0 0 0-1.4L5.7 1.9a.8.8 0 0 0-1.2.7z" />
    </svg>
  );
}
function PauseIcon() {
  return (
    <svg viewBox="0 0 16 16" className="size-[18px]" fill="currentColor" aria-hidden>
      <rect x="3.5" y="2.5" width="3.2" height="11" rx="1" />
      <rect x="9.3" y="2.5" width="3.2" height="11" rx="1" />
    </svg>
  );
}
function ReplayIcon() {
  return (
    <svg viewBox="0 0 20 20" className="size-8" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M4 10a6 6 0 1 0 1.8-4.3M4 3.5v3h3" />
    </svg>
  );
}
function SoundIcon({ muted }: { muted: boolean }) {
  return (
    <svg viewBox="0 0 20 20" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M3.5 7.5h3l4-3.5v12l-4-3.5h-3z" fill="currentColor" />
      {muted ? <path d="M13.5 8l4 4M17.5 8l-4 4" /> : <path d="M13.5 7.2a4 4 0 0 1 0 5.6M15.6 5a7 7 0 0 1 0 10" />}
    </svg>
  );
}
function FullIcon() {
  return (
    <svg viewBox="0 0 20 20" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M3.5 7.5v-4h4M16.5 7.5v-4h-4M3.5 12.5v4h4M16.5 12.5v4h-4" />
    </svg>
  );
}
function CcIcon() {
  return (
    <svg viewBox="0 0 20 20" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <rect x="2.5" y="4.5" width="15" height="11" rx="2.5" />
      <path d="M8.6 8.4a1.9 1.9 0 1 0 0 3.2M13.8 8.4a1.9 1.9 0 1 0 0 3.2" />
    </svg>
  );
}
function ListIcon() {
  return (
    <svg viewBox="0 0 20 20" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" aria-hidden>
      <path d="M7.5 5.5h9M7.5 10h9M7.5 14.5h6M3.8 5.5h.01M3.8 10h.01M3.8 14.5h.01" />
    </svg>
  );
}
function CloseIcon() {
  return (
    <svg viewBox="0 0 20 20" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden>
      <path d="M5 5l10 10M15 5L5 15" />
    </svg>
  );
}

const fmt = (s: number) => {
  if (!Number.isFinite(s) || s < 0) s = 0;
  return `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
};

/**
 * heyclicky-style hero video: one big rounded frame with a quiet, muted preview loop and a green
 * "play video" pill that follows the cursor. Pressing play (or any "#watch" link on the page) opens
 * the full film in a theater player: the page dims and blurs, custom controls, Esc / outside click to close.
 * The full film only downloads on the first play (phones get the 720p file).
 */
export function HeroVideo({ src, srcMobile, preview, poster }: { src?: string; srcMobile?: string; preview?: string; poster?: string }) {
  const { t } = useLang();
  const reduce = useReducedMotion();
  const frameRef = useRef<HTMLDivElement>(null);
  const previewRef = useRef<HTMLVideoElement>(null);
  const filmRef = useRef<HTMLVideoElement>(null);
  const inView = useRef(true);
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [hover, setHover] = useState(false);
  useEffect(() => setMounted(true), []);

  // pill position, in px from the frame's top-left. starts centred; springs after the cursor.
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 420, damping: 38, mass: 0.6 });
  const sy = useSpring(y, { stiffness: 420, damping: 38, mass: 0.6 });

  const centre = () => {
    const r = frameRef.current?.getBoundingClientRect();
    if (!r) return;
    x.set(r.width / 2);
    y.set(r.height / 2);
  };

  useEffect(() => {
    centre();
    const ro = new ResizeObserver(() => {
      if (!hover) centre();
    });
    if (frameRef.current) ro.observe(frameRef.current);
    return () => ro.disconnect();
  }, [hover]); // eslint-disable-line react-hooks/exhaustive-deps

  const follow = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || reduce) return;
    const r = e.currentTarget.getBoundingClientRect();
    const minX = PILL.w / 2 + EDGE;
    const minY = PILL.h / 2 + EDGE;
    x.set(Math.min(Math.max(e.clientX - r.left, minX), r.width - minX));
    y.set(Math.min(Math.max(e.clientY - r.top, minY), r.height - minY));
  };

  // play() is called right inside the click, so phones allow sound
  const openPlayer = useCallback(() => {
    const v = filmRef.current;
    if (!v || !src) return; // no video yet — the poster stays
    react("video");
    if (!v.getAttribute("src")) v.src = srcMobile && window.matchMedia("(max-width: 767px)").matches ? srcMobile : src;
    if (v.ended) v.currentTime = 0;
    v.muted = false;
    void v.play().catch(() => {
      v.muted = true; // the browser refused sound: play muted, the mute button turns it on
      void v.play().catch(() => {});
    });
    previewRef.current?.pause();
    setOpen(true);
  }, [src, srcMobile]);

  const closePlayer = useCallback(() => {
    filmRef.current?.pause();
    if (document.fullscreenElement) void document.exitFullscreen().catch(() => {});
    setOpen(false);
    if (!reduce && inView.current) void previewRef.current?.play().catch(() => {});
  }, [reduce]);

  // the preview loop only runs while the frame is on screen, so scrolling stays smooth
  useEffect(() => {
    const el = frameRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        inView.current = e.isIntersecting;
        const v = previewRef.current;
        if (!v || open) return;
        if (!e.isIntersecting) v.pause();
        else if (!reduce) void v.play().catch(() => {});
      },
      { threshold: 0.15 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [reduce, open]);

  // every "watch the demo" link (nav, hero, last section, footer) opens the player
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.('a[href="#watch"]');
      if (!a || !src) return;
      e.preventDefault();
      openPlayer();
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [openPlayer, src]);

  // lock the page scroll while the player is open
  useEffect(() => {
    if (!open) return;
    const html = document.documentElement;
    const prev = html.style.overflow;
    html.style.overflow = "hidden";
    return () => {
      html.style.overflow = prev;
    };
  }, [open]);

  return (
    <div id="watch" className="relative z-10 mx-auto w-full max-w-[940px] scroll-mt-24 px-1 pb-20">
      <div
        ref={frameRef}
        onPointerEnter={() => setHover(true)}
        onPointerMove={follow}
        onPointerLeave={() => {
          setHover(false);
          centre();
        }}
        onClick={openPlayer}
        className={`relative aspect-video w-full overflow-hidden rounded-[22px] bg-[#141413] shadow-[0_50px_90px_-40px_rgba(0,0,0,0.55),0_2px_8px_rgba(0,0,0,0.08)] ring-1 ring-black/80 cursor-pointer md:cursor-none`}
      >
        {src ? (
          <video
            ref={previewRef}
            className="absolute inset-0 h-full w-full object-cover"
            src={preview ?? src}
            poster={poster}
            autoPlay={!reduce}
            muted
            loop
            playsInline
            preload={preview ? "auto" : "none"}
            disablePictureInPicture
          />
        ) : (
          <Poster />
        )}

        {/* the cursor-following pill (the page's orange action button) */}
        <motion.div
          aria-hidden
          style={{ left: sx, top: sy, width: PILL.w, height: PILL.h }}
          className="pointer-events-none absolute z-10 -translate-x-1/2 -translate-y-1/2"
        >
          <span className="gloss gloss-accent !flex !h-full !w-full !gap-2.5 !rounded-full !px-0 justify-center !text-[18px] max-sm:scale-[0.74]">
            <PlayIcon />
            play video
          </span>
        </motion.div>
      </div>
      <div className="mt-3 text-center font-mono text-[12px] text-ink-3">{t.video.title}</div>
      {mounted && src && createPortal(<Theater open={open} onClose={closePlayer} filmRef={filmRef} poster={poster} />, document.body)}
    </div>
  );
}

/** the theater player: dims + blurs the page, custom controls that hide while playing,
 *  chapters on the bar, captions, and a transcript you can click to jump */
function Theater({ open, onClose, filmRef, poster }: { open: boolean; onClose: () => void; filmRef: RefObject<HTMLVideoElement | null>; poster?: string }) {
  const boxRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const playedRef = useRef<HTMLDivElement>(null);
  const bufRef = useRef<HTMLDivElement>(null);
  const thumbRef = useRef<HTMLDivElement>(null);
  const tipRef = useRef<HTMLDivElement>(null);
  const timeRef = useRef<HTMLSpanElement>(null);
  const chapRef = useRef<HTMLSpanElement>(null);
  const capRef = useRef<HTMLSpanElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const dragging = useRef(false);
  const hideT = useRef<number | undefined>(undefined);
  const lineOn = useRef(-2);
  const capOn = useRef(-2);
  const panelOn = useRef(false);
  const [playing, setPlaying] = useState(false);
  const [ended, setEnded] = useState(false);
  const [muted, setMuted] = useState(false);
  const [ui, setUi] = useState(true);
  const [dur, setDur] = useState(0);
  const [cc, setCc] = useState(false);
  const [panel, setPanel] = useState(false);
  panelOn.current = panel;

  // keep the highlighted transcript line in view (scrolls the list only, never the page)
  const follow = useCallback((smooth: boolean) => {
    const list = listRef.current;
    const el = list?.querySelector<HTMLElement>(`[data-i="${lineOn.current}"]`);
    if (!list || !el) return;
    list.scrollTo({ top: el.offsetTop - list.clientHeight / 3, behavior: smooth ? "smooth" : "auto" });
  }, []);

  // the bar, clock, chapter, caption and transcript highlight are painted straight into the DOM
  const paint = useCallback(() => {
    const v = filmRef.current;
    if (!v) return;
    const d = Number.isFinite(v.duration) ? v.duration : 0;
    const t = v.currentTime;
    const p = d ? (t / d) * 100 : 0;
    if (playedRef.current) playedRef.current.style.width = `${p}%`;
    if (thumbRef.current) thumbRef.current.style.left = `${p}%`;
    if (bufRef.current && d && v.buffered.length) bufRef.current.style.width = `${(v.buffered.end(v.buffered.length - 1) / d) * 100}%`;
    if (timeRef.current) timeRef.current.textContent = `${fmt(t)} / ${fmt(d)}`;
    if (chapRef.current) chapRef.current.textContent = FILM_CHAPTERS[chapterAt(t)].title;
    const li = lineAt(t);
    if (li !== lineOn.current) {
      const list = listRef.current;
      list?.querySelector(`[data-i="${lineOn.current}"]`)?.classList.remove("is-on");
      list?.querySelector(`[data-i="${li}"]`)?.classList.add("is-on");
      lineOn.current = li;
      if (panelOn.current) follow(true);
    }
    const ci = captionAt(t);
    if (ci !== capOn.current && capRef.current) {
      capRef.current.textContent = ci >= 0 ? FILM_LINES[ci].text : "";
      capOn.current = ci;
    }
  }, [filmRef, follow]);

  const poke = useCallback(() => {
    setUi(true);
    window.clearTimeout(hideT.current);
    hideT.current = window.setTimeout(() => {
      const v = filmRef.current;
      if (v && !v.paused && !dragging.current) setUi(false);
    }, 2400);
  }, [filmRef]);

  const toggle = useCallback(() => {
    const v = filmRef.current;
    if (!v) return;
    if (v.paused || v.ended) {
      if (v.ended) v.currentTime = 0;
      void v.play().catch(() => {});
    } else v.pause();
    poke();
  }, [filmRef, poke]);

  const seekTo = useCallback(
    (s: number, play?: boolean) => {
      const v = filmRef.current;
      if (!v) return;
      v.currentTime = Math.max(0, Number.isFinite(v.duration) ? Math.min(s, v.duration) : s);
      if (play && v.paused) void v.play().catch(() => {});
      paint();
      poke();
    },
    [filmRef, paint, poke],
  );

  const toggleMute = useCallback(() => {
    const v = filmRef.current;
    if (!v) return;
    v.muted = !v.muted;
    poke();
  }, [filmRef, poke]);

  const fullscreen = useCallback(() => {
    const v = filmRef.current as (HTMLVideoElement & { webkitEnterFullscreen?: () => void }) | null;
    if (document.fullscreenElement) {
      void document.exitFullscreen().catch(() => {});
      return;
    }
    const box = boxRef.current;
    if (box?.requestFullscreen) void box.requestFullscreen().catch(() => v?.webkitEnterFullscreen?.());
    else v?.webkitEnterFullscreen?.(); // iPhone: the native player
  }, [filmRef]);

  const atBar = (e: PointerEvent<HTMLDivElement>) => {
    const r = barRef.current?.getBoundingClientRect();
    return r ? { f: Math.min(Math.max((e.clientX - r.left) / r.width, 0), 1), w: r.width } : null;
  };
  const scrub = (e: PointerEvent<HTMLDivElement>) => {
    const v = filmRef.current;
    const a = atBar(e);
    if (!v || !a || !Number.isFinite(v.duration)) return;
    v.currentTime = a.f * v.duration;
    paint();
  };
  // hover tooltip on the bar: time · chapter
  const tip = (e: PointerEvent<HTMLDivElement>) => {
    const a = atBar(e);
    const el = tipRef.current;
    if (!a || !el || !dur || e.pointerType !== "mouse") return;
    const t = a.f * dur;
    el.textContent = `${fmt(t)} · ${FILM_CHAPTERS[chapterAt(t)].title}`;
    el.style.left = `${Math.min(Math.max(a.f * a.w, 80), a.w - 80)}px`;
    el.style.opacity = "1";
  };

  // video events → state
  useEffect(() => {
    const v = filmRef.current;
    if (!v) return;
    const sync = () => {
      setPlaying(!v.paused);
      setEnded(v.ended);
      setMuted(v.muted);
      if (Number.isFinite(v.duration)) setDur(v.duration);
      paint();
      if (v.paused) setUi(true);
    };
    const evs = ["play", "pause", "ended", "volumechange", "loadedmetadata", "durationchange", "progress", "seeked", "timeupdate"];
    evs.forEach((ev) => v.addEventListener(ev, sync));
    return () => evs.forEach((ev) => v.removeEventListener(ev, sync));
  }, [filmRef, paint]);

  // smooth progress bar while playing
  useEffect(() => {
    if (!open || !playing) return;
    let id = 0;
    const tick = () => {
      paint();
      id = requestAnimationFrame(tick);
    };
    id = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(id);
  }, [open, playing, paint]);

  // on open: focus, show the controls (they hide again after a moment)
  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus({ preventScroll: true });
    poke();
  }, [open, poke]);

  // opening the transcript jumps the list to the current line
  useEffect(() => {
    if (panel) requestAnimationFrame(() => follow(false));
  }, [panel, follow]);

  // keyboard: esc · space/k · ← → · m · f · c · t
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      const k = e.key.toLowerCase();
      if (k === "escape") onClose();
      else if (k === " " || k === "k") {
        e.preventDefault();
        toggle();
      } else if (k === "arrowright") seekTo((filmRef.current?.currentTime ?? 0) + 5);
      else if (k === "arrowleft") seekTo((filmRef.current?.currentTime ?? 0) - 5);
      else if (k === "m") toggleMute();
      else if (k === "f") fullscreen();
      else if (k === "c") setCc((c) => !c);
      else if (k === "t") setPanel((p) => !p);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose, toggle, seekTo, toggleMute, fullscreen, filmRef]);

  const showUi = ui || !playing;
  const btn = "grid size-9 place-items-center rounded-full text-white/90 transition-colors hover:bg-white/15 hover:text-white sm:size-10";
  const on = "bg-white/15 text-white";

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="poneglyph, the video"
      aria-hidden={!open}
      className={`fixed inset-0 z-[200] flex items-center justify-center p-3 transition-opacity duration-300 sm:p-6 ${open ? "opacity-100" : "pointer-events-none invisible opacity-0"}`}
    >
      {/* the page behind: dimmed and blurred. click it to close */}
      <div onClick={onClose} className="absolute inset-0 bg-[#04110c]/75 backdrop-blur-lg" />

      <button
        ref={closeRef}
        type="button"
        onClick={onClose}
        aria-label="close video"
        className="absolute right-3 top-3 z-10 flex items-center gap-2 rounded-full bg-white/10 py-2 pl-2.5 pr-3 text-[14px] text-white ring-1 ring-white/25 transition-colors hover:bg-white/20 sm:right-6 sm:top-6"
      >
        <CloseIcon />
        close
        <kbd className="hidden rounded bg-white/10 px-1.5 py-0.5 font-mono text-[11px] text-white/60 sm:inline">esc</kbd>
      </button>

      <div className={`relative flex w-full flex-col items-center gap-3 lg:flex-row lg:items-stretch lg:justify-center ${open ? "scale-100" : "scale-95"} transition-transform duration-300`}>
        <div
          ref={boxRef}
          onPointerMove={poke}
          onPointerDown={poke}
          className={`relative aspect-video w-[min(100%,calc((100dvh-120px)*16/9),1280px)] shrink-0 overflow-hidden rounded-[14px] bg-black shadow-[0_40px_120px_-20px_rgba(0,0,0,0.85)] ring-1 ring-white/10 sm:rounded-[18px] ${panel ? "max-lg:w-full lg:w-[min(calc(100vw-440px),calc((100dvh-120px)*16/9),1120px)]" : ""} ${showUi ? "" : "cursor-none"}`}
        >
          <video ref={filmRef} className="absolute inset-0 h-full w-full bg-black" poster={poster} playsInline preload="none" onClick={() => (ui ? toggle() : poke())} />

          {/* captions */}
          {cc && (
            <div className={`pointer-events-none absolute inset-x-0 flex justify-center px-4 transition-[bottom] duration-300 ${showUi ? "bottom-[68px] sm:bottom-24" : "bottom-3 sm:bottom-6"}`}>
              <span ref={capRef} className="max-w-[86%] rounded-md bg-black/75 px-2.5 py-1 text-center text-[12.5px] leading-snug text-white empty:hidden sm:px-3.5 sm:py-1.5 sm:text-[19px]" />
            </div>
          )}

          {/* big centre button while paused or finished */}
          {!playing && (
            <button
              type="button"
              onClick={toggle}
              aria-label={ended ? "replay" : "play"}
              className="gloss gloss-green absolute left-1/2 top-1/2 !h-16 !w-16 -translate-x-1/2 -translate-y-1/2 justify-center !p-0 sm:!h-20 sm:!w-20"
            >
              {ended ? <ReplayIcon /> : <PlayIcon big />}
            </button>
          )}

          {/* controls */}
          <div
            className={`absolute inset-x-0 bottom-0 bg-[linear-gradient(0deg,rgba(0,0,0,0.72),rgba(0,0,0,0.3)_55%,transparent)] px-2 pb-1 pt-6 transition-opacity duration-300 sm:px-5 sm:pb-3 sm:pt-12 ${showUi ? "opacity-100" : "pointer-events-none opacity-0"}`}
          >
            <div
              ref={barRef}
              role="slider"
              aria-label="seek"
              aria-valuemin={0}
              aria-valuemax={100}
              tabIndex={-1}
              onPointerDown={(e) => {
                dragging.current = true;
                e.currentTarget.setPointerCapture(e.pointerId);
                scrub(e);
              }}
              onPointerMove={(e) => {
                tip(e);
                if (dragging.current) scrub(e);
              }}
              onPointerUp={() => {
                dragging.current = false;
                poke();
              }}
              onPointerLeave={() => {
                if (tipRef.current) tipRef.current.style.opacity = "0";
              }}
              className="group/bar relative flex h-6 cursor-pointer touch-none items-center"
            >
              <div className="relative h-1.5 w-full overflow-hidden rounded-full bg-white/20 transition-[height] duration-150 group-hover/bar:h-2">
                <div ref={bufRef} className="absolute inset-y-0 left-0 w-0 bg-white/30" />
                <div ref={playedRef} className="absolute inset-y-0 left-0 w-0 bg-[#19c37d]" />
                {/* chapter breaks */}
                {dur > 0 &&
                  FILM_CHAPTERS.slice(1).map((c) => (
                    <i key={c.t} className="absolute inset-y-0 w-[3px] -translate-x-1/2 bg-black/70" style={{ left: `${(c.t / dur) * 100}%` }} />
                  ))}
              </div>
              <div ref={thumbRef} className="pointer-events-none absolute left-0 top-1/2 size-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white shadow ring-2 ring-[#19c37d] transition-opacity sm:opacity-0 sm:group-hover/bar:opacity-100" />
              <div ref={tipRef} className="pointer-events-none absolute bottom-7 -translate-x-1/2 whitespace-nowrap rounded-md bg-black/85 px-2 py-1 font-mono text-[11.5px] text-white opacity-0 transition-opacity" />
            </div>
            <div className="-mt-1 flex items-center gap-0.5 text-white sm:mt-0 sm:gap-2">
              <button type="button" onClick={toggle} aria-label={playing ? "pause" : "play"} className={btn}>
                {playing ? <PauseIcon /> : <PlayIcon />}
              </button>
              <span ref={timeRef} className="pl-1 font-mono text-[12px] tabular-nums text-white/85 sm:text-[12.5px]">
                0:00 / 0:00
              </span>
              <span ref={chapRef} className="hidden truncate pl-2 font-hand text-[19px] leading-none text-[#7ef0bb] md:inline" />
              <span className="ml-auto" />
              <button type="button" onClick={() => setCc((c) => !c)} aria-label="captions" aria-pressed={cc} className={`${btn} ${cc ? on : ""}`}>
                <CcIcon />
              </button>
              <button type="button" onClick={() => setPanel((p) => !p)} aria-label="transcript" aria-pressed={panel} className={`${btn} ${panel ? on : ""}`}>
                <ListIcon />
              </button>
              <button type="button" onClick={toggleMute} aria-label={muted ? "unmute" : "mute"} className={btn}>
                <SoundIcon muted={muted} />
              </button>
              <button type="button" onClick={fullscreen} aria-label="fullscreen" className={btn}>
                <FullIcon />
              </button>
            </div>
          </div>
        </div>

        {/* transcript: beside the video on wide screens, below it on phones */}
        <aside className={`${panel ? "flex" : "hidden"} relative h-[38dvh] w-full max-w-[640px] flex-col overflow-hidden rounded-[14px] bg-[#0b1a14]/90 ring-1 ring-white/10 lg:h-auto lg:w-[340px] lg:max-w-none`}>
          <div className="flex items-center justify-between px-4 pb-2 pt-3">
            <b className="text-[14px] font-medium text-white">transcript</b>
            <span className="font-mono text-[11px] text-white/45">tap a line to jump</span>
          </div>
          <div ref={listRef} className="absolute inset-x-0 bottom-0 top-11 overflow-y-auto overscroll-contain px-2 pb-4">
            {FILM_LINES.map((l, i) => {
              const ch = chapterAt(l.t);
              const head = i === 0 || chapterAt(FILM_LINES[i - 1].t) !== ch;
              return (
                <Fragment key={l.t}>
                  {head && (
                    <button type="button" onClick={() => seekTo(FILM_CHAPTERS[ch].t, true)} className="block px-2 pb-0.5 pt-3 text-left font-hand text-[20px] leading-none text-[#7ef0bb] hover:underline">
                      {FILM_CHAPTERS[ch].title}
                    </button>
                  )}
                  <button
                    type="button"
                    data-i={i}
                    onClick={() => seekTo(l.t, true)}
                    className="tl flex w-full gap-3 rounded-lg px-2 py-1.5 text-left text-[14px] leading-snug text-white/65 transition-colors hover:bg-white/5 hover:text-white"
                  >
                    <span className="w-9 shrink-0 pt-px font-mono text-[11.5px] text-white/40">{fmt(l.t)}</span>
                    <span>{l.text}</span>
                  </button>
                </Fragment>
              );
            })}
          </div>
        </aside>
      </div>
    </div>
  );
}

/** until the real video lands: a clean dark-green frame with a small watermark */
function Poster() {
  return (
    <div className="absolute inset-0">
      {/* ink, one soft warm light, a faint grid — calm, so the play pill does the talking */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_42%,#3a3a36_0%,#1d1d1b_50%,#0c0c0b_100%)]" />
      <div aria-hidden className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.07)_1px,transparent_1.4px)] bg-[size:26px_26px] [mask-image:radial-gradient(ellipse_at_50%_45%,#000_30%,transparent_75%)]" />
      <div aria-hidden className="absolute inset-0 shadow-[inset_0_0_120px_rgba(0,0,0,0.45)]" />
      {/* watermark */}
      <div className="absolute bottom-5 left-5 flex items-center gap-2 opacity-80 sm:bottom-6 sm:left-6">
        <span className="font-sans text-[15px] font-semibold tracking-[-0.035em] text-white/85 sm:text-[17px]">poneglyph</span>
      </div>
    </div>
  );
}

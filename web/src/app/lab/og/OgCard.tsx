/* eslint-disable @next/next/no-img-element */

// The link-preview card (1200×630): our factory as a halftone print, and the line. Three looks:
//   night  white dots on black, the factory on the right
//   paper  black dots on the site's paper, the factory on the right
//   full   the factory fills the card, the line sits over it
// The prints come from our own Blender render (private/logo/story/fresh-low.png), dotted on a 45° grid.

export type OgLook = "night" | "paper" | "full";

function Words({ dark, big = false }: { dark: boolean; big?: boolean }) {
  const ink = dark ? "text-[#f6f4ee]" : "text-ink";
  const soft = dark ? "text-[#f6f4ee]/60" : "text-ink-2";
  return (
    <>
      <div className="flex items-center gap-3">
        <img src="/logo-mark.png" alt="" width={80} height={48} className="h-[44px] w-auto" style={dark ? { filter: "invert(1)" } : undefined} />
        <span className={`text-[34px] font-semibold tracking-[-0.04em] ${ink}`}>poneglyph</span>
      </div>
      <h1 className={`${big ? "mt-10 text-[76px]" : "mt-12 text-[64px]"} font-display leading-[1.02] tracking-[-0.03em] ${ink}`}>
        <span className="block whitespace-nowrap">every factory in bangladesh,</span>
        <span className={`mt-2 block font-dot font-black tracking-[-0.04em] text-accent ${big ? "text-[66px]" : "text-[56px]"}`}>in plain sight.</span>
      </h1>
      <p className={`mt-6 text-[24px] ${soft}`}>so you always know what ships, and when.</p>
    </>
  );
}

function Foot({ dark }: { dark: boolean }) {
  return (
    <div className={`flex items-center gap-3.5 text-[19px] font-medium tracking-[-0.01em] ${dark ? "text-[#f6f4ee]/75" : "text-ink-2"}`}>
      <img src="/crest.png" alt="" width={92} height={104} className="h-[52px] w-auto" />
      speedwagon foundation
    </div>
  );
}

export function OgCard({ look = "night" }: { look?: OgLook }) {
  const frame = { width: 1200, height: 630, position: "fixed" as const, left: 0, top: 0, zIndex: 100 };

  if (look === "full") {
    return (
      <div id="og" className="relative overflow-hidden bg-[#0b0b0a]" style={frame}>
        <img src="/og/factory-full-dots.png" alt="" className="absolute inset-0 h-full w-full" />
        {/* darken the left so the words read */}
        <div className="absolute inset-0 bg-[linear-gradient(90deg,#0b0b0a_0%,rgba(11,11,10,0.92)_38%,rgba(11,11,10,0.35)_62%,transparent_80%)]" />
        <div className="absolute left-[64px] top-[56px] w-[760px]">
          <Words dark big />
        </div>
        <div className="absolute bottom-[44px] left-[64px]">
          <Foot dark />
        </div>
      </div>
    );
  }

  const dark = look === "night";
  return (
    <div id="og" className={`relative overflow-hidden ${dark ? "bg-[#0b0b0a]" : "dot-grid bg-paper"}`} style={frame}>
      <img
        src={dark ? "/og/factory-light-dots.png" : "/og/factory-dark-dots.png"}
        alt=""
        className="absolute inset-0 h-full w-full"
        style={{ WebkitMaskImage: "linear-gradient(90deg, transparent 38%, #000 56%)", maskImage: "linear-gradient(90deg, transparent 38%, #000 56%)" }}
      />
      <div className="absolute left-[64px] top-[60px] w-[760px]">
        <Words dark={dark} />
      </div>
      <div className="absolute bottom-[48px] left-[64px]">
        <Foot dark={dark} />
      </div>
    </div>
  );
}

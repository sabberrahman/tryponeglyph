import { forwardRef } from "react";

// Moody, the mascot and the logo: the head and hood, drawn once as a static file so every small
// mark on the page shares one cached image. The live one, with eyes that follow you, is in the nav.
type Props = {
  className?: string;
  /** kept so every caller works unchanged */
  detail?: "lite" | "full";
  live?: boolean;
};

export const LogoMark = forwardRef<SVGSVGElement, Props>(function LogoMark({ className = "size-7" }, ref) {
  return (
    <svg ref={ref} viewBox="0 0 297 350" className={className} aria-hidden="true">
      <image href="/moody-head.svg" width="297" height="350" />
    </svg>
  );
});

export function Logo() {
  return (
    <span className="flex items-center gap-2.5">
      <LogoMark />
      <span className="font-display text-[22px] font-semibold tracking-[-0.045em] text-ink">poneglyph</span>
    </span>
  );
}

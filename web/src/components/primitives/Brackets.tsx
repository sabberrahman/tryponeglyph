import type { CSSProperties } from "react";

/** focus frame: two rounded, softly glowing corner arcs (top right, bottom left) over a faint rounded
 *  outline. Takes the parent's text colour. Parent needs `relative group` to get the hover spread. */
export function Brackets({ size = 10, className = "" }: { size?: number; className?: string }) {
  const arm = Math.round(size * 3.4);
  const style = { width: arm, height: arm, "--r": `${Math.round(size * 1.6)}px` } as CSSProperties;
  return (
    <>
      <span aria-hidden className={`bracket frame ${className}`} style={{ "--r": `${Math.round(size * 1.6)}px` } as CSSProperties} />
      <span aria-hidden className={`bracket tr ${className}`} style={style} />
      <span aria-hidden className={`bracket bl ${className}`} style={style} />
    </>
  );
}

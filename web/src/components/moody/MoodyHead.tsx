import { MOODY_SVG } from "./moody-svg";
import MoodyEngine from "./MoodyEngine";

// The real Moody, cropped to its head, for the header. It is a second copy of the drawing on the
// page, so every id inside it gets a suffix; otherwise its gradients and filters would point at
// the hero's. Its eyes follow the pointer and its timer keeps the time; it is the one who talks.
// the whole head and hood (x 118 to 395, y 42 to 365 in the drawing), with room on every side,
// so nothing touches the frame; only the stone below the chin fades away
const CROP = { x: 108, y: 30, w: 297, h: 350 };
const HEAD_SVG = MOODY_SVG.replace(/viewBox="0 0 512 512"/, `viewBox="${CROP.x} ${CROP.y} ${CROP.w} ${CROP.h}"`)
  .replace(/id="([^"]+)"/g, 'id="$1-hd"')
  .replace(/url\(#([^)]+)\)/g, "url(#$1-hd)")
  .replace(/href="#([^"]+)"/g, 'href="#$1-hd"');

export default function MoodyHead({ height = 58 }: { height?: number }) {
  return (
    <>
      <button
        type="button"
        id="moody-head"
        className="moody-head"
        style={{ width: Math.round((height * CROP.w) / CROP.h), height }}
        aria-label="Moody: replay a moment"
        dangerouslySetInnerHTML={{ __html: HEAD_SVG }}
      />
      <MoodyEngine targetId="moody-head" replay={false} reach={1.6} listen />
    </>
  );
}

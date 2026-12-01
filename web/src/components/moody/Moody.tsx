import { MOODY_SVG } from "./moody-svg";
import MoodyEngine from "./MoodyEngine";

// The drawing goes into the page as plain SVG; the engine only adds the motion.
export default function Moody() {
  return (
    <>
      <button
        type="button"
        id="moody"
        className="moody"
        aria-label="Replay"
        dangerouslySetInnerHTML={{ __html: MOODY_SVG }}
      />
      <MoodyEngine targetId="moody" />
    </>
  );
}

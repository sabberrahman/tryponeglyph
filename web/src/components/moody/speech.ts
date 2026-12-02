import type { MoodyLine } from "@/content/moody-lines";

// One channel for Moody's voice: anything on the page can make it say a line, and the timer
// on the header Moody listens for the date to rewind to.
export const SAY = "moody:say";
export const STAMP = "moody:stamp";

export function say(line: MoodyLine) {
  window.dispatchEvent(new CustomEvent(SAY, { detail: line }));
}

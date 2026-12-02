// The final film (video/final-video, 2:01): chapters + transcript for the theater player.
// Times come from transcribing the final cut locally (faster-whisper), cleaned against the script.
export type FilmLine = { t: number; e: number; text: string };

export const FILM_CHAPTERS: { t: number; title: string }[] = [
  { t: 0, title: "the problem" },
  { t: 31.9, title: "the missed warning" },
  { t: 41.7, title: "meet poneglyph" },
  { t: 56.8, title: "the factory hears first" },
  { t: 74.2, title: "proof on record" },
  { t: 91.6, title: "business model" },
  { t: 109.6, title: "the big picture" },
];

export const FILM_LINES: FilmLine[] = [
  { t: 0.0, e: 5.4, text: "november 1. protests shut 529 garment factories in one day." },
  { t: 5.4, e: 8.7, text: "her order isn't on the boat." },
  { t: 8.7, e: 14.4, text: "she buys from 40 factories in bangladesh. which one is late next? she can't tell." },
  { t: 14.4, e: 17.4, text: "so she drops them all." },
  { t: 17.4, e: 22.0, text: "she does what buyers are doing right now: she moves her orders to vietnam." },
  { t: 25.7, e: 28.4, text: "not over price. over trust." },
  { t: 31.9, e: 37.0, text: "the warning came weeks early: a gas cut that would stop the dyeing machines." },
  { t: 37.0, e: 40.5, text: "it just never reached her." },
  { t: 41.7, e: 44.9, text: "this is poneglyph." },
  { t: 44.9, e: 53.3, text: "behind it: four engines and a team of ai agents, tracing every signal in bangladesh to every order it will hit." },
  { t: 53.3, e: 56.8, text: "and a human approves every action." },
  { t: 56.8, e: 58.9, text: "this time, the factory hears first." },
  { t: 58.9, e: 61.4, text: "poneglyph, in bangla: “a gas cut is coming. dye it in savar.”" },
  { t: 61.4, e: 66.1, text: "$3,100 to fix it. not $48,000." },
  { t: 66.1, e: 74.2, text: "and she gets a plan, not a surprise. weeks before ship day." },
  { t: 74.2, e: 79.1, text: "every promise gets stamped: by the factory, by customs, by her." },
  { t: 79.1, e: 83.2, text: "locked. the score counts the response, never the gas cut." },
  { t: 83.2, e: 89.1, text: "same gas cut. one factory goes silent. one has poneglyph." },
  { t: 89.1, e: 91.6, text: "guess who she keeps?" },
  { t: 91.6, e: 96.1, text: "she stops cutting a whole country blind." },
  { t: 96.1, e: 98.9, text: "good factories finally stand out." },
  { t: 98.9, e: 102.9, text: "buyers pay to watch their factories, and invite them in." },
  { t: 102.9, e: 106.0, text: "factories join free." },
  { t: 106.0, e: 109.6, text: "next, banks read the score before they lend." },
  { t: 109.6, e: 113.5, text: "know what's happening around every factory." },
  { t: 116.9, e: 121.6, text: "poneglyph. every factory in bangladesh, in plain sight." },
];

/** index of the chapter playing at time t */
export const chapterAt = (t: number) => {
  let i = 0;
  FILM_CHAPTERS.forEach((c, k) => {
    if (c.t <= t + 0.05) i = k;
  });
  return i;
};
/** index of the last line that has started (for the transcript highlight) */
export const lineAt = (t: number) => {
  let i = -1;
  FILM_LINES.forEach((l, k) => {
    if (l.t <= t + 0.05) i = k;
  });
  return i;
};
/** index of the line being spoken right now, or -1 in a pause (for captions) */
export const captionAt = (t: number) => FILM_LINES.findIndex((l) => t >= l.t && t < l.e + 0.3);

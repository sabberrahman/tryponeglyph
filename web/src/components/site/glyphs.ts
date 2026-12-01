// our own ten glyphs, the same set that is carved into Moody's stone (10 × 14 units, centred)
export const GLYPHS = [
  "M-3 -7V7M-3 -2H4M-3 3H1",
  "M-3.5 -3.5a3.5 3.5 0 1 0 7 0a3.5 3.5 0 1 0-7 0M0 0V7M-3 4H3",
  "M-5 7L0 -7L5 7M-2 2H2",
  "M-5 -7H5M0 -7V7M-3 7H3",
  "M-4 -7L4 0L-4 7M1 0H5",
  "M0 -7L5 0L0 7L-5 0ZM0 -3V3",
  "M-4 -7V7H4M0 -7V2",
  "M-5 -3H5M-2 -7V7M2 -3V7",
  "M-4 -7Q6 0 -4 7M1 -4V4",
  "M0 -7V-2M-5 -2H5L0 7Z",
];

// the whole scene is 1400 wide, from -100 to 1300; a replay's light runs across all of it
export const VIEW = "-100 -200 1400 650";
export const across = (x: number) => ((x + 100) / 1400).toFixed(3);

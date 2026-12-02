// The hero's words, and the sample data on the screen beside them. The factories are made up: codes,
// not names, so none of them can be mistaken for a real one. The screen says "sample data" on it.

export const HERO = {
  badge: { text: "Nov 2026: $254m of orders left in 18 days", href: "problem" },
  title: ["Bangladesh doesn't lose orders for lack of factories.", "It loses them for lack of proof."],
  lede: "When trouble hits, buyers can't see which garment factories are still running, so they pull out of the whole country. Poneglyph shows them, factory by factory.",
  primary: "Read the research",
  secondary: "GitHub",
  facts: [
    { big: "$254m", text: "of orders left in 18 days" },
    { big: "1,605 of 2,134", text: "factories not disrupted, 1 Nov" },
    { big: "60.1%", text: "of buyer deadlines met" },
    { big: "0 of 1,000", text: "suppliers ever pushed back" },
  ],
};

export type Status = "run" | "exp" | "none";

// Your 40 factories, by belt. Each belt is laid out as a sunflower around its centre, so the pins never
// overlap and the layout needs no random numbers.
export const BELT_PINS = [
  { key: "gazipur", label: "Gazipur", n: 14, r: 62 },
  { key: "savar", label: "Savar", n: 10, r: 34 },
  { key: "dhaka", label: "Dhaka", n: 5, r: 22 },
  { key: "narayanganj", label: "Narayanganj", n: 6, r: 30 },
  { key: "chattogram", label: "Chattogram", n: 5, r: 30 },
] as const;

// The Gazipur factories inside the shock, nearest first: five have a plan ready, three haven't
// answered. The first of those three checks in while you watch.
export const NEAR = [
  { code: "GZP-118", type: "Knit", status: "none" as Status, time: "—", flips: true },
  { code: "GZP-031", type: "Knit", status: "exp" as Status, time: "08:52" },
  { code: "GZP-062", type: "Sweater", status: "exp" as Status, time: "08:47" },
  { code: "GZP-145", type: "Knit", status: "exp" as Status, time: "08:31" },
  { code: "GZP-093", type: "Woven", status: "exp" as Status, time: "08:20" },
  { code: "GZP-188", type: "Denim", status: "exp" as Status, time: "08:14" },
  { code: "GZP-204", type: "Knit", status: "none" as Status, time: "—" },
  { code: "GZP-151", type: "Woven", status: "none" as Status, time: "—" },
];

export const SCREEN = {
  title: "Situation room",
  when: "Sun 1 Nov 2026 · 09:40",
  sample: "Sample data",
  replay: "Replay",
  alert: "Gas pressure low",
  where: "Gazipur",
  nearby: "8 of yours in the area",
  labels: { run: "Running", exp: "Exposed · plan ready", none: "No response" },
  rest: "32 more, all running",
  checkin: {
    code: "GZP-118",
    what: "Check-in",
    time: "09:40",
    bangla: "আজ আমরা চালু আছি",
    english: "We're running today.",
  },
};

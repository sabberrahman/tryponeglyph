// What Moody says. Moody doesn't chat: it replays moments that really happened. A line with a
// `date` makes the timer on its forehead rewind to that day (shown as DD.MM.YY) while it speaks.
// Only facts from our research, each one sourced in the research notes; nothing about how the
// product works. Short, lowercase, at most two lines. Fixed order, nothing random.

export type MoodyLine = { text: string; date?: string };

export const MOODY = {
  hello: { text: "hi, i'm moody. tap me for a replay." } as MoodyLine,

  // a tap on Moody plays the next one of these
  taps: [
    { date: "011126", text: "529 of 2,134 factories disrupted. narayanganj and chattogram had none." },
    { date: "181126", text: "about $254m of orders left in 18 days. most factories kept running." },
    { text: "buyers met their own deadlines in 60.1% of 1,598 supplier ratings." },
    { text: "lead time: 60 to 95 days from here, about 32 from china." },
    { date: "110626", text: "bangladesh bank lets exporters borrow against approved invoices." },
    { date: "240726", text: "a 10% us duty takes the all-in rate to about 25.6%." },
    { text: "eu imports from bangladesh: down 19.3% in jan to apr 2026. vietnam: 0.7%." },
    { text: "one buyer's late fees: 3% at 1 to 5 days late, up to 15% at 16 to 20." },
    { text: "of 1,000 suppliers asked, none had ever acted against a buyer." },
    { text: "garments are 80.62% of bangladesh's goods exports." },
  ] as MoodyLine[],

  // lines for each part of the page, by its data-moody-section name; a part without lines stays quiet
  sections: {
    top: [
      { text: "orders don't leave for lack of factories. they leave for lack of proof." },
      { date: "181126", text: "about $254m of orders gone in 18 days." },
    ],
    footer: [{ text: "tap the stone for a replay." }, { text: "the four of us made this." }],
  } as Record<string, MoodyLine[]>,
};

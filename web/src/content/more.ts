import type { Lang } from "./copy";

// gojiberry-style feature presentation copy (lowercase, short). `*word*` = accent.
export type More = {
  how: { kicker: string; title: string; steps: { nav: string; title: string; lines: [string, string] }[] };
  bento: { kicker: string; title: string; items: { tag: string; title: string; icon: IconKey; desc: string; pills: string[] }[] };
  venn: {
    kicker: string;
    title: string;
    sub: string;
    /** in chain order: graph → ripple → ledger → score */
    engines: { name: string; agent: string; does: string; reads: [string, string] }[];
    readsLabel: string;
    forLabel: string;
    agentWord: string;
    needs: string;
    record: { label: string; factory: string; score: string; ticks: string; checks: string[] };
  };
  stats: { big: string; value: number; label: string; chips?: string[] }[];
  pricing: { pill: string; best: string[]; includes: string; helmet: string; ship: string; foot: string };
};
export type IconKey = "sun" | "alert" | "bars" | "chat" | "shield" | "plane";

const en: More = {
  how: {
    kicker: "how it works",
    title: "your buyer *invites* you. no erp needed.",
    steps: [
      { nav: "invite", title: "your buyer invites you", lines: ["or join free on your own.", "add your excel order calendar. one day, no erp."] },
      { nav: "hear first", title: "every shock, mapped to your orders", lines: ["gas, power, floods and news, traced to each order.", "you hear first: the cheapest fix, and 24 hours to answer."] },
      { nav: "prove", title: "every promise kept builds your record", lines: ["the buyer confirms, customs records check it.", "the score counts how you respond, never the shock."] },
    ],
  },
  bento: {
    kicker: "built for the factory desk",
    title: "everything a buyer needs to *trust* you.",
    items: [
      { tag: "brief", title: "a bangla brief every morning at 8.", icon: "sun", desc: "2 minutes: which orders are safe, which are not.", pills: ["voice", "bangla"] },
      { tag: "risk", title: "late orders flagged weeks early.", icon: "alert", desc: "every order vs its promised date, with the reason.", pills: ["gas", "power", "suppliers"] },
      { tag: "record", title: "a record nobody can fake.", icon: "bars", desc: "every promise locked, every shipment checked.", pills: ["buyer ✓", "customs ✓"] },
      { tag: "buyers", title: "buyers watch, instead of visiting.", icon: "chat", desc: "a live link for each buyer. no surprises.", pills: ["watch list", "alerts"] },
      { tag: "control", title: "you hear first.", icon: "shield", desc: "24 hours to answer with a plan, before your buyer sees anything.", pills: ["24h to answer", "audit log"] },
      { tag: "fix", title: "skip the air freight.", icon: "plane", desc: "costed fixes while there is still time.", pills: ["$3k vs $48k", "one tap"] },
    ],
  },
  venn: {
    kicker: "the engines",
    title: "four engines. *one* record.",
    sub: "each one needs the one before it. that's the moat.",
    engines: [
      { name: "graph", agent: "reader", does: "who makes what, for whom", reads: ["bgmea", "us customs"] },
      { name: "ripple", agent: "forecaster", does: "which shock hits which order", reads: ["gas · power", "news · floods"] },
      { name: "ledger", agent: "matcher", does: "every promise vs every shipment", reads: ["buyer ✓", "customs ✓"] },
      { name: "score", agent: "verifier", does: "one number a buyer can trust", reads: ["buyers", "banks"] },
    ],
    readsLabel: "reads",
    forLabel: "for",
    agentWord: "agent",
    needs: "needs",
    record: { label: "one record", factory: "demo knit ltd · gazipur", score: "trust score", ticks: "last 12 shipments", checks: ["buyer ✓", "customs ✓", "warned early ✓"] },
  },
  stats: [
    { big: "1,800", value: 1800, label: "export factories in bangladesh" },
    { big: "2", value: 2, label: "outside checks on every shipment", chips: ["buyer", "customs"] },
    { big: "0", value: 0, label: "erp or new hardware needed", chips: ["erp"] },
  ],
  pricing: {
    pill: "pricing",
    best: ["best for every factory", "best for one order", "best for buyers & buying houses"],
    includes: "includes",
    helmet: "no hidden fee!",
    ship: "ship on time",
    foot: "* early pricing. banks & insurers: check a factory's record before you lend, talk to us.",
  },
};

const bn: More = {
  how: {
    kicker: "কিভাবে কাজ করে",
    title: "বায়ার আপনাকে *ইনভাইট* করে। ERP লাগবে না।",
    steps: [
      { nav: "ইনভাইট", title: "বায়ার আপনাকে ইনভাইট করে", lines: ["অথবা নিজেই ফ্রি যোগ দিন।", "excel অর্ডার ক্যালেন্ডার দিন। একদিন, ERP লাগবে না।"] },
      { nav: "আগে জানুন", title: "প্রতিটি ধাক্কা, আপনার অর্ডারের সাথে মেলানো", lines: ["গ্যাস, বিদ্যুৎ, বন্যা আর খবর, প্রতিটি অর্ডারের সাথে।", "আপনি আগে জানেন: সবচেয়ে সস্তা সমাধান, আর উত্তর দিতে ২৪ ঘণ্টা।"] },
      { nav: "প্রমাণ", title: "প্রতিটি রাখা প্রতিশ্রুতি রেকর্ড গড়ে", lines: ["বায়ার কনফার্ম করে, কাস্টমস রেকর্ডে যাচাই হয়।", "স্কোর গোনে আপনি কীভাবে সাড়া দেন, ধাক্কা নয়।"] },
    ],
  },
  bento: {
    kicker: "ফ্যাক্টরি ডেস্কের জন্য তৈরি",
    title: "বায়ারের *বিশ্বাস* পেতে যা যা লাগে।",
    items: [
      { tag: "ব্রিফ", title: "প্রতিদিন সকাল ৮টায় বাংলা ব্রিফ।", icon: "sun", desc: "২ মিনিট: কোন অর্ডার ঠিক আছে, কোনটা নেই।", pills: ["ভয়েস", "বাংলা"] },
      { tag: "ঝুঁকি", title: "দেরির অর্ডার সপ্তাহ আগেই ধরা।", icon: "alert", desc: "প্রতিটি অর্ডার বনাম প্রতিশ্রুত তারিখ, কারণসহ।", pills: ["গ্যাস", "বিদ্যুৎ", "সাপ্লায়ার"] },
      { tag: "রেকর্ড", title: "এমন রেকর্ড যা কেউ বানাতে পারে না।", icon: "bars", desc: "প্রতিটি প্রতিশ্রুতি লক, প্রতিটি শিপমেন্ট যাচাই।", pills: ["বায়ার ✓", "কাস্টমস ✓"] },
      { tag: "বায়ার", title: "ভিজিট নয়, বায়ার দেখে লাইভ।", icon: "chat", desc: "প্রতিটি বায়ারের জন্য লাইভ লিংক। হঠাৎ চমক নেই।", pills: ["ওয়াচ লিস্ট", "অ্যালার্ট"] },
      { tag: "নিয়ন্ত্রণ", title: "আপনি আগে জানেন।", icon: "shield", desc: "বায়ার কিছু দেখার আগে, প্ল্যান দিতে ২৪ ঘণ্টা।", pills: ["২৪ ঘণ্টা", "অডিট লগ"] },
      { tag: "সমাধান", title: "এয়ার ফ্রেইট এড়ান।", icon: "plane", desc: "সময় থাকতেই খরচসহ সমাধান।", pills: ["$৩k বনাম $৪৮k", "এক ট্যাপ"] },
    ],
  },
  venn: {
    kicker: "ইঞ্জিনগুলো",
    title: "চারটি ইঞ্জিন। *একটি* রেকর্ড।",
    sub: "প্রতিটি আগেরটার ওপর দাঁড়িয়ে। এটাই আমাদের পরিখা।",
    engines: [
      { name: "গ্রাফ", agent: "রিডার", does: "কে, কার জন্য, কী বানায়", reads: ["bgmea", "us কাস্টমস"] },
      { name: "রিপল", agent: "ফোরকাস্টার", does: "কোন ধাক্কা কোন অর্ডারে লাগে", reads: ["গ্যাস · বিদ্যুৎ", "খবর · বন্যা"] },
      { name: "লেজার", agent: "ম্যাচার", does: "প্রতিটি প্রতিশ্রুতি বনাম শিপমেন্ট", reads: ["বায়ার ✓", "কাস্টমস ✓"] },
      { name: "স্কোর", agent: "ভেরিফায়ার", does: "বায়ার বিশ্বাস করে এমন একটি সংখ্যা", reads: ["বায়ার", "ব্যাংক"] },
    ],
    readsLabel: "পড়ে",
    forLabel: "যাদের জন্য",
    agentWord: "এজেন্ট",
    needs: "আগে লাগে",
    record: { label: "একটি রেকর্ড", factory: "ডেমো নিট লিমিটেড · গাজীপুর", score: "ট্রাস্ট স্কোর", ticks: "শেষ ১২টি শিপমেন্ট", checks: ["বায়ার ✓", "কাস্টমস ✓", "আগে জানানো ✓"] },
  },
  stats: [
    { big: "১,৮০০", value: 1800, label: "বাংলাদেশের রপ্তানি ফ্যাক্টরি" },
    { big: "২", value: 2, label: "প্রতিটি শিপমেন্টে বাইরের যাচাই", chips: ["বায়ার", "কাস্টমস"] },
    { big: "০", value: 0, label: "erp বা নতুন হার্ডওয়্যার লাগে না", chips: ["erp"] },
  ],
  pricing: {
    pill: "মূল্য",
    best: ["সব ফ্যাক্টরির জন্য", "একটি অর্ডারের জন্য", "বায়ার ও বায়িং হাউসের জন্য"],
    includes: "যা থাকছে",
    helmet: "লুকানো চার্জ নাই!",
    ship: "ship on time",
    foot: "* প্রাথমিক মূল্য। ব্যাংক ও বীমা: লোনের আগে ফ্যাক্টরির রেকর্ড দেখতে যোগাযোগ করুন।",
  },
};

export const more: Record<Lang, More> = { en, bn };

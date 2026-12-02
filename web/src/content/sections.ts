import type { Lang } from "./copy";

// Copy for the sections below the map. Short on purpose: one line per idea, lowercase, no all-caps.
// `*word*` marks the accent word in headings.

export type PlanIcon = "chat" | "sheet" | "factory" | "sun" | "bell" | "phone" | "plus" | "board" | "gauge" | "wrench" | "send" | "shield" | "doc" | "mic" | "group" | "swap" | "key" | "lock" | "log" | "api" | "replay" | "invite" | "credit";
export type DataIcon = "badge" | "anchor" | "shield" | "id" | "flame" | "bolt" | "sheet" | "bag";
export type PlanItem = { g: string; t: string; i: PlanIcon; tag?: string };

export type Sections = {
  problem: {
    kicker: string;
    title: string;
    raceLabel: string;
    days: string;
    countries: { name: string; min: number; max: number; us?: boolean }[];
    stats: { big: string; text: string; source: string; href: string }[];
  };
  features: {
    kicker: string;
    title: string;
    items: { title: string; body: string }[];
  };
  ask: {
    kicker: string;
    title: string;
    body: string;
    from: string; // header of the voice note
    bangla: string; // the alert, in bangla (same line as the film)
    answer: string;
    approve: string;
    done: string;
    voice: string;
    voiceNote: string;
  };
  how: {
    kicker: string;
    title: string;
    steps: { title: string; body: string }[];
    inputs: string[];
    agents: string[];
    outputs: string[];
  };
  data: {
    kicker: string;
    title: string;
    sub: string;
    families: { label: string; tiles: { name: string; note: string; icon: DataIcon; status: "check" | "live" | "sync" }[] }[];
    record: string;
  };
  pricing: {
    kicker: string;
    title: string;
    sub: string;
    popular: string;
    sticker: string;
    /** `unit` sits under the price; `{each}` in it becomes the per-report price in the chosen currency */
    plans: { name: string; tag: string; usd: number; bdt: number; each?: { usd: number; bdt: number }; unit: string; cta: string; roi: string; items: PlanItem[] }[];
    custom: string;
    terminalTitle: string;
    terminalBody: string;
    terminalCta: string;
    note: string;
  };
  faq: {
    kicker: string;
    title: string;
    says: string;
    more: string;
    prev: string;
    next: string;
    items: { q: string; a: string; viz: FaqViz }[];
    labels: FaqLabels;
  };
  final: { title: string; cta: string };
};

export type FaqViz = "deliver" | "pays" | "join" | "report" | "now" | "fake" | "moat";
export type FaqLabels = {
  sample: string;
  factory: string;
  canDeliver: string;
  yes: string;
  runningToday: string;
  onTime: string;
  keptRunning: string;
  buyers: string;
  perReport: string;
  factories: string;
  free: string;
  november: string;
  running: string;
  gasCut: string;
  proof: string;
  reportTitle: string;
  reportItems: string[];
  frozen: string;
  onDay: string;
  money: string;
  ordersLeft: string;
  disrupted: string;
  disruptedN: string;
  notDisrupted: string;
  notDisruptedN: string;
  sourceNote: string;
  factorySays: string;
  shipped: string;
  buyer: string;
  customs: string;
  locked: string;
  verified: string;
  sources: string[];
  agentsTitle: string;
  agents: { name: string; does: string }[];
  record: string;
  recordNote: string;
};

const en: Sections = {
  problem: {
    kicker: "the problem",
    title: "bangladesh doesn't lose orders on price. it loses them on *trust*.",
    raceLabel: "order → ship, typical lead time",
    days: "days",
    countries: [
      { name: "china", min: 32, max: 32 },
      { name: "india", min: 45, max: 60 },
      { name: "vietnam", min: 60, max: 60 },
      { name: "bangladesh", min: 60, max: 95, us: true },
    ],
    stats: [
      { big: "529", text: "factories disrupted on 1 nov", source: "maritime gateway", href: "https://www.maritimegateway.com/wage-protests-disrupt-529-bangladesh-garment-factories-as-government-forms-pay-board/" },
      { big: "30–40%", text: "output cut by the gas crisis", source: "dhaka tribune", href: "https://www.dhakatribune.com/business/417030/industrial-gas-deficit-cripples-apparel-supply" },
      { big: "400+", text: "garment factories shut in 3 years", source: "tbs", href: "https://www.tbsnews.net/node/1532431" },
    ],
  },
  features: {
    kicker: "what poneglyph does",
    title: "four engines. *one record* buyers trust.",
    items: [
      { title: "warns weeks early", body: "gas, power, floods and news, mapped to the orders they will hit." },
      { title: "fixes it, with a price tag", body: "costed options. you approve, the buyer gets an honest update." },
      { title: "keeps a record nobody can fake", body: "every promise and shipment, locked. checked against buyer receipts and customs records." },
      { title: "proves it with a score", body: "buyers check it before they order. banks check it before they lend." },
    ],
  },
  ask: {
    kicker: "the factory hears first",
    title: "a warning in bangla, weeks early.",
    body: "a voice note and the cheapest fix, before the buyer ever asks. one tap to approve.",
    from: "poneglyph · 8:00 am",
    bangla: "গ্যাস কাট আসছে, ডাইং থামবে। সাভারে ডাই করুন, খরচ $3,100।",
    answer: "gas cut coming in gazipur. dyeing stops, and po 4471 would ship ~8 days late. cheapest fix: second shift + dye in savar, $3,100. flying it costs $48,000.",
    approve: "approve $3,100 fix",
    done: "approved. your buyer gets the plan today, not a surprise on ship day.",
    voice: "the alert · bangla",
    voiceNote: "0:03",
  },
  how: {
    kicker: "how it works",
    title: "your buyer *invites* you. no erp needed.",
    steps: [
      { title: "invite", body: "your buyer invites you, or you join free." },
      { title: "hear first", body: "a warning in bangla and the cheapest fix, weeks early. 24 hours to answer." },
      { title: "prove", body: "the buyer confirms, customs checks it. every promise kept builds your record." },
    ],
    inputs: ["excel / tna", "email", "gas", "power", "news", "us customs"],
    agents: ["reader", "matcher", "forecaster", "verifier"],
    outputs: ["warning + fix", "buyer's plan", "trust score"],
  },
  data: {
    kicker: "the moat",
    title: "bangladesh's factory data, *verified*.",
    sub: "confirmed by the buyer, checked against customs. every shipment makes it truer.",
    families: [
      { label: "public records", tiles: [
        { name: "bgmea", note: "capacity, certifications", icon: "badge", status: "check" },
        { name: "us customs", note: "shipments, buyers", icon: "anchor", status: "check" },
        { name: "rsc", note: "safety status", icon: "shield", status: "check" },
        { name: "factory id", note: "open supply hub", icon: "id", status: "check" },
      ] },
      { label: "live feeds", tiles: [
        { name: "gas", note: "petrobangla daily", icon: "flame", status: "live" },
        { name: "power", note: "pgcb hourly", icon: "bolt", status: "live" },
      ] },
      { label: "yours", tiles: [
        { name: "your excel", note: "orders, promised dates", icon: "sheet", status: "sync" },
        { name: "buyers", note: "receipts, confirmations", icon: "bag", status: "check" },
      ] },
    ],
    record: "demo knit ltd",
  },
  pricing: {
    kicker: "pricing",
    title: "poneglyph, your way",
    sub: "free for factories. buyers and banks pay to read.",
    popular: "popular",
    sticker: "কোনো লুকানো চার্জ নাই",
    plans: [
      { name: "factory", tag: "join free, start your record", usd: 0, bdt: 0, unit: "free forever, no card needed", cta: "claim your factory", roi: "factories never pay.", items: [
        { g: "see", t: "your factory page, invited by your buyer", i: "factory" },
        { g: "see", t: "gas & power alerts, in bangla", i: "sun", tag: "bangla" },
        { g: "prove", t: "locked on-time record", i: "lock" },
        { g: "prove", t: "your trust score", i: "shield" },
        { g: "prove", t: "share link for any buyer", i: "send" },
      ] },
      { name: "factory report", tag: "can this factory deliver?", usd: 29, bdt: 3500, unit: "per report, pay once", cta: "get a report", roi: "know before you order.", items: [
        { g: "see", t: "capacity & safety record", i: "factory" },
        { g: "see", t: "growth over the years", i: "group" },
        { g: "see", t: "gas & grid exposure of its area", i: "gauge" },
        { g: "prove", t: "on-time record, buyer-confirmed", i: "lock", tag: "core" },
        { g: "prove", t: "how it responded to every shock", i: "shield" },
        { g: "prove", t: "replay any month, like last november", i: "replay" },
        { g: "run", t: "frozen, versioned, share as pdf", i: "doc" },
      ] },
      { name: "buyer plan", tag: "50 reports at the bulk price", usd: 750, bdt: 90000, each: { usd: 15, bdt: 1800 }, unit: "50 reports · {each} each", cta: "book a demo", roi: "invite your factories. they join free.", items: [
        { g: "see", t: "everything in factory report", i: "plus" },
        { g: "see", t: "50 report credits", i: "credit", tag: "−48%" },
        { g: "see", t: "invite up to 50 factories, free for them", i: "invite" },
        { g: "see", t: "one watch list for all of them", i: "board" },
        { g: "see", t: "alerts the moment one is exposed", i: "bell" },
        { g: "fix", t: "move work to a factory that's running", i: "swap" },
        { g: "run", t: "roles for merchandisers", i: "key" },
        { g: "run", t: "full audit log", i: "log" },
        { g: "run", t: "score api", i: "api", tag: "soon" },
      ] },
    ],
    custom: "custom",
    terminalTitle: "< brands · banks >",
    terminalBody: "check any factory's record before you order or lend.",
    terminalCta: "reach out",
    note: "early pricing — shaped with our pilot factories.",
  },
  faq: {
    kicker: "before you ask",
    title: "straight *answers*.",
    says: "poneglyph",
    more: "something else? ask us",
    prev: "previous question",
    next: "next question",
    items: [
      { q: "what question does poneglyph answer?", a: "one: can this factory deliver? before you order, and every day after.", viz: "deliver" },
      { q: "who pays?", a: "buyers and buying houses, per report. factories never pay.", viz: "pays" },
      { q: "why would a factory join?", a: "it's free, and its record wins orders back. \"we kept running\" stops being a promise and becomes proof.", viz: "join" },
      { q: "what's in a report?", a: "what a buyer asks before an order, on one page. frozen, so it can't change later.", viz: "report" },
      { q: "why now?", a: "in 18 days of november, about $254m of orders left bangladesh. most factories kept running. buyers couldn't tell which.", viz: "now" },
      { q: "can a factory fake it?", a: "no. a claim only counts once the buyer confirms the shipment and customs records match.", viz: "fake" },
      { q: "is this just a chatgpt wrapper?", a: "no. four agents and our own matching work on verified sources. the model can be swapped. the record can't, and that's the moat.", viz: "moat" },
    ],
    labels: {
      sample: "sample",
      factory: "demo knit ltd · gazipur",
      canDeliver: "can it deliver?",
      yes: "yes",
      runningToday: "running today",
      onTime: "46 of 48 on time",
      keptRunning: "kept running in november",
      buyers: "buyers & buying houses",
      perReport: "per report",
      factories: "factories",
      free: "free, forever",
      november: "1–18 nov",
      running: "running",
      gasCut: "gas cut",
      proof: "proof, not a promise",
      reportTitle: "factory report",
      reportItems: ["capacity & safety", "growth over the years", "gas & grid exposure", "on-time record", "every shock, and the response", "replay any month"],
      frozen: "frozen · pdf",
      onDay: "1 nov · 2,134 factories",
      money: "$254m",
      ordersLeft: "of orders left in 18 days",
      disrupted: "disrupted",
      disruptedN: "529",
      notDisrupted: "not disrupted",
      notDisruptedN: "1,605",
      sourceNote: "sources: maritime gateway · business recorder",
      factorySays: "factory says",
      shipped: "shipped 12 mar",
      buyer: "buyer confirms",
      customs: "us customs",
      locked: "set in stone",
      verified: "verified sources",
      sources: ["bgmea", "rsc", "open supply hub", "us customs", "gas · power"],
      agentsTitle: "our agents",
      agents: [
        { name: "reader", does: "bangla & english news, notices" },
        { name: "matcher", does: "event → factory, by place" },
        { name: "forecaster", does: "which orders slip" },
        { name: "verifier", does: "claims vs records" },
      ],
      record: "the record",
      recordNote: "append-only · can't be rewritten",
    },
  },
  final: { title: "orders go where the *proof* is.", cta: "claim your factory, free" },
};

const bn: Sections = {
  problem: {
    kicker: "সমস্যা",
    title: "বাংলাদেশ দামের জন্য অর্ডার হারায় না। হারায় *আস্থার* জন্য।",
    raceLabel: "অর্ডার → শিপ, সাধারণ লিড টাইম",
    days: "দিন",
    countries: [
      { name: "চীন", min: 32, max: 32 },
      { name: "ভারত", min: 45, max: 60 },
      { name: "ভিয়েতনাম", min: 60, max: 60 },
      { name: "বাংলাদেশ", min: 60, max: 95, us: true },
    ],
    stats: [
      { big: "৫২৯", text: "ফ্যাক্টরি বিঘ্নিত, ১ নভেম্বর", source: "maritime gateway", href: "https://www.maritimegateway.com/wage-protests-disrupt-529-bangladesh-garment-factories-as-government-forms-pay-board/" },
      { big: "৩০–৪০%", text: "গ্যাস সংকটে উৎপাদন কম", source: "dhaka tribune", href: "https://www.dhakatribune.com/business/417030/industrial-gas-deficit-cripples-apparel-supply" },
      { big: "৪০০+", text: "৩ বছরে পোশাক ফ্যাক্টরি বন্ধ", source: "tbs", href: "https://www.tbsnews.net/node/1532431" },
    ],
  },
  features: {
    kicker: "পোনেগ্লিফ কী করে",
    title: "চারটি ইঞ্জিন। বায়ারের বিশ্বাসের *একটি রেকর্ড*।",
    items: [
      { title: "সপ্তাহ আগেই সতর্ক করে", body: "গ্যাস, বিদ্যুৎ, বন্যা আর খবর — কোন অর্ডারে লাগবে, আগেই জানায়।" },
      { title: "দামসহ সমাধান দেয়", body: "খরচসহ অপশন। আপনি অনুমোদন দিন, বায়ার পায় সৎ আপডেট।" },
      { title: "এমন রেকর্ড যা কেউ বানাতে পারে না", body: "প্রতিটি প্রতিশ্রুতি আর শিপমেন্ট লক করা। বায়ারের রসিদ আর কাস্টমস রেকর্ডে যাচাই।" },
      { title: "স্কোর দিয়ে প্রমাণ করে", body: "অর্ডারের আগে বায়ার দেখে। লোনের আগে ব্যাংক দেখে।" },
    ],
  },
  ask: {
    kicker: "ফ্যাক্টরি আগে জানে",
    title: "বাংলায় সতর্কতা, সপ্তাহ আগে।",
    body: "ভয়েস নোট আর সবচেয়ে সস্তা সমাধান, বায়ার জিজ্ঞেস করার আগেই। এক ট্যাপে অনুমোদন।",
    from: "পোনেগ্লিফ · সকাল ৮:০০",
    bangla: "গ্যাস কাট আসছে, ডাইং থামবে। সাভারে ডাই করুন, খরচ $3,100।",
    answer: "গাজীপুরে গ্যাস কাট আসছে। ডাইং থামবে, po 4471 প্রায় ৮ দিন দেরি হবে। সবচেয়ে সস্তা সমাধান: দ্বিতীয় শিফট + সাভারে ডাই, $3,100। এয়ারে পাঠালে $48,000।",
    approve: "$3,100 সমাধান অনুমোদন",
    done: "অনুমোদিত। বায়ার আজই প্ল্যান পাবে, শিপ ডে-তে চমক নয়।",
    voice: "সতর্কতা · বাংলা",
    voiceNote: "০:০৩",
  },
  how: {
    kicker: "কিভাবে কাজ করে",
    title: "বায়ার আপনাকে *ইনভাইট* করে। ERP লাগবে না।",
    steps: [
      { title: "ইনভাইট", body: "বায়ার ইনভাইট করে, অথবা নিজেই ফ্রি যোগ দিন।" },
      { title: "আগে জানুন", body: "বাংলায় সতর্কতা আর সবচেয়ে সস্তা সমাধান, সপ্তাহ আগে। উত্তর দিতে ২৪ ঘণ্টা।" },
      { title: "প্রমাণ", body: "বায়ার কনফার্ম করে, কাস্টমস যাচাই করে। প্রতিটি রাখা প্রতিশ্রুতি রেকর্ড গড়ে।" },
    ],
    inputs: ["excel / tna", "ইমেইল", "গ্যাস", "বিদ্যুৎ", "খবর", "us কাস্টমস"],
    agents: ["রিডার", "ম্যাচার", "ফোরকাস্টার", "ভেরিফায়ার"],
    outputs: ["সতর্কতা + সমাধান", "বায়ারের প্ল্যান", "ট্রাস্ট স্কোর"],
  },
  data: {
    kicker: "আমাদের পরিখা",
    title: "বাংলাদেশের ফ্যাক্টরি ডেটা, *যাচাই করা*।",
    sub: "বায়ার কনফার্ম করে, কাস্টমস যাচাই করে। প্রতিটি শিপমেন্ট একে আরও সত্য করে।",
    families: [
      { label: "পাবলিক রেকর্ড", tiles: [
        { name: "bgmea", note: "ক্যাপাসিটি, সার্টিফিকেশন", icon: "badge", status: "check" },
        { name: "us কাস্টমস", note: "শিপমেন্ট, বায়ার", icon: "anchor", status: "check" },
        { name: "rsc", note: "নিরাপত্তা অবস্থা", icon: "shield", status: "check" },
        { name: "ফ্যাক্টরি আইডি", note: "open supply hub", icon: "id", status: "check" },
      ] },
      { label: "লাইভ ফিড", tiles: [
        { name: "গ্যাস", note: "পেট্রোবাংলা দৈনিক", icon: "flame", status: "live" },
        { name: "বিদ্যুৎ", note: "pgcb ঘণ্টায়", icon: "bolt", status: "live" },
      ] },
      { label: "আপনার", tiles: [
        { name: "আপনার excel", note: "অর্ডার, প্রতিশ্রুত তারিখ", icon: "sheet", status: "sync" },
        { name: "বায়ার", note: "রসিদ, কনফার্মেশন", icon: "bag", status: "check" },
      ] },
    ],
    record: "demo knit ltd",
  },
  pricing: {
    kicker: "মূল্য",
    title: "পোনেগ্লিফ, আপনার মতো করে",
    sub: "ফ্যাক্টরির জন্য ফ্রি। বায়ার আর ব্যাংক দেখতে টাকা দেয়।",
    popular: "জনপ্রিয়",
    sticker: "কোনো লুকানো চার্জ নাই",
    plans: [
      { name: "ফ্যাক্টরি", tag: "ফ্রি যোগ দিন, রেকর্ড শুরু করুন", usd: 0, bdt: 0, unit: "চিরকাল ফ্রি, কার্ড লাগবে না", cta: "ফ্যাক্টরি ক্লেইম করুন", roi: "ফ্যাক্টরি কখনো টাকা দেয় না।", items: [
        { g: "দেখা", t: "আপনার ফ্যাক্টরি পেজ, বায়ারের ইনভাইটে", i: "factory" },
        { g: "দেখা", t: "গ্যাস ও বিদ্যুৎ অ্যালার্ট, বাংলায়", i: "sun", tag: "বাংলা" },
        { g: "প্রমাণ", t: "লক করা অন-টাইম রেকর্ড", i: "lock" },
        { g: "প্রমাণ", t: "আপনার ট্রাস্ট স্কোর", i: "shield" },
        { g: "প্রমাণ", t: "যেকোনো বায়ারের জন্য শেয়ার লিংক", i: "send" },
      ] },
      { name: "ফ্যাক্টরি রিপোর্ট", tag: "এই ফ্যাক্টরি কি ডেলিভারি দিতে পারবে?", usd: 29, bdt: 3500, unit: "প্রতি রিপোর্ট, একবারই", cta: "রিপোর্ট নিন", roi: "অর্ডারের আগেই জানুন।", items: [
        { g: "দেখা", t: "ক্ষমতা ও সেফটি রেকর্ড", i: "factory" },
        { g: "দেখা", t: "বছরে বছরে বৃদ্ধি", i: "group" },
        { g: "দেখা", t: "এলাকার গ্যাস ও গ্রিড ঝুঁকি", i: "gauge" },
        { g: "প্রমাণ", t: "বায়ার-কনফার্মড অন-টাইম রেকর্ড", i: "lock", tag: "মূল" },
        { g: "প্রমাণ", t: "প্রতিটি ধাক্কায় কীভাবে সাড়া দিয়েছে", i: "shield" },
        { g: "প্রমাণ", t: "যেকোনো মাস রিপ্লে, যেমন গত নভেম্বর", i: "replay" },
        { g: "চালানো", t: "ফ্রিজ করা, ভার্সনসহ, pdf শেয়ার", i: "doc" },
      ] },
      { name: "বায়ার প্ল্যান", tag: "৫০টি রিপোর্ট, বাল্ক দামে", usd: 750, bdt: 90000, each: { usd: 15, bdt: 1800 }, unit: "৫০টি রিপোর্ট · প্রতিটি {each}", cta: "ডেমো বুক করুন", roi: "ফ্যাক্টরিদের ইনভাইট করুন। তাদের জন্য ফ্রি।", items: [
        { g: "দেখা", t: "ফ্যাক্টরি রিপোর্টের সবকিছু", i: "plus" },
        { g: "দেখা", t: "৫০টি রিপোর্ট ক্রেডিট", i: "credit", tag: "−৪৮%" },
        { g: "দেখা", t: "৫০টি পর্যন্ত ফ্যাক্টরি ইনভাইট, তাদের জন্য ফ্রি", i: "invite" },
        { g: "দেখা", t: "সবার জন্য এক ওয়াচ লিস্ট", i: "board" },
        { g: "দেখা", t: "কোনোটা ঝুঁকিতে পড়লেই অ্যালার্ট", i: "bell" },
        { g: "সমাধান", t: "চালু আছে এমন ফ্যাক্টরিতে কাজ সরান", i: "swap" },
        { g: "চালানো", t: "মার্চেন্ডাইজারদের রোল", i: "key" },
        { g: "চালানো", t: "পূর্ণ অডিট লগ", i: "log" },
        { g: "চালানো", t: "স্কোর api", i: "api", tag: "শীঘ্রই" },
      ] },
    ],
    custom: "কাস্টম",
    terminalTitle: "< ব্র্যান্ড · ব্যাংক >",
    terminalBody: "অর্ডার বা লোনের আগে যেকোনো ফ্যাক্টরির রেকর্ড দেখুন।",
    terminalCta: "যোগাযোগ",
    note: "প্রাথমিক মূল্য — পাইলট ফ্যাক্টরিদের সাথে ঠিক হবে।",
  },
  faq: {
    kicker: "জিজ্ঞেস করার আগেই",
    title: "সোজা *উত্তর*।",
    says: "পোনেগ্লিফ",
    more: "আর কিছু? আমাদের জিজ্ঞেস করুন",
    prev: "আগের প্রশ্ন",
    next: "পরের প্রশ্ন",
    items: [
      { q: "পোনেগ্লিফ কোন প্রশ্নের উত্তর দেয়?", a: "একটাই: এই ফ্যাক্টরি কি ডেলিভারি দিতে পারবে? অর্ডারের আগে, আর তারপর প্রতিদিন।", viz: "deliver" },
      { q: "টাকা কে দেয়?", a: "বায়ার আর বায়িং হাউস, প্রতি রিপোর্টে। ফ্যাক্টরি কখনো টাকা দেয় না।", viz: "pays" },
      { q: "ফ্যাক্টরি কেন যোগ দেবে?", a: "ফ্রি, আর এর রেকর্ড অর্ডার ফিরিয়ে আনে। \"আমরা চালু ছিলাম\" আর প্রতিশ্রুতি থাকে না, প্রমাণ হয়ে যায়।", viz: "join" },
      { q: "রিপোর্টে কী থাকে?", a: "অর্ডারের আগে বায়ার যা জানতে চায়, এক পাতায়। ফ্রোজেন, তাই পরে বদলায় না।", viz: "report" },
      { q: "এখনই কেন?", a: "নভেম্বরের ১৮ দিনে প্রায় $২৫৪ মিলিয়নের অর্ডার বাংলাদেশ ছেড়েছে। বেশিরভাগ ফ্যাক্টরি চালু ছিল। বায়াররা বুঝতে পারেনি কোনগুলো।", viz: "now" },
      { q: "ফ্যাক্টরি কি ভুয়া তথ্য দিতে পারে?", a: "না। দাবি গোনা হয় তখনই, যখন বায়ার শিপমেন্ট কনফার্ম করে আর কাস্টমস রেকর্ড মেলে।", viz: "fake" },
      { q: "এটা কি শুধু একটা chatgpt র‍্যাপার?", a: "না। চারটা এজেন্ট আর আমাদের নিজের ম্যাচিং কাজ করে যাচাই করা সোর্সের ওপর। মডেল বদলানো যায়, রেকর্ড যায় না। এটাই কেউ কপি করতে পারে না।", viz: "moat" },
    ],
    labels: {
      sample: "নমুনা",
      factory: "ডেমো নিট লিমিটেড · গাজীপুর",
      canDeliver: "ডেলিভারি দিতে পারবে?",
      yes: "হ্যাঁ",
      runningToday: "আজ চালু",
      onTime: "৪৮টার ৪৬টা সময়মতো",
      keptRunning: "নভেম্বরেও চালু ছিল",
      buyers: "বায়ার ও বায়িং হাউস",
      perReport: "প্রতি রিপোর্ট",
      factories: "ফ্যাক্টরি",
      free: "ফ্রি, সবসময়",
      november: "১–১৮ নভেম্বর",
      running: "চালু",
      gasCut: "গ্যাস কাট",
      proof: "প্রতিশ্রুতি না, প্রমাণ",
      reportTitle: "ফ্যাক্টরি রিপোর্ট",
      reportItems: ["সক্ষমতা ও নিরাপত্তা", "বছরে বছরে বৃদ্ধি", "গ্যাস ও গ্রিডের ঝুঁকি", "সময়মতো ডেলিভারির রেকর্ড", "প্রতিটি সংকট, আর সাড়া", "যেকোনো মাস রিপ্লে"],
      frozen: "ফ্রোজেন · pdf",
      onDay: "১ নভেম্বর · ২,১৩৪ ফ্যাক্টরি",
      money: "$২৫৪ মি.",
      ordersLeft: "অর্ডার চলে গেছে, ১৮ দিনে",
      disrupted: "বিঘ্নিত",
      disruptedN: "৫২৯",
      notDisrupted: "বিঘ্ন হয়নি",
      notDisruptedN: "১,৬০৫",
      sourceNote: "সূত্র: maritime gateway · business recorder",
      factorySays: "ফ্যাক্টরি বলে",
      shipped: "শিপড ১২ মার্চ",
      buyer: "বায়ার কনফার্ম",
      customs: "us কাস্টমস",
      locked: "পাথরে খোদাই",
      verified: "যাচাই করা সোর্স",
      sources: ["bgmea", "rsc", "open supply hub", "us কাস্টমস", "গ্যাস · বিদ্যুৎ"],
      agentsTitle: "আমাদের এজেন্ট",
      agents: [
        { name: "রিডার", does: "বাংলা ও ইংরেজি খবর, নোটিশ" },
        { name: "ম্যাচার", does: "ঘটনা → ফ্যাক্টরি, জায়গা ধরে" },
        { name: "ফোরকাস্টার", does: "কোন অর্ডার পিছাবে" },
        { name: "ভেরিফায়ার", does: "দাবি বনাম রেকর্ড" },
      ],
      record: "রেকর্ড",
      recordNote: "শুধু যোগ হয় · বদলানো যায় না",
    },
  },
  final: { title: "অর্ডার যায় সেখানেই, যেখানে *প্রমাণ* আছে।", cta: "আপনার ফ্যাক্টরি নিন, ফ্রি" },
};

export const sections: Record<Lang, Sections> = { en, bn };

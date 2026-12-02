export type Lang = "en" | "bn";

type Link = { label: string; href: string };

export type Copy = {
  nav: { links: Link[]; cta: string };
  wire: { label: string; dhaka: string };
  hero: {
    badge: string;
    line1: string;
    line2: string;
    sub: string;
    cta1: string;
    cta2: string;
    note: string;
    tags: string[];
  };
  video: { title: string; soon: string };
  map: {
    kicker: string;
    title: string;
    sub: string;
    live: string;
    hudTitle: string;
    hudSub: string;
    replay: string;
    play: string;
    pause: string;
    layers: { factories: string; gas: string; unrest: string; orders: string };
    approve: string;
    approved: string;
    explore: string;
    loading: string;
    attribution: string;
  };
  footer: {
    tagline: string;
    top: string;
    cols: { title: string; links: Link[] }[];
    disclaimerTitle: string;
    disclaimer: string;
    disclaimerNote: string;
    copyright: string;
    craneHint: string;
    containerHint: string;
    cartonHint: string;
  };
};

const en: Copy = {
  nav: {
    links: [
      { label: "Product", href: "#product" },
      { label: "How it works", href: "#how" },
      { label: "Pricing", href: "#pricing" },
      { label: "FAQ", href: "#faq" },
    ],
    cta: "see how it works",
  },
  wire: { label: "factory wire", dhaka: "dhaka" },
  hero: {
    badge: "made in bangladesh · for the world's #2 garment exporter",
    line1: "every factory in bangladesh,",
    line2: "*in plain sight.*",
    sub: "so you always know what ships, and when.",
    cta1: "see how it works",
    cta2: "read the research",
    note: "2,134 factories · 5 belts · one record",
    tags: ["the line · gazipur", "po 4471 · sewn", "chattogram · 11 dec", "at sea · on time"],
  },
  video: { title: "poneglyph.mp4", soon: "" },
  map: {
    kicker: "the live map",
    title: "every factory. every risk. one map.",
    sub: "which order will be late, why — and the fix.",
    live: "live · sample data",
    hudTitle: "bangladesh · live risk map",
    hudSub: "hologram → interactive 3D",
    replay: "replay",
    play: "play",
    pause: "pause",
    layers: { factories: "factories", gas: "gas", unrest: "unrest", orders: "orders at risk" },
    approve: "approve fix",
    approved: "✓ approved · the buyer sees your plan",
    explore: "hover or click a district",
    loading: "loading map…",
    attribution: "boundaries © BBS/OCHA via geoBoundaries (CC BY 3.0 IGO) · data illustrative",
  },
  footer: {
    tagline: "the on-time record buyers believe.",
    top: "back to top",
    cols: [
      {
        title: "product",
        links: [
          { label: "how it works", href: "#how" },
          { label: "the four engines", href: "#agents" },
          { label: "pricing", href: "#pricing" },
          { label: "watch the demo", href: "#watch" },
        ],
      },
      {
        title: "trust",
        links: [
          { label: "data sources", href: "#data" },
          { label: "who pays?", href: "#faq-pays" },
          { label: "is this a chatgpt wrapper?", href: "#faq-moat" },
          { label: "all questions", href: "#faq" },
        ],
      },
    ],
    disclaimerTitle: "our promise",
    disclaimer: "poneglyph never scores workers. it scores promises: orders and shipments.",
    disclaimerNote: "every number on this page links to its source.",
    copyright: "© 2026 poneglyph · built in dhaka, for factories everywhere",
    craneHint: "psst — click the crane",
    containerHint: "hover a container — every box is a promise on the record",
    cartonHint: "drag me",
  },
};

const bn: Copy = {
  nav: {
    links: [
      { label: "প্রোডাক্ট", href: "#product" },
      { label: "কিভাবে কাজ করে", href: "#how" },
      { label: "মূল্য", href: "#pricing" },
      { label: "প্রশ্নোত্তর", href: "#faq" },
    ],
    cta: "কিভাবে কাজ করে দেখুন",
  },
  wire: { label: "ফ্যাক্টরি ওয়্যার", dhaka: "ঢাকা" },
  hero: {
    badge: "মেড ইন বাংলাদেশ · বিশ্বের ২য় বৃহত্তম পোশাক রপ্তানিকারকের জন্য",
    line1: "বাংলাদেশের প্রতিটি ফ্যাক্টরি,",
    line2: "*চোখের সামনে।*",
    sub: "তাই আপনি সবসময় জানেন কী শিপ হবে, কবে।",
    cta1: "কিভাবে কাজ করে দেখুন",
    cta2: "গবেষণা পড়ুন",
    note: "২,১৩৪ ফ্যাক্টরি · ৫টি বেল্ট · একটি রেকর্ড",
    tags: ["লাইন · গাজীপুর", "po 4471 · সেলাই শেষ", "চট্টগ্রাম · ১১ ডিসেম্বর", "সাগরে · সময়মতো"],
  },
  video: { title: "poneglyph.mp4", soon: "" },
  map: {
    kicker: "লাইভ ম্যাপ",
    title: "প্রতিটি ফ্যাক্টরি। প্রতিটি ঝুঁকি। একটি ম্যাপ।",
    sub: "কোন অর্ডার দেরি হবে, কেন — আর সমাধান।",
    live: "লাইভ · নমুনা ডেটা",
    hudTitle: "বাংলাদেশ · লাইভ ঝুঁকি মানচিত্র",
    hudSub: "হলোগ্রাম → ইন্টার‍্যাক্টিভ 3D",
    replay: "আবার দেখুন",
    play: "চালান",
    pause: "থামান",
    layers: { factories: "ফ্যাক্টরি", gas: "গ্যাস", unrest: "অসন্তোষ", orders: "ঝুঁকির অর্ডার" },
    approve: "সমাধান অনুমোদন",
    approved: "✓ অনুমোদিত · বায়ার আপনার প্ল্যান দেখছে",
    explore: "জেলায় মাউস রাখুন বা ক্লিক করুন",
    loading: "ম্যাপ লোড হচ্ছে…",
    attribution: "সীমানা © BBS/OCHA, geoBoundaries (CC BY 3.0 IGO) · ডেটা উদাহরণমাত্র",
  },
  footer: {
    tagline: "সময়মতো ডেলিভারির রেকর্ড, যা বায়াররা বিশ্বাস করে।",
    top: "উপরে যান",
    cols: [
      {
        title: "প্রোডাক্ট",
        links: [
          { label: "কিভাবে কাজ করে", href: "#how" },
          { label: "চারটি ইঞ্জিন", href: "#agents" },
          { label: "মূল্য", href: "#pricing" },
          { label: "ডেমো দেখুন", href: "#watch" },
        ],
      },
      {
        title: "বিশ্বাস",
        links: [
          { label: "ডেটা সোর্স", href: "#data" },
          { label: "টাকা কে দেয়?", href: "#faq-pays" },
          { label: "এটা কি chatgpt র‍্যাপার?", href: "#faq-moat" },
          { label: "সব প্রশ্ন", href: "#faq" },
        ],
      },
    ],
    disclaimerTitle: "আমাদের কথা",
    disclaimer: "পোনেগ্লিফ কখনো শ্রমিককে স্কোর করে না। স্কোর করে প্রতিশ্রুতি: অর্ডার আর শিপমেন্ট।",
    disclaimerNote: "এই পেজের প্রতিটি সংখ্যার সাথে সোর্স লিংক আছে।",
    copyright: "© ২০২৬ পোনেগ্লিফ · ঢাকায় তৈরি, সব দেশের ফ্যাক্টরির জন্য",
    craneHint: "ক্রেনে ক্লিক করে দেখুন",
    containerHint: "কন্টেইনারে মাউস রাখুন — প্রতিটি বাক্স রেকর্ডে থাকা একটি প্রতিশ্রুতি",
    cartonHint: "টেনে দেখুন",
  },
};

export const copy: Record<Lang, Copy> = { en, bn };

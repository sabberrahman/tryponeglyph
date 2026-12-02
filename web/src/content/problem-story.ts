import type { Lang } from "./copy";

// The problem: one line that says it, then one factory's story in words a 12-year-old gets.
// The country gets shaky, the buyer can't see their factory, a shipment slips, trust breaks, the orders
// go to india and vietnam, and the factory shuts. One illustrative factory; the numbers are real and
// sourced: 529 factories disrupted on 1 Nov 2026 (Maritime Gateway), lead times of 60–95 days (Dhaka
// Tribune), $254m of orders gone in 18 days (Business Recorder), and more than 400 garment factories
// shut, Jul 2023 – Jun 2026 (the Commerce Minister, via TBS).

export type StepKey = "running" | "shaky" | "blind" | "late" | "leave" | "shut";

type Story = {
  kicker: string;
  title: string;
  sub: string;
  steps: { key: StepKey; head: string; sub: string }[];
  chips: Record<StepKey, string>;
  sources: { label: string; href: string }[];
};

const sources = [
  { label: "maritime gateway", href: "https://www.maritimegateway.com/wage-protests-disrupt-529-bangladesh-garment-factories-as-government-forms-pay-board/" },
  { label: "dhaka tribune", href: "https://www.dhakatribune.com/business/419205/prolonged-lead-time-forces-rmg-work-orders-to" },
  { label: "business recorder", href: "https://www.brecorder.com/news/40451042/global-fashion-brands-shift-orders-from-bangladesh-to-india-amid-unrest" },
  { label: "tbs", href: "https://www.tbsnews.net/node/1532431" },
];

const en: Story = {
  kicker: "the problem",
  title: "buyers lost *trust.* orders left.",
  sub: "how a healthy factory ends up shut.",
  steps: [
    { key: "running", head: "a healthy factory.", sub: "lines running, orders coming in from europe and the us, shipping on time." },
    { key: "shaky", head: "the country gets shaky.", sub: "unrest, strikes, power and gas cuts. on 1 november, 529 factories were disrupted. the news says \"bangladesh is in trouble\"." },
    { key: "blind", head: "the buyer can't see their factory.", sub: "is it open? is my order safe? from the other side of the world, nobody can say for sure." },
    { key: "late", head: "a shipment slips. trust breaks.", sub: "lead times are already 60 to 95 days. one late order, and the buyer stops believing the next promise." },
    { key: "leave", head: "the orders go to india and vietnam.", sub: "about $254m of orders left bangladesh in just 18 days of november 2026, mostly for india." },
    { key: "shut", head: "the factory shuts.", sub: "no orders, no wages. more than 400 garment factories shut between 2023 and 2026." },
  ],
  chips: {
    running: "running",
    shaky: "unrest nearby",
    blind: "is my order safe?",
    late: "shipment delayed",
    leave: "$254m · 18 days",
    shut: "closed",
  },
  sources,
};

const bn: Story = {
  kicker: "সমস্যা",
  title: "বায়াররা *আস্থা* হারাল। অর্ডার চলে গেল।",
  sub: "একটি সচল ফ্যাক্টরি কীভাবে বন্ধ হয়ে যায়।",
  steps: [
    { key: "running", head: "একটি সচল ফ্যাক্টরি।", sub: "লাইন চলছে, ইউরোপ আর আমেরিকা থেকে অর্ডার আসছে, সময়মতো শিপ হচ্ছে।" },
    { key: "shaky", head: "দেশ অস্থির হয়ে ওঠে।", sub: "অস্থিরতা, ধর্মঘট, বিদ্যুৎ আর গ্যাস সংকট। ১ নভেম্বর ৫২৯টি ফ্যাক্টরি বিঘ্নিত হয়। খবরে আসে \"বাংলাদেশ সংকটে\"।" },
    { key: "blind", head: "বায়ার তার ফ্যাক্টরি দেখতে পায় না।", sub: "খোলা আছে? আমার অর্ডার ঠিক আছে? পৃথিবীর অন্য প্রান্ত থেকে কেউ নিশ্চিত করে বলতে পারে না।" },
    { key: "late", head: "একটা শিপমেন্ট দেরি হয়। আস্থা ভাঙে।", sub: "লিড টাইম এমনিতেই ৬০ থেকে ৯৫ দিন। একটা অর্ডার দেরি হলেই বায়ার পরের প্রতিশ্রুতি আর বিশ্বাস করে না।" },
    { key: "leave", head: "অর্ডার যায় ভারত আর ভিয়েতনামে।", sub: "২০২৬ সালের নভেম্বরের মাত্র ১৮ দিনে প্রায় ২৫৪ মিলিয়ন ডলারের অর্ডার বাংলাদেশ ছেড়ে গেছে, বেশিরভাগ ভারতে।" },
    { key: "shut", head: "ফ্যাক্টরি বন্ধ হয়ে যায়।", sub: "অর্ডার নেই, বেতন নেই। ২০২৩ থেকে ২০২৬ সালের মধ্যে ৪০০-র বেশি পোশাক ফ্যাক্টরি বন্ধ হয়েছে।" },
  ],
  chips: {
    running: "সচল",
    shaky: "কাছেই অস্থিরতা",
    blind: "আমার অর্ডার ঠিক আছে?",
    late: "শিপমেন্ট দেরি",
    leave: "$২৫৪ মিলিয়ন · ১৮ দিন",
    shut: "বন্ধ",
  },
  sources,
};

export const problemStory: Record<Lang, Story> = { en, bn };

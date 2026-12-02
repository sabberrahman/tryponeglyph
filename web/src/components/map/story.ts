import type { Lang } from "@/content/copy";

export type Layers = { factories: boolean; gas: boolean; unrest: boolean; orders: boolean };
export type Mode = "3d" | "2d";
type T = Record<Lang, string>;

export type Step = { kicker: T; title: T; body: T; ms: number };

/**
 * The map tells one problem → fix story about a factory.
 * Map numbers are illustrative; the 30–40% gas figure is sourced (Dhaka Tribune, 2026).
 */
export const STORY: Step[] = [
  {
    kicker: { en: "the buyers", bn: "বায়াররা" },
    title: { en: "your buyers are waiting", bn: "বায়াররা অপেক্ষায়" },
    body: { en: "every arc is an order with a ship date.", bn: "প্রতিটি রেখা একটি অর্ডার, একটি শিপ ডেট।" },
    ms: 3800,
  },
  {
    kicker: { en: "the factories", bn: "ফ্যাক্টরি" },
    title: { en: "your factories, live", bn: "আপনার ফ্যাক্টরি, লাইভ" },
    body: { en: "gas, power, workers, orders — one map.", bn: "গ্যাস, বিদ্যুৎ, শ্রমিক, অর্ডার — এক ম্যাপে।" },
    ms: 3800,
  },
  {
    kicker: { en: "the problem", bn: "সমস্যা" },
    title: { en: "gas drops. dyeing stops.", bn: "গ্যাস কম। ডাইং বন্ধ।" },
    body: { en: "output down 30–40% in the belts.", bn: "শিল্পাঞ্চলে উৎপাদন ৩০–৪০% কম।" },
    ms: 3800,
  },
  {
    kicker: { en: "the risk", bn: "ঝুঁকি" },
    title: { en: "PO#4471 will be 9 days late", bn: "PO#4471 ৯ দিন দেরি হবে" },
    body: { en: "12,400 polos → Hamburg.", bn: "১২,৪০০ পোলো → হামবুর্গ।" },
    ms: 4200,
  },
  {
    kicker: { en: "the fix", bn: "সমাধান" },
    title: { en: "poneglyph finds the fix", bn: "পোনেগ্লিফ সমাধান দিল" },
    body: { en: "move dyeing to a savar mill with gas.", bn: "গ্যাস আছে এমন সাভারের মিলে ডাইং।" },
    ms: 8000,
  },
];

export const layersForStep = (step: number): Layers => ({
  factories: step >= 1,
  gas: step >= 2,
  unrest: step >= 2,
  orders: step >= 3,
});

/** gas severity by district (0–1) — belts named in 2026 reporting; values illustrative */
export const GAS_SEVERITY: Record<string, number> = {
  Gazipur: 1,
  Narayanganj: 0.85,
  Dhaka: 0.8,
  Narsingdi: 0.6,
  Mymensingh: 0.55,
};

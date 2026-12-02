// Facts shown in the top "factory wire" ticker. Every item links to its source.
// Only add items whose number is stated in the linked article.
export type WireItem = {
  tag: string;
  text: string;
  tone: "risk" | "warn" | "info";
  source: string;
  href: string;
};

export const wire: WireItem[] = [
  {
    tag: "buyers",
    text: "knit buyers shifting up to 1/3 of orders out of BD",
    tone: "risk",
    source: "BKMEA via TOB, Sep 2026",
    href: "https://tob.news/energy-crisis-pushes-apparel-orders-abroad/",
  },
  {
    tag: "eu imports",
    text: "EU apparel imports from BD −19.3% in Jan–Apr 2026",
    tone: "risk",
    source: "Eurostat via Bonik Barta, Jul 2026",
    href: "https://en.bonikbarta.com/business/DfOnfNNUItb0Mv4b",
  },
  {
    tag: "lead time",
    text: "BD 60–95d · VN ~60d · CN 32d",
    tone: "warn",
    source: "Dhaka Tribune, Sep 2026",
    href: "https://www.dhakatribune.com/business/419205/prolonged-lead-time-forces-rmg-work-orders-to",
  },
  {
    tag: "late fees",
    text: "3–15% chargeback for 1–20 days late",
    tone: "warn",
    source: "US retailer chargeback schedule, May 2026",
    href: "https://vendor.academy.com/downloads/Imp%20CB%20List_5.3.26.pdf",
  },
  {
    tag: "gas",
    text: "output cut 30–40% in key belts",
    tone: "risk",
    source: "Dhaka Tribune, 2026",
    href: "https://www.dhakatribune.com/business/417030/industrial-gas-deficit-cripples-apparel-supply",
  },
];

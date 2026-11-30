# The problem

**In one line:** buyers can't see which Bangladeshi garment factories will deliver on time, so when trouble hits they cut the whole country.

```mermaid
flowchart LR
    A["A shock hits: gas cut, power shortfall, port jam, unrest"] --> B["Some factories slow down. Most keep running"]
    B --> C["Buyers can't see which is which"]
    C --> D["Orders are pulled from the whole country"]
    D --> E["Cash runs short, wages are missed"]
    E --> F["Closures and unrest"]
    F --> A
    classDef shock fill:#fee2e2,stroke:#dc2626,color:#7f1d1d
    classDef blind fill:#f3f4f6,stroke:#374151,color:#111827
    class A,F shock
    class C blind
```

---

## November 2026 showed it

- **Orders left:**
  - Between 1 and 18 Nov, about **$254m of orders** left Bangladesh, mostly for India. That's about a tenth of a month's orders.
  - BGMEA puts production losses above **$400m**. Factories lost **20–25 production days**.
  - Source: [Business Recorder](https://www.brecorder.com/news/40451042/global-fashion-brands-shift-orders-from-bangladesh-to-india-amid-unrest)
- **But most factories kept running:**
  - 529 were disrupted on 1 Nov.
  - About 150 were reported shut by mid-November **[U]**.
  - 50+ were shut in Savar–Ashulia on 15 Nov.
  - All of that is out of about **2,900 active exporters**.
  - Sources: [Asia News Network](https://asianews.network/?p=311878) · [Newswire](https://www.newswire.lk/pxqd) · [News on AIR](https://newsonair.gov.in/labour-unrest-in-bangladesh-over-50-factories-shut-in-savar-ashulia-workers-block-highway-in-gazipur/)
- **Buyers couldn't tell which factories were fine,** so they treated all of them as risky.
- **India can't absorb much.** Tiruppur says even 5–10% of Bangladesh's orders would strain it **[U]**, so many orders could come back if buyers trust the factory. Source: [Deccan Herald](https://www.deccanherald.com/amp/story/india%2Ftamil-nadu%2Fbangla-on-boil-tiruppur-looks-to-sew-up-knitwear-deals-3309111)

> "Price becomes secondary when brands are under pressure to meet strict delivery deadlines."
> BGMEA director, quoted in [Business Recorder](https://www.brecorder.com/news/40451042/global-fashion-brands-shift-orders-from-bangladesh-to-india-amid-unrest)

## It isn't only November

- **Energy crisis (2026):**
  - Knit buyers are shifting up to a third of their orders elsewhere.
  - About half of knit exporters face shipment delays, which means paying for air freight or giving discounts.
  - Source: [TOB News, Sep 2026](https://tob.news/energy-crisis-pushes-apparel-orders-abroad/)
- **Lead time:** Bangladesh takes 60–95 days (another source says about 120 **[C]**), against about 32 for China. A World Bank economist: *"When factory capacity becomes unstable, buyer trust… declines."* Source: [Dhaka Tribune, Sep 2026](https://www.dhakatribune.com/business/419205/prolonged-lead-time-forces-rmg-work-orders-to)
- **Trade:** EU imports from Bangladesh fell **19.3%** in Jan–Apr 2026, against **0.7%** for Vietnam. Source: [Bonik Barta](https://en.bonikbarta.com/business/DfOnfNNUItb0Mv4b)

## Being late is expensive

- **Chargebacks:** one US buyer's schedule charges **3% / 6% / 10% / 15%** for being 1–5 / 6–10 / 11–15 / 16–20 days late. It also charges **$10,000 for subcontracting without approval**, so every fix has to go through the buyer. Source: [Academy vendor chargeback list](https://vendor.academy.com/downloads/Imp%20CB%20List_5.3.26.pdf)
- **Late discounts plus air freight** cost Bangladesh exporters at least Tk 1,000 crore in July 2024 alone (BKMEA estimate) **[U]**.

## The hidden part: who caused the delay?

Many delays start with the buyer: a late approval, a late tech pack, or a buyer-nominated fabric mill that slipped.

- In 1,598 supplier ratings, buyers met their own deadlines only **60.1%** of the time. South Asian suppliers rated buyers above the global average. Source: [Better Buying / Cascale 2025](https://cascale.org/wp-content/uploads/2025/11/Cascale-BBPPI-Report-11-2025.pdf)
- **0 of 1,000** Bangladeshi factories surveyed had ever taken action against a buyer (a University of Aberdeen survey, cited by NYU Stern). Source: [NYU Stern](https://bhr.stern.nyu.edu/wp-content/uploads/2024/01/NYUCBHRBrokenPartnership_ONLINEAPRIL3.pdf)
- Chargebacks make no exception for buyer-caused delays.

**Nobody holds a neutral record of who missed what, so the factory pays.**

## Why nobody fixes it today

- **Bangladesh's own systems:** BGMEA's Digital Factory Passport, the BGMEA ESG dashboard and Open Supply Hub cover identity and ESG. **None of them verify delivery performance.**
- **Brand portals** (Infor Nexus, Inspectorio and others) track orders only for the brands that pay for them. A factory selling to five brands updates five portals.
- **Shock data** on gas, power, ports and closures exists, but it's national or regional. Nobody turns it into "which of *my* factories is exposed, and what are they doing about it".

## Who feels it

| Who | The pain |
|---|---|
| **Buyers and buying houses** | They can't see which of their factories are fine, so they over-react and move orders. |
| **Factories** | They lose orders over trouble they didn't cause, and pay penalties for delays the buyer caused. |
| **Banks** | They have no delivery record to lend against. The only ratings available are CIB and CRISL. |
| **Workers** | When orders leave, the jobs leave with them. |

## The root cause

There's **no trusted, per-factory record** of what is really happening and who delivered. That's what Poneglyph builds.

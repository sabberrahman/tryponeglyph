# The life of a garment order

A garment order from Bangladesh takes **60–95 days** from order to ship ([Dhaka Tribune](https://www.dhakatribune.com/business/419205/prolonged-lead-time-forces-rmg-work-orders-to)). Along the way it passes through the buyer, the factory, fabric and trims suppliers, banks, the gas and power grid, and the port.

Lateness is counted at the very end, at the port gate against the PO date. But it can start at any stage, and it often starts with the buyer.

---

## The flow, and who controls each step

```mermaid
flowchart TD
    A["Enquiry and costing"] --> B["Purchase order placed"]
    B --> C["Tech pack sent"]
    C --> D["Lab dips, strike-offs, fit samples"]
    D --> E["PP sample approved"]
    B --> F["Back-to-back LC and UD"]
    F --> G["Fabric and trims booked"]
    G --> H["Fabric in-house"]
    E --> I["Cutting"]
    H --> I
    I --> J["Sewing"]
    J --> K["Washing, finishing, packing"]
    K --> L["Final inspection"]
    L --> M["Ex-factory"]
    M --> N["Port, then vessel"]
    N --> O(["Lateness measured here"])

    S1["Gas and power"] -.-> I
    S1 -.-> J
    S1 -.-> K
    S2["Unrest, closures"] -.-> J
    S3["Port congestion"] -.-> H
    S3 -.-> N

    classDef buyer fill:#dbeafe,stroke:#2563eb,color:#1e3a8a
    classDef factory fill:#dcfce7,stroke:#16a34a,color:#14532d
    classDef supplier fill:#fef9c3,stroke:#ca8a04,color:#713f12
    classDef shock fill:#fee2e2,stroke:#dc2626,color:#7f1d1d
    classDef gate fill:#f3f4f6,stroke:#374151,color:#111827
    class B,C,E,L buyer
    class A,D,I,J,K,M factory
    class F,G,H supplier
    class S1,S2,S3 shock
    class N,O gate
```

**Key:** blue = the buyer controls it · green = the factory · yellow = suppliers, banks and associations · red = outside shocks · grey = the port, where lateness is counted.

## Stage by stage

| Stage | Who controls it | What goes wrong | Evidence |
|---|---|---|---|
| Purchase order | Buyer | Too little lead time to start with | Only 17% of suppliers said more than 90% of their orders had enough lead time ([ILO](https://www.ilo.org/wcmsp5/groups/public/---ed_protect/---protrav/---travail/documents/publication/wcms_556336.pdf)) |
| Tech pack | Buyer | Late or wrong. The delay then shows up as the factory's | *"The actual cause is the late receipt of the tech pack from the customer, not an internal delay"* (a supplier, [Better Buying](https://cascale.org/wp-content/uploads/2025/11/Cascale-BBPPI-Report-11-2025.pdf)) |
| Sample approvals | Buyer approves, factory makes | Approvals arrive late, and the clock keeps running | In 1,598 supplier ratings, buyers met their own deadlines only 60.1% of the time ([Better Buying](https://cascale.org/wp-content/uploads/2025/11/Cascale-BBPPI-Report-11-2025.pdf)) |
| Order changes | Buyer | Changes after the PO, with no rule on who pays | Only 45% of contracts say who bears the cost of changes ([ILO](https://www.ilo.org/wcmsp5/groups/public/---ed_protect/---protrav/---travail/documents/publication/wcms_556336.pdf)) |
| LC, UD, fabric booking | Factory, banks, associations | Paperwork and financing take time | Most inputs are imported. They cost $14.75bn in FY26 ([Financial Express](https://thefinancialexpress.com.bd/trade/rmg-keeps-more-of-what-it-earns)) |
| Fabric in-house | Suppliers, often buyer-nominated | A nominated mill slips, or imported fabric is stuck at port | 9,330 TEUs of long-staying containers filled about 22% of Chattogram's yard on 30 Jun 2026 ([Financial Express](https://thefinancialexpress.com.bd/views/when-cargo-stops-moving)) |
| Cutting, sewing, finishing | Factory | Gas and power cuts stop boilers, dyeing and machines | Output was cut 30–40%, with line pressure at 1–3 PSI against the 15 needed (Aug 2026, [Dhaka Tribune](https://www.dhakatribune.com/business/417030/industrial-gas-deficit-cripples-apparel-supply)) |
| Cutting, sewing, finishing | Outside shocks | Unrest and closures in the belt | 529 factories disrupted on 1 Nov 2026 ([Maritime Gateway](https://www.maritimegateway.com/wage-protests-disrupt-529-bangladesh-garment-factories-as-government-forms-pay-board/)) |
| Final inspection | Buyer or a third party | Inspection slots, re-checks | |
| Ex-factory to vessel | Factory, forwarder, port | Missed vessel, congestion | |
| Recovery | Factory pays | Air freight or a discount to save the date | Air rates to Europe rose from about $2/kg to $5.5–6/kg in March 2026 ([TBS](https://www.tbsnews.net/economy/freight-rates-triple-middle-east-crisis-cuts-air-cargo-capacity-1386266)) |

## Where the clock is measured

- **At the port.** One US retailer measures lateness by the container-yard gate date, against the PO's "Not After" date ([Academy](https://vendor.academy.com/downloads/Imp%20CB%20List_5.3.26.pdf)).
- **The penalties:** 3% for 1–5 days late, 6% for 6–10, 10% for 11–15, and 15% beyond that. There's no exemption for delays the buyer caused (same source).
- **Even the start is disputed.** Some buyers count production time from order placement, others from sample approval ([ILO](https://www.ilo.org/wcmsp5/groups/public/---ed_protect/---protrav/---travail/documents/publication/wcms_556336.pdf)).

## Why it matters

The order touches many hands, but only one record exists: the date the goods reached the port. Nobody keeps a neutral record of which stage slipped and who owned it. So when an order is late, the factory pays, whoever caused it.

# The open-source landscape

**What this shows.** On 27 Nov 2026 we scanned 2,866 GitHub repos across supply chain, manufacturing, industrial IoT, logistics, CAD, energy and apparel. We listed the top 353 in 17 categories, ranked by stars. This page shows what open source already gives everyone for free, what's growing fast, and what's missing for garment manufacturing.

- Star counts are from the scan date.
- "Active" means the repo was pushed to since 1 Oct 2026.
- The scan filtered out repos about software security, trading, games and media.
- **[U]** marks something we're unsure of. Where we counted rows ourselves, we say "our count".

---

## At a glance

| Measure | Count |
|---|---|
| Repos searched | **2,866** |
| Categories | 17 |
| Repos found across the 17 categories | 1,697 (our sum of the category counts) |
| Top repos listed | **353** |
| Listed repos that are active | 219 of 353 (our count) |
| Listed repos with 10k+ stars | 80 (our count) |
| New repos in the "rising fast" list | 30, all born since mid-2025 |
| Biggest apparel repo (scan headline) | 1.5k stars, and it's a research demo |
| Open Supply Hub's own repo | 23 stars |

The scan doesn't say why the other 1,169 searched repos fell outside the 17 categories **[U]**.

## The 17 categories

| Category | Repos found | Listed | Active (of listed) | Biggest listed repo | Stars |
|---|---|---|---|---|---|
| Supply chain, procurement | 216 | 22 | 10 | fleetbase | 5.0k |
| Apparel, textile, fashion | 198 | 22 | 6 | awesome-virtual-try-on (a reading list) | 3.2k |
| Industrial IoT, SCADA, PLC, edge | 190 | 22 | 20 | TDengine | 25.2k |
| Logistics, fleet, routing, shipping | 187 | 22 | 16 | OSRM | 8.3k |
| ERP, business ops | 127 | 22 | 19 | Odoo | 56.1k |
| CAD, CNC, 3D printing, robotics | 112 | 22 | 20 | FreeCAD | 35.8k |
| Manufacturing, MES, quality | 100 | 22 | 11 | Konnect (a PCB-design plugin) | 1.5k |
| Documents, OCR, PDF | 100 | 22 | 17 | PaddleOCR | 93.3k |
| Forecasting, optimisation, OR | 83 | 22 | 14 | TimesFM | 35.7k |
| Vision, QC, anomaly, maintenance | 82 | 22 | 8 | Ultralytics | 63.8k |
| Inventory, warehouse | 78 | 22 | 10 | InvenTree | 7.9k |
| Traceability, trust, credentials, data spaces | 77 | 22 | 16 | Hyperledger Fabric | 16.8k |
| Entity resolution, graphs | 53 | 22 | 11 | Graphiti | 33.1k |
| Agents, workflow, MCP | 43 | 22 | 15 | n8n | 212.3k |
| Energy, carbon, ESG | 28 | 22 | 6 | PyPSA | 2.3k |
| Scraping, data acquisition, monitoring | 19 | 19 | 16 | Firecrawl | 210.9k |
| Time-series databases | 4 | 4 | 4 | InfluxDB | 31.8k |

Category size and category weight don't match. Supply chain has the most repos, but its biggest one has 5.0k stars. Scraping has only 19 repos, yet it holds one of the two biggest in the whole scan.

## What's a free commodity now

**The giants are open-core platforms.** n8n (212k stars), Odoo (56k), ERPNext (42k), Node-RED (24k) and ThingsBoard (23k) all give the core away. They make their money on cloud hosting, support and apps.

For most technical jobs around this problem, a free, well-loved tool already exists:

| Job | Leading free tools (stars) |
|---|---|
| Web scraping and data capture | Firecrawl (210.9k), browser-use (122.2k), Scrapling (106.0k), Crawl4AI (88.0k), Scrapy (65.6k) |
| PDF parsing and OCR | PaddleOCR (93.3k), MinerU (84.4k), Tesseract (77.7k), Docling (71.1k), Marker (41.1k) |
| Forecasting and optimisation | TimesFM (35.7k), Prophet (20.5k), OR-Tools (14.5k), Darts (9.6k), Chronos (6.4k) |
| Maps, routing and tracking | OSRM (8.3k), Traccar (8.2k), GraphHopper (6.8k), Valhalla (6.5k), VROOM (1.9k) |
| Computer vision | Ultralytics (63.8k), Supervision (51.7k), Frigate (37.9k) |
| Agents and workflow | n8n (212.3k), MCP reference servers (92.3k), CrewAI (61.3k), LangGraph (45.5k), Temporal (24.6k) |
| IoT and time series | InfluxDB (31.8k), TDengine (25.2k), Tasmota (25.0k), Node-RED (23.9k), ThingsBoard (22.7k) |
| Graphs and record matching | Graphiti (33.1k), Neo4j (17.5k), dedupe (4.5k), Splink (2.6k), Zingg (1.3k) |
| ERP | Odoo (56.1k), ERPNext (41.7k) |

The scan's own verdict on scraping, PDF/OCR and forecasting: "Free and excellent."

## What's missing

**Garment manufacturing has no open-source home.** In the scan's words: "No garment ERP, no time-and-action tool, no factory network." The industry earns $38.7bn a year for Bangladesh, and it has no open community.

- **The apparel category is mostly research.** It holds 198 repos. Its top 22 are mostly virtual try-on and garment-image generation, and only 6 of those 22 are active.
- **The biggest apparel repo is small.** The scan's headline puts it at 1.5k stars, and it's a research demo ([MagicClothing](https://github.com/ShineChen1024/MagicClothing)). Two bigger entries are listed: a reading list of papers (3.2k) and a new pose and try-on reference library (2.2k). Neither is software for making garments. **[U]** The headline and the table disagree on this point.
- **The few production-side tools are small.**
  - [Seamly2D](https://github.com/FashionFreedom/Seamly2D) (patternmaking): 1.1k stars.
  - [GarmentCode](https://github.com/maria-korosteleva/GarmentCode) (parametric sewing patterns): 512.
  - [DressCode](https://github.com/IHe-KaiI/DressCode) (garments from text): 301.
- **The industry's open factory registry has almost no developer community.** Open Supply Hub's own repo has 23 stars.
- **Manufacturing execution is thin.** The top-starred repo in the MES category is a PCB-design plugin (1.5k). The biggest real MES is [qcadoo MES](https://github.com/qcadoo/mes) at 956.
- **Energy and ESG are thin too.** The category has 28 repos, and the biggest is PyPSA (2.3k). The repos that parse ESG reports have 62 stars or fewer.
- **Apparel has no data space.** The car industry shares data through Catena-X on Eclipse EDC (BMW, Mercedes, SAP). The scan found nothing like it in apparel.

## The hot waves

1. **AI for the physical world.** The scan calls this "the 2026 wave".
   - Text-to-CAD went from 0 to 27k stars in 7 months. It now has 27.6k, at 126 a day.
   - SolidCraft, a CAD app in Rust, hit 18k in 7 weeks. It now has 18.5k, at 371 a day.
   - CADCraft has 8.5k, at 170 a day.
   - 12 of the 30 fastest-rising new repos are CAD, 3D-printing or PCB tools (our count), including the top three.
   - Beyond CAD: LeRobot (29k) and RuView (105k), which turns Wi-Fi signals into spatial sensing.
2. **Agent skills and MCP servers.** The MCP reference servers have 92k stars. The scan says skills and MCP servers "now exist for almost every job", e.g. a SolidWorks automation skill (2.8k). Distribution now runs through agents.
3. **Local-first software.** People star tools that keep data with its owner, e.g. Home Assistant (92k) and paperless-ngx (49k).
4. **Cheap hardware with community firmware.** Tasmota (25k) and ESPHome (12k) turn a $5 ESP32 board into a sensor. EMQX and TDengine carry the data.
5. **AI-native ERP for old industries.** OpenConstructionERP got 1.5k stars in 8 months; it matches costs from PDFs with AI. Carbon (2.9k) is a manufacturing ERP, MES and QMS in one.
6. **Free alternatives to expensive incumbents.** Odoo vs SAP, and Frigate vs cloud cameras. "People star the escape route."

## Notable repos by category

Descriptions are short versions of each repo's own.

| Category | Repo | Stars | What it is |
|---|---|---|---|
| Apparel | [minar09/awesome-virtual-try-on](https://github.com/minar09/awesome-virtual-try-on) | 3.2k | Reading list of virtual try-on papers and code |
| Apparel | [ShineChen1024/MagicClothing](https://github.com/ShineChen1024/MagicClothing) | 1.5k | Research code for garment-driven image synthesis |
| Apparel | [FashionFreedom/Seamly2D](https://github.com/FashionFreedom/Seamly2D) | 1.1k | Open-source patternmaking software |
| Apparel | [maria-korosteleva/GarmentCode](https://github.com/maria-korosteleva/GarmentCode) | 512 | Framework for parametric sewing patterns |
| Supply chain | [fleetbase/fleetbase](https://github.com/fleetbase/fleetbase) | 5.0k | Modular logistics and supply chain operating system |
| Supply chain | [GreaterWMS/GreaterWMS](https://github.com/GreaterWMS/GreaterWMS) | 4.5k | Inventory and warehouse management |
| Supply chain | [frePPLe/frepple](https://github.com/frePPLe/frepple) | 787 | Supply chain planning |
| ERP | [odoo/odoo](https://github.com/odoo/odoo) | 56.1k | Open-source business apps |
| ERP | [frappe/erpnext](https://github.com/frappe/erpnext) | 41.7k | Free and open-source ERP |
| ERP | [crbnos/carbon](https://github.com/crbnos/carbon) | 2.9k | Manufacturing ERP, MES and QMS |
| Manufacturing | [qcadoo/mes](https://github.com/qcadoo/mes) | 956 | Web-based manufacturing execution |
| Manufacturing | [united-manufacturing-hub](https://github.com/united-manufacturing-hub/united-manufacturing-hub) | 414 | Data platform for manufacturing |
| Inventory | [inventree/InvenTree](https://github.com/inventree/InvenTree) | 7.9k | Inventory management |
| Inventory | [openwms/org.openwms](https://github.com/openwms/org.openwms) | 766 | Warehouse management |
| Logistics | [Project-OSRM/osrm-backend](https://github.com/Project-OSRM/osrm-backend) | 8.3k | Routing engine |
| Logistics | [traccar/traccar](https://github.com/traccar/traccar) | 8.2k | GPS tracking platform |
| Logistics | [VROOM-Project/vroom](https://github.com/VROOM-Project/vroom) | 1.9k | Vehicle routing optimisation |
| Industrial IoT | [taosdata/TDengine](https://github.com/taosdata/TDengine) | 25.2k | Time-series database for industrial IoT |
| Industrial IoT | [arendst/Tasmota](https://github.com/arendst/Tasmota) | 25.0k | Alternative firmware for ESP8266 and ESP32 devices |
| Industrial IoT | [thingsboard/thingsboard](https://github.com/thingsboard/thingsboard) | 22.7k | All-in-one IoT platform |
| Time series | [influxdata/influxdb](https://github.com/influxdata/influxdb) | 31.8k | Datastore for metrics and events |
| Time series | [questdb/questdb](https://github.com/questdb/questdb) | 17.6k | Time-series database |
| Forecasting | [google-research/timesfm](https://github.com/google-research/timesfm) | 35.7k | Pretrained time-series foundation model |
| Forecasting | [meta/prophet](https://github.com/meta/prophet) | 20.5k | Forecasting for seasonal time series |
| Forecasting | [google/or-tools](https://github.com/google/or-tools) | 14.5k | Operations research tools |
| Vision | [ultralytics/ultralytics](https://github.com/ultralytics/ultralytics) | 63.8k | Object detection and segmentation (YOLO) |
| Vision | [roboflow/supervision](https://github.com/roboflow/supervision) | 51.7k | Reusable computer-vision tools |
| Vision | [blakeblackshear/frigate](https://github.com/blakeblackshear/frigate) | 37.9k | Local video recorder with object detection |
| Traceability | [hyperledger/fabric](https://github.com/hyperledger/fabric) | 16.8k | Permissioned distributed ledger |
| Traceability | [codenotary/immudb](https://github.com/codenotary/immudb) | 9.1k | Immutable, tamper-proof database |
| Traceability | [eclipse-edc/Connector](https://github.com/eclipse-edc/Connector) | 429 | Data-space connector |
| Traceability | [w3c/vc-data-model](https://github.com/w3c/vc-data-model) | 376 | Verifiable Credentials 2.0 specification |
| Entity resolution | [getzep/graphiti](https://github.com/getzep/graphiti) | 33.1k | Real-time knowledge graphs for AI agents |
| Entity resolution | [dedupeio/dedupe](https://github.com/dedupeio/dedupe) | 4.5k | Fuzzy matching and deduplication |
| Entity resolution | [moj-analytical-services/splink](https://github.com/moj-analytical-services/splink) | 2.6k | Probabilistic record linkage |
| Scraping | [firecrawl/firecrawl](https://github.com/firecrawl/firecrawl) | 210.9k | Search, scrape and fetch web data for agents |
| Scraping | [browser-use/browser-use](https://github.com/browser-use/browser-use) | 122.2k | Browser agents |
| Scraping | [scrapy/scrapy](https://github.com/scrapy/scrapy) | 65.6k | Web crawling framework |
| Documents | [PaddlePaddle/PaddleOCR](https://github.com/PaddlePaddle/PaddleOCR) | 93.3k | OCR toolkit for PDFs and images |
| Documents | [opendatalab/MinerU](https://github.com/opendatalab/MinerU) | 84.4k | Turns PDFs and Office docs into structured text |
| Documents | [docling-project/docling](https://github.com/docling-project/docling) | 71.1k | Document conversion for AI |
| Agents | [n8n-io/n8n](https://github.com/n8n-io/n8n) | 212.3k | Workflow automation with AI |
| Agents | [modelcontextprotocol/servers](https://github.com/modelcontextprotocol/servers) | 92.3k | MCP reference servers |
| Agents | [temporalio/temporal](https://github.com/temporalio/temporal) | 24.6k | Durable workflow service |
| CAD and robotics | [FreeCAD/FreeCAD](https://github.com/FreeCAD/FreeCAD) | 35.8k | Parametric 3D modeller |
| CAD and robotics | [huggingface/lerobot](https://github.com/huggingface/lerobot) | 29.1k | AI for robotics |
| CAD and robotics | [earthtojake/text-to-cad](https://github.com/earthtojake/text-to-cad) | 27.6k | Design physical products with AI |
| CAD and robotics | [tangency-labs/solidcraft](https://github.com/tangency-labs/solidcraft) | 18.5k | Parametric 3D CAD in Rust, with MCP automation |
| Energy and ESG | [PyPSA/PyPSA](https://github.com/PyPSA/PyPSA) | 2.3k | Power system analysis |
| Energy and ESG | [OpenEMS/openems](https://github.com/OpenEMS/openems) | 1.6k | Energy management system |
| Energy and ESG | [monocongo/climate_indices](https://github.com/monocongo/climate_indices) | 466 | Climate indices for hazard monitoring |

The scan files SolidCraft under agents, workflow and MCP. It's listed here with CAD because that's what it does.

---

## What this means for Poneglyph

- **Code isn't the moat for anyone here.** Scraping, PDF parsing, forecasting, routing, vision and agents all have free leaders with tens of thousands of stars.
- **Garment manufacturing has no open-source home.** The biggest apparel repo has 1.5k stars and is a research demo. Open Supply Hub's repo has 23.
- **The hot waves are about tools, not trusted history.** AI for the physical world and agent skills are growing fast. None of them tells a buyer how a factory actually performed.
- **The scarce thing is a record that others trust.** Its value comes from what's built on top of the free tools, not from the tools themselves.

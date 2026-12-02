// Builds the static map data used by the landing page (run once: `node scripts/build-geo.mjs`).
//
// Sources (downloaded into scripts/.geo-cache, git-ignored):
//  - geoBoundaries BGD ADM1 (CC0) and ADM2 (CC BY 3.0 IGO — BBS / OCHA ROAP 2020)
//  - Natural Earth 110m land (public domain)
//
// Outputs (src/data):
//  - bd-map.json:  64 districts projected to flat map units (x right, z south), simplified,
//                  with division, centroid, Bangla names for key districts, named places,
//                  and illustrative factory dots
//  - globe.json:   land dots (lat/lon) for the hologram globe + Bangladesh outline rings (lat/lon)

import { geoArea, geoBounds, geoCentroid, geoContains, geoMercator } from "d3-geo";
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const CACHE = path.join(HERE, ".geo-cache");
const OUT = path.join(HERE, "..", "src", "data");

const SOURCES = {
  adm1: "https://github.com/wmgeolab/geoBoundaries/raw/9469f09/releaseData/gbOpen/BGD/ADM1/geoBoundaries-BGD-ADM1_simplified.geojson",
  adm2: "https://github.com/wmgeolab/geoBoundaries/raw/9469f09/releaseData/gbOpen/BGD/ADM2/geoBoundaries-BGD-ADM2_simplified.geojson",
  land: "https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_110m_land.geojson",
};

async function load(key) {
  const file = path.join(CACHE, `${key}.geojson`);
  try {
    return JSON.parse(await fs.readFile(file, "utf8"));
  } catch {
    const res = await fetch(SOURCES[key]);
    if (!res.ok) throw new Error(`download failed ${key}: ${res.status}`);
    const text = await res.text();
    await fs.mkdir(CACHE, { recursive: true });
    await fs.writeFile(file, text);
    return JSON.parse(text);
  }
}

// d3-geo wants clockwise exterior rings; GeoJSON (RFC 7946) uses counter-clockwise.
// If a polygon covers more than a hemisphere, its winding is reversed — flip it.
function fixWinding(feature) {
  const g = feature.geometry;
  const polys = g.type === "MultiPolygon" ? g.coordinates : [g.coordinates];
  for (const poly of polys) {
    if (geoArea({ type: "Polygon", coordinates: poly }) > 2 * Math.PI) poly.forEach((ring) => ring.reverse());
  }
  return feature;
}

// Ramer–Douglas–Peucker on projected 2D points
function simplify(points, tol) {
  if (points.length < 4) return points;
  const sq = (a, b) => (a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2;
  const segDist = (p, a, b) => {
    const l2 = sq(a, b);
    if (l2 === 0) return sq(p, a);
    let t = ((p[0] - a[0]) * (b[0] - a[0]) + (p[1] - a[1]) * (b[1] - a[1])) / l2;
    t = Math.max(0, Math.min(1, t));
    return sq(p, [a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1])]);
  };
  const keep = new Uint8Array(points.length);
  keep[0] = keep[points.length - 1] = 1;
  const stack = [[0, points.length - 1]];
  const tol2 = tol * tol;
  while (stack.length) {
    const [s, e] = stack.pop();
    let max = 0;
    let idx = -1;
    for (let i = s + 1; i < e; i++) {
      const d = segDist(points[i], points[s], points[e]);
      if (d > max) {
        max = d;
        idx = i;
      }
    }
    if (max > tol2 && idx > 0) {
      keep[idx] = 1;
      stack.push([s, idx], [idx, e]);
    }
  }
  return points.filter((_, i) => keep[i]);
}

const r3 = (n) => Math.round(n * 1000) / 1000;
const r2 = (n) => Math.round(n * 100) / 100;

// deterministic RNG
function mulberry32(a) {
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const DISTRICT_NAME = {
  Barisal: "Barishal",
  Bogra: "Bogura",
  Brahamanbaria: "Brahmanbaria",
  Chittagong: "Chattogram",
  Comilla: "Cumilla",
  Jessore: "Jashore",
  Jhalokati: "Jhalokathi",
  Maulvibazar: "Moulvibazar",
  Nawabganj: "Chapai Nawabganj",
  Netrakona: "Netrokona",
};
const DIVISION_NAME = { Chittagong: "Chattogram", Rajshani: "Rajshahi", Barisal: "Barishal" };

// Bangla names for the districts the story touches
const BANGLA = {
  Dhaka: "ঢাকা",
  Gazipur: "গাজীপুর",
  Narayanganj: "নারায়ণগঞ্জ",
  Narsingdi: "নরসিংদী",
  Mymensingh: "ময়মনসিংহ",
  Chattogram: "চট্টগ্রাম",
  Cumilla: "কুমিল্লা",
  Munshiganj: "মুন্সিগঞ্জ",
  Manikganj: "মানিকগঞ্জ",
  Tangail: "টাঙ্গাইল",
};

// named places used by the story (lat, lon)
const PLACES = {
  dhaka: { name: "Dhaka", bn: "ঢাকা", lat: 23.8103, lon: 90.4125 },
  gazipur: { name: "Gazipur", bn: "গাজীপুর", lat: 24.0023, lon: 90.4264 },
  po4471: { name: "Konabari · PO#4471", bn: "কোনাবাড়ি · PO#4471", lat: 24.0436, lon: 90.3367 },
  ashulia: { name: "Ashulia", bn: "আশুলিয়া", lat: 23.9078, lon: 90.2735 },
  savar: { name: "Savar · subcontractor", bn: "সাভার · সাবকন্ট্রাক্টর", lat: 23.8583, lon: 90.2667 },
  narayanganj: { name: "Narayanganj", bn: "নারায়ণগঞ্জ", lat: 23.6238, lon: 90.5 },
  chattogram: { name: "Chattogram port", bn: "চট্টগ্রাম বন্দর", lat: 22.3086, lon: 91.8003 },
  mymensingh: { name: "Mymensingh", bn: "ময়মনসিংহ", lat: 24.7471, lon: 90.4203 },
};

// illustrative factory dots per district (industrial belts, not real locations)
const FACTORY_WEIGHTS = {
  Gazipur: 170,
  Dhaka: 170,
  Narayanganj: 110,
  Chattogram: 95,
  Narsingdi: 30,
  Mymensingh: 25,
  Cumilla: 14,
  Munshiganj: 10,
  Manikganj: 8,
  Tangail: 8,
};

async function main() {
  const [adm1, adm2, land] = await Promise.all([load("adm1"), load("adm2"), load("land")]);
  adm1.features.forEach(fixWinding);
  adm2.features.forEach(fixWinding);
  land.features.forEach(fixWinding);

  // flat map projection: Bangladesh fits a 10 x 13 box centred on 0
  const projection = geoMercator().fitExtent(
    [
      [-5, -6.5],
      [5, 6.5],
    ],
    adm2,
  );
  const project = (lon, lat) => {
    const [x, y] = projection([lon, lat]);
    return [r3(x), r3(y)];
  };

  // ADM1 (Wikimedia 2015) and ADM2 (OCHA 2020) borders differ slightly, so fall back to the nearest division
  const divisionCentroids = adm1.features.map((d) => [d, geoCentroid(d)]);
  const divisionOf = (f) => {
    const c = geoCentroid(f);
    let hit = adm1.features.find((d) => geoContains(d, c));
    if (!hit) {
      hit = divisionCentroids.reduce((best, cur) =>
        (cur[1][0] - c[0]) ** 2 + (cur[1][1] - c[1]) ** 2 < (best[1][0] - c[0]) ** 2 + (best[1][1] - c[1]) ** 2 ? cur : best,
      )[0];
    }
    const raw = hit.properties.shapeName;
    return DIVISION_NAME[raw] ?? raw;
  };

  const districts = adm2.features.map((f, id) => {
    const raw = f.properties.shapeName;
    const name = DISTRICT_NAME[raw] ?? raw;
    const g = f.geometry;
    const polys = (g.type === "MultiPolygon" ? g.coordinates : [g.coordinates])
      .map((poly) =>
        poly
          .map((ring) => simplify(ring.map(([lon, lat]) => project(lon, lat)), 0.012))
          .filter((ring) => ring.length >= 4),
      )
      .filter((poly) => poly.length > 0);
    const [clon, clat] = geoCentroid(f);
    return {
      id,
      name,
      bn: BANGLA[name] ?? null,
      division: divisionOf(f),
      centroid: project(clon, clat),
      polys,
    };
  });

  // factory dots: rejection-sample inside each weighted district
  const rand = mulberry32(4471);
  const factories = [];
  for (const [name, count] of Object.entries(FACTORY_WEIGHTS)) {
    const idx = districts.findIndex((d) => d.name === name);
    const feature = adm2.features[idx];
    const [[minLon, minLat], [maxLon, maxLat]] = geoBounds(feature);
    let placed = 0;
    let guard = 0;
    while (placed < count && guard++ < count * 400) {
      // bias toward the district's urban core (centroid) for a believable cluster
      const [clon, clat] = geoCentroid(feature);
      const spread = 0.55;
      const lon = clon + (rand() - 0.5) * (maxLon - minLon) * spread + (rand() - 0.5) * 0.08;
      const lat = clat + (rand() - 0.5) * (maxLat - minLat) * spread + (rand() - 0.5) * 0.08;
      if (lon < minLon || lon > maxLon || lat < minLat || lat > maxLat) continue;
      if (!geoContains(feature, [lon, lat])) continue;
      const [x, z] = project(lon, lat);
      factories.push([x, z, idx]);
      placed++;
    }
  }

  const places = Object.fromEntries(
    Object.entries(PLACES).map(([k, p]) => {
      const [x, z] = project(p.lon, p.lat);
      return [k, { ...p, x, z }];
    }),
  );

  const bdMap = {
    meta: {
      note: "Districts: geoBoundaries ADM2 (BBS / OCHA ROAP 2020, CC BY 3.0 IGO). Factory dots are illustrative.",
      extent: [-5, -6.5, 5, 6.5],
    },
    districts,
    places,
    factories,
  };

  // globe: Fibonacci-sphere sample, keep points on land
  const N = 42000;
  const golden = Math.PI * (3 - Math.sqrt(5));
  const landDots = [];
  for (let i = 0; i < N; i++) {
    const y = 1 - (i / (N - 1)) * 2;
    const theta = golden * i;
    const lat = (Math.asin(y) * 180) / Math.PI;
    const lon = ((((theta * 180) / Math.PI) % 360) + 540) % 360 - 180;
    if (land.features.some((f) => geoContains(f, [lon, lat]))) landDots.push(r2(lat), r2(lon));
  }

  // Bangladesh outline for the globe (coarser)
  const bdRings = [];
  for (const f of adm1.features) {
    const g = f.geometry;
    for (const poly of g.type === "MultiPolygon" ? g.coordinates : [g.coordinates]) {
      const ring = poly[0];
      if (ring.length < 8) continue;
      const simp = simplify(ring, 0.03);
      bdRings.push(simp.map(([lon, lat]) => [r2(lat), r2(lon)]));
    }
  }

  await fs.mkdir(OUT, { recursive: true });
  await fs.writeFile(path.join(OUT, "bd-map.json"), JSON.stringify(bdMap));
  await fs.writeFile(path.join(OUT, "globe.json"), JSON.stringify({ landDots, bdRings }));

  const pts = districts.reduce((s, d) => s + d.polys.flat().reduce((a, r) => a + r.length, 0), 0);
  console.log(
    `districts ${districts.length} · vertices ${pts} · factories ${factories.length} · land dots ${landDots.length / 2} · bd rings ${bdRings.length}`,
  );
  console.log(
    "divisions:",
    [...new Set(districts.map((d) => d.division))].join(", "),
    "| Gazipur→",
    districts.find((d) => d.name === "Gazipur")?.division,
  );
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});

"use client";

// Loaded lazily (next/dynamic, ssr:false) only when the map section nears the viewport.
// Budget: 1 Points (globe), 64 extruded districts, 1 InstancedMesh (640 factories), a few rings/lines.
// No pointer parallax and no hover-driven geometry changes — the camera only moves on story steps.

import { Canvas, useFrame, useThree, type ThreeEvent } from "@react-three/fiber";
import { Html, Line, QuadraticBezierLine } from "@react-three/drei";
import { useEffect, useMemo, useRef, useState, type MutableRefObject, type ReactNode } from "react";
import * as THREE from "three";
import bdRaw from "@/data/bd-map.json";
import globeRaw from "@/data/globe.json";
import type { Lang } from "@/content/copy";
import { GAS_SEVERITY, type Layers, type Mode } from "./story";

type District = {
  id: number;
  name: string;
  bn: string | null;
  division: string;
  centroid: [number, number];
  polys: [number, number][][][];
};
type Place = { name: string; bn: string; lat: number; lon: number; x: number; z: number };
const BD = bdRaw as unknown as { districts: District[]; places: Record<string, Place>; factories: [number, number, number][] };
const GLOBE = globeRaw as unknown as { landDots: number[]; bdRings: [number, number][][] };

const R = 2.2; // globe radius
const S = 0.4; // flat map scale (map units → world)
const CTG = { lat: 22.31, lon: 91.8 };
const BUYERS = [
  { lat: 53.55, lon: 9.99 },
  { lat: 51.92, lon: 4.48 },
  { lat: 51.96, lon: 1.35 },
  { lat: 41.39, lon: 2.17 },
  { lat: 40.71, lon: -74.0 },
  { lat: 34.05, lon: -118.24 },
  { lat: 43.65, lon: -79.38 },
  { lat: 35.68, lon: 139.69 },
];

const byName = (n: string) => BD.districts.findIndex((d) => d.name === n);
const FACTORY_COUNT = (() => {
  const c = new Array(BD.districts.length).fill(0);
  BD.factories.forEach(([, , d]) => c[d]++);
  return c as number[];
})();
const MAX_COUNT = Math.max(...FACTORY_COUNT);

/** illustrative "orders at risk" per district, derived from factory count × gas severity */
export function ordersAtRisk(name: string, id: number) {
  const sev = GAS_SEVERITY[name] ?? 0;
  const risk = Math.round(FACTORY_COUNT[id] * sev * 0.09);
  return { risk, fixes: Math.max(0, risk - Math.ceil(risk * 0.25)) };
}

function ll(lat: number, lon: number, r: number) {
  const phi = ((90 - lat) * Math.PI) / 180;
  const theta = ((lon + 180) * Math.PI) / 180;
  return new THREE.Vector3(-r * Math.sin(phi) * Math.cos(theta), r * Math.cos(phi), r * Math.sin(phi) * Math.sin(theta));
}

const damp = (a: number, b: number, l: number, dt: number) => a + (b - a) * (1 - Math.exp(-l * dt));
const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const easeOutCubic = (x: number) => 1 - (1 - x) ** 3;
const easeInOutCubic = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - (-2 * x + 2) ** 3 / 2);

function dotTexture() {
  const c = document.createElement("canvas");
  c.width = c.height = 64;
  const g = c.getContext("2d")!;
  const grd = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  grd.addColorStop(0, "rgba(255,255,255,1)");
  grd.addColorStop(0.45, "rgba(255,255,255,0.9)");
  grd.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = grd;
  g.fillRect(0, 0, 64, 64);
  return new THREE.CanvasTexture(c);
}

/** factory silhouette: sawtooth roof + chimney, extruded */
function factoryGeometry() {
  const pts: [number, number][] = [
    [0, 0], [1, 0], [1, 0.55], [0.78, 0.82], [0.78, 0.55], [0.56, 0.82], [0.56, 0.55], [0.34, 0.82], [0.34, 0.55],
    [0.22, 0.55], [0.22, 1.2], [0.1, 1.2], [0.1, 0.55], [0, 0.55],
  ];
  const shape = new THREE.Shape(pts.map(([x, y]) => new THREE.Vector2(x, y)));
  const g = new THREE.ExtrudeGeometry(shape, { depth: 0.55, bevelEnabled: false });
  g.translate(-0.5, 0, -0.275);
  return g;
}

type Vis = { globe: number; map: number; mapStart: number; stepStart: number; lastStep: number; wobble: number };

/** district heights (map units). Deterministic — hover never changes geometry. */
function heightFor(i: number, step: number, layers: Layers) {
  const d = BD.districts[i];
  let h = 0.22 + (FACTORY_COUNT[i] / MAX_COUNT) * 0.6;
  if (step >= 2 && layers.gas && GAS_SEVERITY[d.name]) h += 0.12 * GAS_SEVERITY[d.name];
  return h;
}

/* ------------------------------------------------------------------ director: visibility + eased camera */
function Director({ step, mode, focus, vis }: { step: number; mode: Mode; focus: number | null; vis: MutableRefObject<Vis> }) {
  const camera = useThree((s) => s.camera);
  const cur = useRef({ pos: new THREE.Vector3(0, 1, 8.8), look: new THREE.Vector3() });
  const tw = useRef({
    fromPos: new THREE.Vector3(0, 1, 8.8),
    fromLook: new THREE.Vector3(),
    toPos: new THREE.Vector3(0, 1, 8.8),
    toLook: new THREE.Vector3(),
    start: 0,
    dur: 1,
  });
  const tPos = useMemo(() => new THREE.Vector3(), []);
  const tLook = useMemo(() => new THREE.Vector3(), []);

  useFrame((state, dtRaw) => {
    const dt = Math.min(dtRaw, 0.05);
    const now = state.clock.elapsedTime;
    const v = vis.current;
    if (v.lastStep !== step) {
      v.lastStep = step;
      v.stepStart = now;
    }
    const t = now - v.stepStart;
    const diving = step === 1 && t < 0.95;

    const gT = step === 0 || diving ? 1 : 0;
    const mT = step === 0 || (step === 1 && t < 0.7) ? 0 : 1;
    if (mT === 1 && v.mapStart < 0) v.mapStart = now;
    if (mT === 0) v.mapStart = -1;
    v.globe = damp(v.globe, gT, 3, dt);
    v.map = damp(v.map, mT, 3, dt);
    v.wobble = damp(v.wobble, step === 0 ? 1 : 0, 1.5, dt);

    // camera target for this beat
    const P = BD.places;
    let dur = 1.5;
    if (step === 0) {
      tPos.set(0, 1.0, 8.8);
      tLook.set(0, 0, 0);
    } else if (diving) {
      tPos.set(0, 0.45, 3.4);
      tLook.set(0, 0.2, 0);
      dur = 0.95;
    } else if (focus !== null) {
      const [x, z] = BD.districts[focus].centroid;
      tLook.set(x * S, 0.15, z * S);
      tPos.copy(tLook).add(new THREE.Vector3(0.2, 1.8, 2.0));
    } else if (step === 1 || step === 2) {
      const d = P.dhaka;
      tLook.set(d.x * S, 0.12, d.z * S + 0.15);
      tPos.copy(tLook).add(new THREE.Vector3(step === 1 ? 0.55 : -0.55, 2.6, 2.7));
      dur = 1.7;
    } else if (step === 3) {
      const a = P.po4471;
      tLook.set(a.x * S, 0.25, a.z * S);
      tPos.copy(tLook).add(new THREE.Vector3(0.45, 1.15, 1.35));
    } else {
      const a = P.po4471;
      const b = P.savar;
      tLook.set(((a.x + b.x) / 2) * S, 0.2, ((a.z + b.z) / 2) * S);
      tPos.copy(tLook).add(new THREE.Vector3(-0.4, 1.5, 1.7));
    }
    if (mode === "2d" && step > 0 && !diving) tPos.set(tLook.x, tLook.y + tPos.distanceTo(tLook) * 1.2, tLook.z + 0.001);
    const aspect = state.size.width / Math.max(1, state.size.height);
    if (aspect < 1.25) tPos.sub(tLook).multiplyScalar(Math.min(1.9, 1.25 / aspect)).add(tLook);

    // retarget → start a new eased glide from wherever the camera is now
    const T = tw.current;
    if (T.toPos.distanceToSquared(tPos) > 1e-6 || T.toLook.distanceToSquared(tLook) > 1e-6) {
      T.fromPos.copy(cur.current.pos);
      T.fromLook.copy(cur.current.look);
      T.toPos.copy(tPos);
      T.toLook.copy(tLook);
      T.start = now;
      T.dur = dur;
    }
    const k = easeInOutCubic(clamp01((now - T.start) / T.dur));
    cur.current.pos.lerpVectors(T.fromPos, T.toPos, k);
    cur.current.look.lerpVectors(T.fromLook, T.toLook, k);
    camera.position.copy(cur.current.pos);
    camera.lookAt(cur.current.look);
  });
  return null;
}

/* ------------------------------------------------------------------ hologram globe */
function Globe({ vis }: { vis: MutableRefObject<Vis> }) {
  const group = useRef<THREE.Group>(null);
  const tex = useMemo(() => dotTexture(), []);

  const { dots, dotsMat, occMat, atmoMat, bdLines, lineMat, arcs } = useMemo(() => {
    const n = GLOBE.landDots.length / 2;
    const pos = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) {
      const v = ll(GLOBE.landDots[i * 2], GLOBE.landDots[i * 2 + 1], R * 1.004);
      pos[i * 3] = v.x;
      pos[i * 3 + 1] = v.y;
      pos[i * 3 + 2] = v.z;
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    const dm = new THREE.PointsMaterial({ size: 0.036, map: tex, color: "#7fdcff", transparent: true, depthWrite: false, sizeAttenuation: true });
    const om = new THREE.MeshBasicMaterial({ color: "#071c30", transparent: true });
    const am = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: { uOpacity: { value: 1 }, uColor: { value: new THREE.Color("#3aa8ff") } },
      vertexShader: `varying vec3 vN; varying vec3 vV;
        void main(){ vec4 mv = modelViewMatrix * vec4(position,1.0); vN = normalize(normalMatrix*normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix*mv; }`,
      fragmentShader: `uniform float uOpacity; uniform vec3 uColor; varying vec3 vN; varying vec3 vV;
        void main(){ float f = pow(1.0 - abs(dot(vN, vV)), 4.0); gl_FragColor = vec4(uColor, f*uOpacity*0.75); }`,
    });
    const lm = new THREE.LineBasicMaterial({ color: "#eaf9ff", transparent: true });
    const lines = GLOBE.bdRings.map((ring) => {
      const geo = new THREE.BufferGeometry().setFromPoints(ring.map(([lat, lon]) => ll(lat, lon, R * 1.008)));
      return new THREE.LineLoop(geo, lm);
    });
    const a0 = ll(CTG.lat, CTG.lon, 1);
    const arcPts = BUYERS.map((b) => {
      const a1 = ll(b.lat, b.lon, 1);
      const ang = a0.angleTo(a1);
      const pts: THREE.Vector3[] = [];
      for (let i = 0; i <= 48; i++) {
        const t = i / 48;
        const v = new THREE.Vector3().copy(a0).lerp(a1, t).normalize();
        v.multiplyScalar(R * (1.01 + Math.sin(Math.PI * t) * Math.min(0.1 * ang, 0.24)));
        pts.push(v);
      }
      return pts;
    });
    return { dots: g, dotsMat: dm, occMat: om, atmoMat: am, bdLines: lines, lineMat: lm, arcs: arcPts };
  }, [tex]);

  // Bangladesh faces the camera, north up: yaw about Y, then tilt about X
  const baseQ = useMemo(() => {
    const v = ll(23.7, 90.4, 1);
    const qy = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), -Math.atan2(v.x, v.z));
    const qx = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), ((23.7 - 8) * Math.PI) / 180);
    return qx.multiply(qy);
  }, []);
  const yaw = useMemo(() => new THREE.Quaternion(), []);
  const up = useMemo(() => new THREE.Vector3(0, 1, 0), []);
  const arcRefs = useRef<any[]>([]);

  useFrame((state, dt) => {
    const o = vis.current.globe;
    if (!group.current) return;
    group.current.visible = o > 0.01;
    if (!group.current.visible) return;
    yaw.setFromAxisAngle(up, Math.sin(state.clock.elapsedTime * 0.16) * 0.3 * vis.current.wobble);
    group.current.quaternion.copy(yaw).multiply(baseQ);
    group.current.scale.setScalar(1 + (1 - o) * 0.35);
    dotsMat.opacity = o * 0.95;
    occMat.opacity = o;
    atmoMat.uniforms.uOpacity.value = o;
    lineMat.opacity = o;
    arcRefs.current.forEach((l) => {
      if (!l) return;
      l.material.dashOffset -= dt * 0.5;
      l.material.opacity = o * 0.9;
    });
  });

  return (
    <group ref={group}>
      <mesh material={occMat} renderOrder={0}>
        <sphereGeometry args={[R, 48, 48]} />
      </mesh>
      <points geometry={dots} material={dotsMat} renderOrder={2} />
      <mesh material={atmoMat} scale={1.05} renderOrder={3}>
        <sphereGeometry args={[R, 48, 48]} />
      </mesh>
      {bdLines.map((l, i) => (
        <primitive key={i} object={l} renderOrder={4} />
      ))}
      {arcs.map((pts, i) => (
        <Line
          key={i}
          ref={(el) => {
            arcRefs.current[i] = el;
          }}
          points={pts}
          color={i === 0 ? "#ffd27a" : "#7fd8ff"}
          lineWidth={i === 0 ? 2 : 1.2}
          renderOrder={3}
          dashed
          dashSize={0.12}
          gapSize={0.08}
          transparent
        />
      ))}
    </group>
  );
}

/* ------------------------------------------------------------------ Bangladesh: extruded districts */
const BASE = new THREE.Color("#123f63");
const DENSE = new THREE.Color("#2a8fd0");
const RISK = new THREE.Color("#ff4d4f");
const DIM = new THREE.Color("#0b2236");
const HOVER = new THREE.Color("#7fd8ff");
const SIDE = new THREE.Color("#0b2a46");
const SIDE_RISK = new THREE.Color("#5a1218");

function Districts({
  vis,
  step,
  layers,
  focus,
  heights,
  lang,
  onFocus,
}: {
  vis: MutableRefObject<Vis>;
  step: number;
  layers: Layers;
  focus: number | null;
  heights: MutableRefObject<Float32Array>;
  lang: Lang;
  onFocus: (id: number | null) => void;
}) {
  const [hovered, setHovered] = useState<number | null>(null);
  const meshes = useRef<(THREE.Mesh | null)[]>([]);
  const dhaka = BD.places.dhaka;

  const items = useMemo(
    () =>
      BD.districts.map((d) => {
        const shapes = d.polys.map((poly) => {
          const shape = new THREE.Shape(poly[0].map(([x, y]) => new THREE.Vector2(x, -y)));
          poly.slice(1).forEach((hole) => shape.holes.push(new THREE.Path(hole.map(([x, y]) => new THREE.Vector2(x, -y)))));
          return shape;
        });
        const geo = new THREE.ExtrudeGeometry(shapes, { depth: 1, bevelEnabled: false });
        geo.rotateX(-Math.PI / 2);
        const cap = new THREE.MeshStandardMaterial({ color: BASE.clone(), emissive: new THREE.Color("#0a3a66"), emissiveIntensity: 0.6, roughness: 0.35, metalness: 0.1, transparent: true });
        const side = new THREE.MeshStandardMaterial({ color: SIDE.clone(), emissive: new THREE.Color("#1b6fa8"), emissiveIntensity: 0.35, roughness: 0.6, transparent: true });
        const edgePts: number[] = [];
        d.polys.forEach((poly) =>
          poly.forEach((ring) => {
            for (let i = 0; i < ring.length; i++) {
              const a = ring[i];
              const b = ring[(i + 1) % ring.length];
              edgePts.push(a[0], 1.002, a[1], b[0], 1.002, b[1]);
            }
          }),
        );
        const edgeGeo = new THREE.BufferGeometry();
        edgeGeo.setAttribute("position", new THREE.Float32BufferAttribute(edgePts, 3));
        const dist = Math.hypot(d.centroid[0] - dhaka.x, d.centroid[1] - dhaka.z);
        return { geo, cap, side, edgeGeo, delay: dist * 0.05 };
      }),
    [dhaka.x, dhaka.z],
  );
  const edgeMat = useMemo(() => new THREE.LineBasicMaterial({ color: "#7fd8ff", transparent: true, opacity: 0.5 }), []);
  const tmp = useMemo(() => new THREE.Color(), []);
  const riskEmissive = useMemo(() => new THREE.Color("#7a1a20"), []);
  const baseEmissive = useMemo(() => new THREE.Color("#1b6fa8"), []);

  useFrame((state, dtRaw) => {
    const dt = Math.min(dtRaw, 0.05);
    const o = vis.current.map;
    const rise = vis.current.mapStart < 0 ? 0 : state.clock.elapsedTime - vis.current.mapStart;
    const ck = 1 - Math.exp(-4 * dt);
    edgeMat.opacity = 0.55 * o;
    items.forEach((it, i) => {
      const m = meshes.current[i];
      if (!m) return;
      const d = BD.districts[i];
      const p = clamp01((rise - it.delay) / 0.9);
      const target = heightFor(i, step, layers);
      heights.current[i] = p < 1 ? Math.max(0.001, target * easeOutCubic(p)) : damp(heights.current[i], target, 3.5, dt);
      m.scale.y = Math.max(0.001, heights.current[i]);

      tmp.copy(BASE).lerp(DENSE, FACTORY_COUNT[i] / MAX_COUNT);
      if (d.division !== "Dhaka" && d.name !== "Chattogram" && focus === null) tmp.lerp(DIM, 0.4);
      const sev = step >= 2 && layers.gas ? GAS_SEVERITY[d.name] ?? 0 : 0;
      if (sev) tmp.lerp(RISK, 0.6 + 0.3 * sev);
      if (hovered === i || focus === i) tmp.lerp(HOVER, 0.4);
      it.cap.color.lerp(tmp, ck);
      it.side.color.lerp(sev ? SIDE_RISK : SIDE, ck);
      it.side.emissive.lerp(sev ? riskEmissive : baseEmissive, ck);
      it.cap.opacity = o;
      it.side.opacity = o * 0.95;
    });
  });

  const hoverD = hovered !== null ? BD.districts[hovered] : null;
  const orders = hoverD ? ordersAtRisk(hoverD.name, hoverD.id) : null;
  const gasOn = step >= 2 && layers.gas;

  return (
    <group>
      {items.map((it, i) => (
        <mesh
          key={i}
          ref={(el) => {
            meshes.current[i] = el;
          }}
          geometry={it.geo}
          material={[it.cap, it.side]}
          onPointerOver={(e: ThreeEvent<PointerEvent>) => {
            e.stopPropagation();
            if (vis.current.map < 0.6) return;
            setHovered(i);
            document.body.style.cursor = "pointer";
          }}
          onPointerOut={() => {
            setHovered((h) => (h === i ? null : h));
            document.body.style.cursor = "";
          }}
          onClick={(e: ThreeEvent<MouseEvent>) => {
            e.stopPropagation();
            if (vis.current.map < 0.6) return;
            onFocus(focus === i ? null : i);
          }}
        >
          <lineSegments geometry={it.edgeGeo} material={edgeMat} />
        </mesh>
      ))}

      {hoverD && orders && (
        <Html position={[hoverD.centroid[0], heightFor(hoverD.id, step, layers) + 0.35, hoverD.centroid[1]]} center zIndexRange={[30, 0]} style={{ pointerEvents: "none" }}>
          <div className="w-max rounded-[12px] bg-[#04111d]/95 px-3.5 py-2.5 text-[12.5px] leading-relaxed text-[#cfefff] ring-1 ring-[#5ec8ff]/40">
            <div className="font-hand text-[22px] leading-none text-white">{lang === "bn" && hoverD.bn ? hoverD.bn : hoverD.name.toLowerCase()}</div>
            <div>
              {lang === "bn" ? "ফ্যাক্টরি" : "factories"} ≈ {FACTORY_COUNT[hoverD.id]}
            </div>
            {gasOn && orders.risk > 0 ? (
              <>
                <div className="text-[#ff8a8f]">
                  {lang === "bn" ? "ঝুঁকিতে অর্ডার" : "orders at risk"}: {orders.risk}
                </div>
                <div className="text-[#7ef0bb]">
                  {lang === "bn" ? "সমাধান প্রস্তুত" : "fixes ready"}: {orders.fixes}
                </div>
              </>
            ) : (
              <div className="text-[#7ef0bb]">{lang === "bn" ? "সব অর্ডার সময়মতো" : "all orders on time"}</div>
            )}
          </div>
        </Html>
      )}
    </group>
  );
}

/* ------------------------------------------------------------------ factories (instanced buildings) */
const AMBER = new THREE.Color("#ffcf6b");
const OFF = new THREE.Color("#4b5661"); // gas cut → lights off
// show every 2nd factory: reads as buildings, not noise
const FACT = BD.factories.filter((_, i) => i % 2 === 0);

function Factories({ vis, step, layers, heights }: { vis: MutableRefObject<Vis>; step: number; layers: Layers; heights: MutableRefObject<Float32Array> }) {
  const geo = useMemo(() => factoryGeometry(), []);
  const mat = useMemo(() => new THREE.MeshStandardMaterial({ color: "#ffffff", roughness: 0.45, metalness: 0.1, emissive: new THREE.Color("#2a1c00"), emissiveIntensity: 0.4 }), []);
  const mesh = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const yaw = useMemo(() => FACT.map((_, i) => (i * 2.399) % (Math.PI * 2)), []);
  const shown = useRef(0);

  useEffect(() => {
    const m = mesh.current;
    if (!m) return;
    FACT.forEach(([, , d], i) => {
      const sev = step >= 2 && layers.gas ? GAS_SEVERITY[BD.districts[d].name] ?? 0 : 0;
      m.setColorAt(i, sev > 0.7 ? OFF : AMBER);
    });
    if (m.instanceColor) m.instanceColor.needsUpdate = true;
  }, [step, layers.gas]);

  useFrame((_, dtRaw) => {
    const m = mesh.current;
    if (!m) return;
    const dt = Math.min(dtRaw, 0.05);
    const on = step >= 1 && layers.factories ? 1 : 0;
    shown.current = damp(shown.current, on * vis.current.map, 3.5, dt);
    m.visible = shown.current > 0.01;
    if (!m.visible) return;
    const sc = 0.08 * shown.current;
    FACT.forEach(([x, z, d], i) => {
      dummy.position.set(x, heights.current[d], z);
      dummy.rotation.set(0, yaw[i], 0);
      dummy.scale.setScalar(sc);
      dummy.updateMatrix();
      m.setMatrixAt(i, dummy.matrix);
    });
    m.instanceMatrix.needsUpdate = true;
  });
  return <instancedMesh ref={mesh} args={[geo, mat, FACT.length]} frustumCulled={false} />;
}

/** a single hero factory (PO#4471, the Savar dye house) */
function HeroFactory({ position, color, scale = 0.24 }: { position: [number, number, number]; color: string; scale?: number }) {
  const geo = useMemo(() => factoryGeometry(), []);
  const mat = useMemo(() => new THREE.MeshStandardMaterial({ color, roughness: 0.4, emissive: new THREE.Color(color), emissiveIntensity: 0.35 }), [color]);
  const ref = useRef<THREE.Mesh>(null);
  const s = useRef(0);
  useFrame((_, dt) => {
    s.current = damp(s.current, scale, 5, Math.min(dt, 0.05));
    ref.current?.scale.setScalar(s.current);
  });
  return <mesh ref={ref} geometry={geo} material={mat} position={position} rotation-y={-0.5} />;
}

function Pulse({ position, color, speed = 1, size = 0.5 }: { position: [number, number, number]; color: string; speed?: number; size?: number }) {
  const ref = useRef<THREE.Mesh>(null);
  const mat = useMemo(() => new THREE.MeshBasicMaterial({ color, transparent: true, side: THREE.DoubleSide, depthWrite: false }), [color]);
  useFrame((state) => {
    if (!ref.current) return;
    const p = (state.clock.elapsedTime * speed) % 1;
    ref.current.scale.setScalar(0.2 + p * size * 4);
    mat.opacity = (1 - p) * 0.85;
  });
  return (
    <mesh ref={ref} position={position} rotation-x={-Math.PI / 2} material={mat}>
      <ringGeometry args={[0.16, 0.22, 48]} />
    </mesh>
  );
}

/** marker-pen annotation with a hand-drawn underline */
function Label({ position, children, tone = "info" }: { position: [number, number, number]; children: ReactNode; tone?: "info" | "risk" | "ok" | "warn" }) {
  const color = { info: "text-[#d6f1ff]", risk: "text-[#ff8a8f]", ok: "text-[#7ef0bb]", warn: "text-[#ffc35a]" }[tone];
  return (
    <Html position={position} center zIndexRange={[20, 0]} style={{ pointerEvents: "none" }}>
      <div className={`w-max -translate-y-5 font-hand text-[19px] leading-none [text-shadow:0_1px_3px_rgba(0,0,0,0.9)] sm:text-[22px] ${color}`}>
        {children}
        <svg viewBox="0 0 100 8" preserveAspectRatio="none" className="mt-0.5 h-[6px] w-full" aria-hidden>
          <path d="M2 5 C 22 2, 48 7.5, 98 3" stroke="currentColor" strokeWidth="2.2" fill="none" strokeLinecap="round" opacity="0.85" />
        </svg>
      </div>
    </Html>
  );
}

/** illustrative at-risk orders in other gas-hit factories */
const OTHER_RISK = (() => {
  const pick = (name: string, n: number) => {
    const d = byName(name);
    return BD.factories.filter(([, , di]) => di === d).slice(0, n);
  };
  return [...pick("Narayanganj", 2), ...pick("Dhaka", 1), ...pick("Narsingdi", 1)];
})();

function Story({ step, layers, lang, approved }: { step: number; layers: Layers; lang: Lang; approved: boolean }) {
  const P = BD.places;
  const gz = byName("Gazipur");
  const dh = byName("Dhaka");
  const top = (d: number) => heightFor(d, step, layers) + 0.02;
  const name = (k: string) => (lang === "bn" ? P[k].bn : P[k].name);
  const fix = useRef<any>(null);
  useFrame((_, dt) => {
    if (fix.current) fix.current.material.dashOffset -= Math.min(dt, 0.05) * 1.1;
  });

  const po: [number, number, number] = [P.po4471.x, top(gz), P.po4471.z];
  const sv: [number, number, number] = [P.savar.x, top(dh), P.savar.z];
  const bn = lang === "bn";

  return (
    <group>
      {(step === 1 || step === 2) && (
        <>
          <Label position={[P.gazipur.x, top(gz) + 0.25, P.gazipur.z - 0.35]}>{name("gazipur")}</Label>
          <Label position={[P.ashulia.x - 0.45, top(dh) + 0.15, P.ashulia.z]}>{name("ashulia")}</Label>
          <Label position={[P.narayanganj.x + 0.3, top(byName("Narayanganj")) + 0.15, P.narayanganj.z + 0.2]}>{name("narayanganj")}</Label>
        </>
      )}
      {step === 2 && layers.gas && (
        <Label position={[P.gazipur.x + 0.2, top(gz) + 0.75, P.gazipur.z - 0.2]} tone="risk">
          {bn ? "গ্যাস ▼ · ডাইং বন্ধ" : "gas ▼ · dyeing stopped"}
        </Label>
      )}
      {step >= 2 && layers.unrest && (
        <>
          <Pulse position={[P.ashulia.x, top(dh), P.ashulia.z]} color="#f5a524" speed={0.7} />
          {step === 2 && (
            <Label position={[P.ashulia.x - 0.2, top(dh) + 0.55, P.ashulia.z + 0.35]} tone="warn">
              {bn ? "শ্রমিক অসন্তোষ · ১ নভে" : "unrest · 1 Nov"}
            </Label>
          )}
        </>
      )}
      {step >= 3 && layers.orders &&
        OTHER_RISK.map(([x, z, d], i) => <Pulse key={i} position={[x, top(d), z]} color="#f5a524" speed={0.55 + i * 0.07} size={0.3} />)}
      {step >= 3 && (
        <>
          <HeroFactory position={po} color={step === 4 && approved ? "#19c37d" : "#ff5a5f"} />
          <Pulse position={po} color={step === 4 && approved ? "#19c37d" : "#ff5a5f"} speed={0.9} size={0.35} />
          <Label position={[po[0], po[1] + 0.5, po[2]]} tone={step === 4 ? (approved ? "ok" : "warn") : "risk"}>
            PO#4471 ·{" "}
            {step === 3 ? (bn ? "৭৮% দেরির ঝুঁকি" : "78% late") : approved ? (bn ? "✓ সময়মতো" : "✓ back on time") : bn ? "সমাধান প্রস্তুত" : "fix ready"}
          </Label>
        </>
      )}
      {step === 4 && (
        <>
          <HeroFactory position={sv} color="#19c37d" scale={0.2} />
          <QuadraticBezierLine
            ref={fix}
            start={[po[0], po[1] + 0.1, po[2]]}
            end={[sv[0], sv[1] + 0.1, sv[2]]}
            mid={[(po[0] + sv[0]) / 2 - 0.3, Math.max(po[1], sv[1]) + 1.3, (po[2] + sv[2]) / 2]}
            color="#19c37d"
            lineWidth={3.2}
            dashed
            dashSize={0.18}
            gapSize={0.1}
          />
          <Label position={[sv[0] - 0.1, sv[1] + 0.45, sv[2] + 0.2]} tone="ok">
            {bn ? "সাভার ডাই হাউস · গ্যাস আছে" : "Savar dye house · gas OK"}
          </Label>
        </>
      )}
    </group>
  );
}

function Floor({ vis }: { vis: MutableRefObject<Vis> }) {
  const tex = useMemo(() => {
    const c = document.createElement("canvas");
    c.width = c.height = 256;
    const g = c.getContext("2d")!;
    const grd = g.createRadialGradient(128, 128, 0, 128, 128, 128);
    grd.addColorStop(0, "rgba(40,140,220,0.35)");
    grd.addColorStop(0.5, "rgba(20,80,140,0.12)");
    grd.addColorStop(1, "rgba(0,0,0,0)");
    g.fillStyle = grd;
    g.fillRect(0, 0, 256, 256);
    return new THREE.CanvasTexture(c);
  }, []);
  const glow = useMemo(() => new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false }), [tex]);
  const grid = useMemo(() => {
    const g = new THREE.GridHelper(16, 40, "#1d4f78", "#123a5a");
    (g.material as THREE.Material).transparent = true;
    return g;
  }, []);
  useFrame(() => {
    const o = vis.current.map;
    glow.opacity = o;
    (grid.material as THREE.Material).opacity = 0.35 * o;
    grid.visible = o > 0.01;
  });
  return (
    <group position={[0, -0.01, 0]}>
      <mesh rotation-x={-Math.PI / 2} material={glow}>
        <planeGeometry args={[14, 14]} />
      </mesh>
      <primitive object={grid} position={[0, -0.005, 0]} />
    </group>
  );
}

function FlatMap(props: {
  vis: MutableRefObject<Vis>;
  step: number;
  layers: Layers;
  focus: number | null;
  lang: Lang;
  approved: boolean;
  onFocus: (id: number | null) => void;
}) {
  const group = useRef<THREE.Group>(null);
  const heights = useRef(new Float32Array(BD.districts.length).fill(0.001));
  useFrame(() => {
    const o = props.vis.current.map;
    if (!group.current) return;
    group.current.visible = o > 0.01;
    group.current.position.y = -0.4 * (1 - o);
  });
  return (
    <group ref={group} scale={S}>
      <Floor vis={props.vis} />
      <Districts vis={props.vis} step={props.step} layers={props.layers} focus={props.focus} heights={heights} lang={props.lang} onFocus={props.onFocus} />
      <Factories vis={props.vis} step={props.step} layers={props.layers} heights={heights} />
      {props.step >= 1 && <Story step={props.step} layers={props.layers} lang={props.lang} approved={props.approved} />}
    </group>
  );
}

/* ------------------------------------------------------------------ canvas */
export default function MapScene({
  step,
  mode,
  layers,
  focus,
  lang,
  approved,
  active,
  onFocus,
}: {
  step: number;
  mode: Mode;
  layers: Layers;
  focus: number | null;
  lang: Lang;
  approved: boolean;
  active: boolean;
  onFocus: (id: number | null) => void;
}) {
  const vis = useRef<Vis>({ globe: 1, map: 0, mapStart: -1, stepStart: 0, lastStep: -1, wobble: 1 });
  return (
    <Canvas
      dpr={[1, 1.6]}
      frameloop={active ? "always" : "never"}
      camera={{ position: [0, 1.0, 8.8], fov: 40, near: 0.05, far: 100 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      onPointerMissed={() => focus !== null && onFocus(null)}
    >
      <ambientLight intensity={0.7} />
      <directionalLight position={[3, 6, 4]} intensity={1.5} />
      <directionalLight position={[-4, 3, -2]} intensity={0.4} color="#5ec8ff" />
      <Director step={step} mode={mode} focus={focus} vis={vis} />
      <Globe vis={vis} />
      <FlatMap vis={vis} step={step} layers={layers} focus={focus} lang={lang} approved={approved} onFocus={onFocus} />
    </Canvas>
  );
}

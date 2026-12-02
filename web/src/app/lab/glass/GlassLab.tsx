"use client";

// Dev-only studio: renders one glass object per URL (?o=factory) so scripts/render-glass.mjs
// can photograph it. The landing page only ships the resulting images — no runtime 3D.

import { Canvas } from "@react-three/fiber";
import { Environment, Lightformer, MeshTransmissionMaterial, RoundedBox } from "@react-three/drei";
import { useEffect, useMemo, useState, type ReactNode } from "react";
import * as THREE from "three";

const BACKDROP = new THREE.Color("#141a17");

function Glass({ tint = "#ffffff" }: { tint?: string }) {
  return (
    <MeshTransmissionMaterial
      background={BACKDROP}
      samples={4}
      resolution={512}
      transmission={1}
      thickness={1.25}
      roughness={0.04}
      ior={1.55}
      chromaticAberration={0.9}
      anisotropy={0.25}
      distortion={0.15}
      distortionScale={0.4}
      temporalDistortion={0}
      clearcoat={1}
      clearcoatRoughness={0.03}
      iridescence={0.7}
      iridescenceIOR={1.3}
      iridescenceThicknessRange={[120, 680]}
      envMapIntensity={1.4}
      color="#ffffff"
      attenuationColor={tint}
      attenuationDistance={2.2}
    />
  );
}

const bevel = { bevelEnabled: true, bevelThickness: 0.07, bevelSize: 0.06, bevelSegments: 6, curveSegments: 32 };

function extrude(shape: THREE.Shape, depth: number) {
  const g = new THREE.ExtrudeGeometry(shape, { depth, ...bevel });
  g.center();
  return g;
}

function roundedRectShape(w: number, h: number, r: number) {
  const s = new THREE.Shape();
  s.moveTo(-w / 2 + r, -h / 2);
  s.lineTo(w / 2 - r, -h / 2);
  s.quadraticCurveTo(w / 2, -h / 2, w / 2, -h / 2 + r);
  s.lineTo(w / 2, h / 2 - r);
  s.quadraticCurveTo(w / 2, h / 2, w / 2 - r, h / 2);
  s.lineTo(-w / 2 + r, h / 2);
  s.quadraticCurveTo(-w / 2, h / 2, -w / 2, h / 2 - r);
  s.lineTo(-w / 2, -h / 2 + r);
  s.quadraticCurveTo(-w / 2, -h / 2, -w / 2 + r, -h / 2);
  return s;
}

function Factory() {
  const geo = useMemo(() => {
    const pts: [number, number][] = [
      [0, 0], [1, 0], [1, 0.55], [0.78, 0.82], [0.78, 0.55], [0.56, 0.82], [0.56, 0.55], [0.34, 0.82], [0.34, 0.55],
      [0.22, 0.55], [0.22, 1.2], [0.1, 1.2], [0.1, 0.55], [0, 0.55],
    ];
    return extrude(new THREE.Shape(pts.map(([x, y]) => new THREE.Vector2(x * 2.4, y * 2.4))), 1.1);
  }, []);
  return (
    <mesh geometry={geo} rotation={[0.18, -0.62, 0]}>
      <Glass tint="#bff5dc" />
    </mesh>
  );
}

function Container() {
  return (
    <group rotation={[0.32, -0.6, 0.05]}>
      <RoundedBox args={[2.9, 1.2, 1.2]} radius={0.09} smoothness={6}>
        <Glass tint="#ffd0c8" />
      </RoundedBox>
      {Array.from({ length: 11 }, (_, i) => (
        <RoundedBox key={i} args={[0.07, 1.02, 1.26]} radius={0.03} position={[-1.25 + i * 0.25, 0, 0]}>
          <Glass tint="#ffd0c8" />
        </RoundedBox>
      ))}
    </group>
  );
}

function Chat() {
  const geo = useMemo(() => {
    const s = roundedRectShape(2.4, 1.6, 0.5);
    const tail = new THREE.Shape();
    tail.moveTo(-0.9, -0.6);
    tail.lineTo(-1.2, -1.3);
    tail.lineTo(-0.3, -0.75);
    const g1 = new THREE.ExtrudeGeometry(s, { depth: 0.55, ...bevel });
    const g2 = new THREE.ExtrudeGeometry(tail, { depth: 0.55, ...bevel });
    const merged = mergeTwo(g1, g2);
    merged.center();
    return merged;
  }, []);
  return (
    <group rotation={[0.25, -0.5, 0.05]}>
      <mesh geometry={geo}>
        <Glass tint="#c8f7e0" />
      </mesh>
      {[-0.6, 0, 0.6].map((x) => (
        <mesh key={x} position={[x, 0.08, 0.5]}>
          <sphereGeometry args={[0.16, 32, 32]} />
          <Glass tint="#c8f7e0" />
        </mesh>
      ))}
    </group>
  );
}

function Sheet() {
  return (
    <group rotation={[0.28, -0.55, 0]}>
      <RoundedBox args={[2.1, 2.5, 0.32]} radius={0.12} smoothness={6}>
        <Glass tint="#cdeedd" />
      </RoundedBox>
      {[-0.55, 0, 0.55].map((y) => (
        <RoundedBox key={y} args={[1.8, 0.07, 0.12]} radius={0.03} position={[0, y, 0.2]}>
          <Glass tint="#cdeedd" />
        </RoundedBox>
      ))}
      {[-0.35, 0.35].map((x) => (
        <RoundedBox key={x} args={[0.07, 2.2, 0.12]} radius={0.03} position={[x, 0, 0.2]}>
          <Glass tint="#cdeedd" />
        </RoundedBox>
      ))}
    </group>
  );
}

function Gauge() {
  return (
    <group rotation={[0.35, -0.5, 0]}>
      <mesh>
        <torusGeometry args={[1.15, 0.16, 32, 96]} />
        <Glass tint="#ffd2cf" />
      </mesh>
      <mesh rotation-x={Math.PI / 2}>
        <cylinderGeometry args={[1.02, 1.02, 0.14, 96]} />
        <Glass tint="#ffd2cf" />
      </mesh>
      <mesh position={[-0.3, 0.32, 0.15]} rotation-z={0.75}>
        <boxGeometry args={[0.08, 0.95, 0.08]} />
        <Glass tint="#ff9a94" />
      </mesh>
      <mesh position={[0, 0, 0.15]}>
        <sphereGeometry args={[0.15, 32, 32]} />
        <Glass tint="#ff9a94" />
      </mesh>
    </group>
  );
}

function Shield() {
  const geo = useMemo(() => {
    const s = new THREE.Shape();
    s.moveTo(0, 1.3);
    s.bezierCurveTo(0.6, 1.05, 1.0, 1.0, 1.15, 0.95);
    s.bezierCurveTo(1.15, -0.2, 0.8, -0.95, 0, -1.35);
    s.bezierCurveTo(-0.8, -0.95, -1.15, -0.2, -1.15, 0.95);
    s.bezierCurveTo(-1.0, 1.0, -0.6, 1.05, 0, 1.3);
    return extrude(s, 0.5);
  }, []);
  const check = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([new THREE.Vector3(-0.45, 0, 0.42), new THREE.Vector3(-0.1, -0.35, 0.42), new THREE.Vector3(0.5, 0.4, 0.42)], false, "catmullrom", 0.01);
    return new THREE.TubeGeometry(curve, 48, 0.1, 16, false);
  }, []);
  return (
    <group rotation={[0.15, -0.5, 0]}>
      <mesh geometry={geo}>
        <Glass tint="#c4f2db" />
      </mesh>
      <mesh geometry={check}>
        <Glass tint="#7fe0b4" />
      </mesh>
    </group>
  );
}

function Sun() {
  return (
    <group rotation={[0.2, -0.4, 0]}>
      <mesh>
        <sphereGeometry args={[0.75, 64, 64]} />
        <Glass tint="#ffe6a8" />
      </mesh>
      {Array.from({ length: 8 }, (_, i) => {
        const a = (i / 8) * Math.PI * 2;
        return (
          <mesh key={i} position={[Math.cos(a) * 1.25, Math.sin(a) * 1.25, 0]} rotation-z={a + Math.PI / 2}>
            <capsuleGeometry args={[0.11, 0.42, 8, 24]} />
            <Glass tint="#ffe6a8" />
          </mesh>
        );
      })}
    </group>
  );
}

function Mail() {
  return (
    <group rotation={[0.3, -0.55, 0]}>
      <RoundedBox args={[2.6, 1.7, 0.3]} radius={0.12} smoothness={6}>
        <Glass tint="#ffd9d4" />
      </RoundedBox>
      <RoundedBox args={[1.6, 0.09, 0.12]} radius={0.04} position={[-0.6, 0.35, 0.2]} rotation-z={-0.55}>
        <Glass tint="#ffd9d4" />
      </RoundedBox>
      <RoundedBox args={[1.6, 0.09, 0.12]} radius={0.04} position={[0.6, 0.35, 0.2]} rotation-z={0.55}>
        <Glass tint="#ffd9d4" />
      </RoundedBox>
    </group>
  );
}

function mergeTwo(a: THREE.BufferGeometry, b: THREE.BufferGeometry) {
  const ai = a.toNonIndexed();
  const bi = b.toNonIndexed();
  const merged = new THREE.BufferGeometry();
  for (const name of ["position", "normal", "uv"] as const) {
    const A = ai.getAttribute(name) as THREE.BufferAttribute;
    const B = bi.getAttribute(name) as THREE.BufferAttribute;
    const arr = new Float32Array(A.array.length + B.array.length);
    arr.set(A.array as Float32Array, 0);
    arr.set(B.array as Float32Array, A.array.length);
    merged.setAttribute(name, new THREE.BufferAttribute(arr, A.itemSize));
  }
  return merged;
}

const OBJECTS: Record<string, ReactNode> = {
  factory: <Factory />,
  container: <Container />,
  chat: <Chat />,
  sheet: <Sheet />,
  gauge: <Gauge />,
  shield: <Shield />,
  sun: <Sun />,
  mail: <Mail />,
};

export default function GlassLab() {
  const [obj, setObj] = useState<string | null>(null);
  useEffect(() => {
    setObj(new URLSearchParams(window.location.search).get("o") ?? "factory");
    const id = window.setTimeout(() => ((window as unknown as { __glassReady: boolean }).__glassReady = true), 2500);
    return () => window.clearTimeout(id);
  }, []);
  if (!obj) return null;
  return (
    <div style={{ width: 900, height: 900, background: "#ffffff" }}>
      <Canvas
        dpr={1}
        camera={{ position: [0, 0, 7.2], fov: 32 }}
        gl={{ antialias: true, preserveDrawingBuffer: true, toneMapping: THREE.ACESFilmicToneMapping }}
      >
        <color attach="background" args={["#ffffff"]} />
        <ambientLight intensity={0.4} />
        <directionalLight position={[3, 4, 5]} intensity={1.2} />
        {OBJECTS[obj] ?? <Factory />}
        <Environment resolution={512}>
          <group rotation={[-Math.PI / 3, 0, 1]}>
            <Lightformer form="circle" intensity={4} rotation-x={Math.PI / 2} position={[0, 5, -9]} scale={2} />
            <Lightformer form="circle" intensity={2} rotation-y={Math.PI / 2} position={[-5, 1, -1]} scale={2} />
            <Lightformer form="circle" intensity={2} rotation-y={Math.PI / 2} position={[-5, -1, -1]} scale={2} />
            <Lightformer form="circle" intensity={2} rotation-y={-Math.PI / 2} position={[10, 1, 0]} scale={8} />
            <Lightformer form="ring" color="#7fe0b4" intensity={8} rotation-y={Math.PI / 2} position={[-5, 2, -1]} scale={4} />
            <Lightformer form="rect" color="#ffb59a" intensity={3} position={[0, -4, 4]} scale={[10, 1, 1]} />
          </group>
        </Environment>
      </Canvas>
    </div>
  );
}

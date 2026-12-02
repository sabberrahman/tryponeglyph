"use client";

import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { ContactShadows, Environment, Lightformer, OrbitControls, useGLTF } from "@react-three/drei";
import * as THREE from "three";

// Our Bangladeshi garment factory (built in Blender from our own scene script, CC0 textures), live:
// the story's step opens or chains the gate, sends the van out, clears the cartons, dims the windows,
// stops the smoke, and at the end swaps in the same factory, shut down.

export type FactoryStep = "running" | "shaky" | "blind" | "late" | "leave" | "shut";

const FRESH = "/models/rmg-fresh.glb";
const BROKEN = "/models/rmg-broken.glb";

function prepare(scene: THREE.Object3D) {
  scene.traverse((o) => {
    const m = o as THREE.Mesh;
    if (m.isMesh) {
      m.castShadow = true;
      m.receiveShadow = true;
    }
  });
}

function Fresh({ step, visible }: { step: FactoryStep; visible: boolean }) {
  const { scene } = useGLTF(FRESH);
  useMemo(() => prepare(scene), [scene]);
  const parts = useMemo(() => {
    const glass: THREE.MeshStandardMaterial[] = [];
    scene.traverse((o) => {
      const m = (o as THREE.Mesh).material as THREE.MeshStandardMaterial | undefined;
      if (m && m.name === "glass_lit" && !glass.includes(m)) glass.push(m);
    });
    glass.forEach((g) => (g.emissive = new THREE.Color("#ffe3b8")));
    const van = scene.getObjectByName("van");
    return {
      van,
      vanZ: van?.position.z ?? 0,
      cartons: scene.getObjectByName("cartons"),
      gateL: scene.getObjectByName("gate_l"),
      gateR: scene.getObjectByName("gate_r"),
      top: scene.getObjectByName("stack_top"),
      glass,
    };
  }, [scene]);

  const smoke = useRef<THREE.Group>(null);
  const on = step === "running" || step === "shaky" || step === "blind" || step === "late";

  useFrame((state, dt) => {
    const k = 1 - Math.exp(-dt * 2.2);
    for (const g of parts.glass) g.emissiveIntensity += ((on ? 0.55 : step === "leave" ? 0.12 : 0) - g.emissiveIntensity) * k;
    if (parts.van) {
      const z = on ? parts.vanZ : parts.vanZ + 70;
      parts.van.position.z += (z - parts.van.position.z) * (1 - Math.exp(-dt * 0.8));
      parts.van.visible = parts.van.position.z < parts.vanZ + 60;
    }
    if (parts.cartons) {
      const s = on ? 1 : 0.0001;
      parts.cartons.scale.setScalar(parts.cartons.scale.x + (s - parts.cartons.scale.x) * k);
    }
    const open = on || step === "leave" ? 1.35 : 0;
    if (parts.gateL) parts.gateL.rotation.y += (open - parts.gateL.rotation.y) * k;
    if (parts.gateR) parts.gateR.rotation.y += (-open - parts.gateR.rotation.y) * k;
    if (smoke.current && parts.top) {
      smoke.current.position.copy(parts.top.position);
      const t = state.clock.elapsedTime;
      const n = smoke.current.children.length;
      smoke.current.children.forEach((c, i) => {
        const u = (t * 0.18 + i / n) % 1;
        c.position.set(u * 4 + Math.sin(u * 4 + i) * 0.8, u * 12, -u * 1.5);
        c.scale.setScalar(on ? 0.8 + u * 3 : 0.0001);
        ((c as THREE.Mesh).material as THREE.MeshStandardMaterial).opacity = (1 - u) * 0.5;
      });
    }
  });

  return (
    <group visible={visible}>
      <primitive object={scene} />
      <group ref={smoke}>
        {Array.from({ length: 8 }, (_, i) => (
          <mesh key={i}>
            <sphereGeometry args={[1, 12, 10]} />
            <meshStandardMaterial color="#efefec" transparent opacity={0.4} roughness={1} depthWrite={false} />
          </mesh>
        ))}
      </group>
    </group>
  );
}

function Broken({ visible }: { visible: boolean }) {
  const { scene } = useGLTF(BROKEN);
  useMemo(() => prepare(scene), [scene]);
  return <primitive object={scene} visible={visible} />;
}

/** puts the camera where the whole compound fits, whatever the box's shape */
function Fit() {
  const { camera, size } = useThree();
  useEffect(() => {
    const cam = camera as THREE.PerspectiveCamera;
    const r = 50;
    const fitH = r / Math.sin(THREE.MathUtils.degToRad(cam.fov / 2));
    const hfov = 2 * Math.atan(Math.tan(THREE.MathUtils.degToRad(cam.fov / 2)) * cam.aspect);
    const fitW = r / Math.sin(hfov / 2);
    const dist = Math.max(fitH, fitW) * 0.72;
    const az = THREE.MathUtils.degToRad(36);
    const el = THREE.MathUtils.degToRad(26);
    cam.position.set(dist * Math.cos(el) * Math.sin(az), dist * Math.sin(el), dist * Math.cos(el) * Math.cos(az));
    cam.lookAt(0, 8, 0);
    cam.updateProjectionMatrix();
  }, [camera, size]);
  return null;
}

/** on phones: draw 30 frames a second by hand instead of every screen refresh */
function Ticker({ fps }: { fps: number }) {
  const advance = useThree((s) => s.advance);
  useEffect(() => {
    let raf = 0;
    let last = 0;
    const loop = (t: number) => {
      raf = requestAnimationFrame(loop);
      if (t - last < 1000 / fps - 2) return;
      last = t;
      advance(t);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [advance, fps]);
  return null;
}

function Ready({ onReady }: { onReady?: () => void }) {
  useEffect(() => {
    onReady?.();
  }, [onReady]);
  return null;
}

export default function RealFactory3D({ step, onReady }: { step: FactoryStep; onReady?: () => void }) {
  // on phones a drag should scroll the page, so there the model only turns by itself; phones also draw
  // at 30 fps, at a lower resolution, with smaller shadows. Nothing is drawn while it's off screen.
  const [fine] = useState(() => window.matchMedia("(pointer: fine)").matches);
  const box = useRef<HTMLDivElement>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    useGLTF.preload(BROKEN);
    const el = box.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { rootMargin: "120px 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const shut = step === "shut";

  return (
    <div ref={box} className="h-full w-full">
    <Canvas
      frameloop={seen && fine ? "always" : "never"}
      shadows
      camera={{ fov: 24, near: 1, far: 1200 }}
      dpr={fine ? [1, 1.75] : [1, 1.25]}
      gl={{ antialias: fine, alpha: true, toneMappingExposure: 1.05, powerPreference: "high-performance" }}
      style={{ touchAction: fine ? "none" : "pan-y" }}
    >
      {seen && !fine && <Ticker fps={30} />}
      <Fit />
      <hemisphereLight args={["#eef3ff", "#d6cfc2", 1.1]} />
      <directionalLight
        position={[-60, 90, 55]}
        intensity={2.6}
        color="#fff3e2"
        castShadow
        shadow-mapSize={fine ? [2048, 2048] : [1024, 1024]}
        shadow-camera-left={-70}
        shadow-camera-right={70}
        shadow-camera-top={70}
        shadow-camera-bottom={-70}
        shadow-camera-far={400}
        shadow-bias={-0.0003}
      />
      {/* soft studio light for reflections in the glass, made here rather than downloaded */}
      <Environment resolution={128}>
        <Lightformer intensity={2.2} position={[0, 30, 30]} scale={[80, 30, 1]} color="#ffffff" />
        <Lightformer intensity={1.2} position={[-40, 10, 0]} rotation-y={Math.PI / 2} scale={[60, 20, 1]} color="#dde6f5" />
        <Lightformer intensity={0.8} position={[40, 10, -20]} rotation-y={-Math.PI / 2} scale={[60, 20, 1]} color="#f5ead8" />
      </Environment>
      <Suspense fallback={null}>
        <Fresh step={step} visible={!shut} />
        <Suspense fallback={null}>
          <Broken visible={shut} />
        </Suspense>
        <Ready onReady={onReady} />
        {/* the ground shadow only redraws for a few seconds after each step, while the van and gates move */}
        <ContactShadows key={step} frames={150} position={[0, -0.25, 0]} scale={130} blur={2.8} opacity={0.35} far={30} />
      </Suspense>
      <OrbitControls enableZoom={false} enablePan={false} enableRotate={fine} autoRotate autoRotateSpeed={0.35} minPolarAngle={0.95} maxPolarAngle={1.32} target={[0, 8, 0]} makeDefault />
    </Canvas>
    </div>
  );
}

useGLTF.preload(FRESH);

import React, { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Html, useGLTF, useAnimations } from "@react-three/drei";
import * as THREE from "three";
// Deep clone with skinning/animation preserved
import { SkeletonUtils } from "three-stdlib";

const MODEL_URL = `${import.meta.env.BASE_URL}model/the_fish_particle.glb`;

/** One independent, animated clone of the fish school */
function FishSwarmInstance({
  position = [0, -0.1, -0.5],
  scale = 0.5,        // smaller school
  phase = 0,          // unique offset so copies don't sync
  driftX = 0.6,
  driftZ = 0.35,
  yawAmp = 0.15,
  swim = 0.6,         // animation base speed
}) {
  const group = useRef();

  // Load once, clone per instance so animations are independent
  const { scene, animations } = useGLTF(MODEL_URL);
  const clone = useMemo(() => SkeletonUtils.clone(scene), [scene]);
  const { actions } = useAnimations(animations, group);

  useEffect(() => {
    const first = actions && Object.keys(actions)[0];
    if (first) actions[first].reset().play();
    return () => { if (first && actions[first]) actions[first].stop(); };
  }, [actions]);

  useFrame((state, dt) => {
    const t = state.clock.getElapsedTime() + phase;

    // very subtle, slow drift — each instance has its own phase/amps
    const x = Math.sin(t * 0.05) * driftX;
    const z = Math.sin(t * 0.07) * driftZ;
    const ry = Math.sin(t * 0.04) * yawAmp;

    if (group.current) {
      group.current.position.set(
        position[0] + x,
        position[1],
        position[2] + z
      );
      group.current.rotation.set(0, ry, 0);
      group.current.scale.setScalar(scale);
    }

    // slow swim cycle
    const first = actions && Object.keys(actions)[0];
    if (first && actions[first]) {
      actions[first].timeScale = THREE.MathUtils.damp(
        actions[first].timeScale || 0,
        swim,
        1.8,
        dt
      );
    }
  });

  return <primitive ref={group} object={clone} />;
}
useGLTF.preload(MODEL_URL);

export default function BackgroundFishLayer({ topOffset = 0 }) {
  const dpr = useMemo(() => {
    const d = typeof window !== "undefined" ? window.devicePixelRatio || 1 : 1;
    return d > 2 ? [1, 1.25] : [1, 1.5];
  }, []);

  // Configure multiple “far” swarms: smaller, scattered, different phases
  const swarms = useMemo(
    () => [
      { position: [-1.4, -0.12, -0.8], scale: 0.42, phase: 0.0, driftX: 0.55, driftZ: 0.32, yawAmp: 0.13, swim: 0.58 },
      { position: [ 0.2, -0.10, -0.6], scale: 0.36, phase: 1.7, driftX: 0.45, driftZ: 0.28, yawAmp: 0.12, swim: 0.62 },
      { position: [ 1.3, -0.14, -1.0], scale: 0.48, phase: 3.1, driftX: 0.60, driftZ: 0.35, yawAmp: 0.14, swim: 0.56 },
    ],
    []
  );

  return (
    <div
      className="pointer-events-none absolute inset-x-0 bottom-0 z-0"
      style={{
        top: topOffset,
        // keep your site’s deep blue behind the transparent canvas
        background: "#060B18",
      }}
      aria-hidden
    >
      {/* Slight blur — underwater feel */}
      <div
        className="absolute inset-0"
        style={{
          filter: "blur(1.2px)",
          background: "#060B18",
        }}
      >
        <Canvas
          camera={{ position: [0, 0.35, 3.2], fov: 45 }}
          dpr={dpr}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: "high-performance",
            preserveDrawingBuffer: true,
          }}
        >
          {/* keep canvas background blue so there's never a white flash */}
          <color attach="background" args={["#060B18"]} />
          <ambientLight intensity={0.35} />
          <directionalLight position={[2.5, 3, 2]} intensity={0.6} />
          <Environment preset="sunset" />
          {/* fog to push them “far” and soft */}
          <fog attach="fog" args={["#060B18", 2.0, 7.5]} />

          <React.Suspense fallback={<Html center><div className="text-sm text-slate-400">Loading fish…</div></Html>}>
            {swarms.map((cfg, i) => (
              <FishSwarmInstance key={i} {...cfg} />
            ))}
          </React.Suspense>
        </Canvas>
      </div>

      {/* gentle vertical wash for readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-cyan-900/10 via-transparent to-cyan-900/15" />
    </div>
  );
}

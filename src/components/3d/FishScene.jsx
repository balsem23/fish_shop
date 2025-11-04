import React, { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { Environment, Html, OrbitControls } from "@react-three/drei";
import FishModel from "./Model";

export default function FishScene() {
  return (
    <div className="relative h-[420px] sm:h-[520px]">
      <Canvas
        camera={{ position: [0.9, 0.45, 1.7], fov: 45 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      >
        <Suspense fallback={<Html center><div className="text-sm">Loading 3D…</div></Html>}>
          <ambientLight intensity={0.68} />
          <directionalLight position={[2.5, 3, 2]} intensity={0.85} />
          <Environment preset="sunset" />

          {/* The 3D Fish model */}
          <FishModel url={`${import.meta.env.BASE_URL}model/tuna_fish.glb`} scale={0.26} />

          {/* Allow only rotation */}
          <OrbitControls
            enableZoom={false}
            enablePan={false}
            enableRotate={true}
            rotateSpeed={1.2}
            dampingFactor={0.1}
            enableDamping
          />
        </Suspense>
      </Canvas>
    </div>
  );
}

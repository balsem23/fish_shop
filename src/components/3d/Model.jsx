import React, { useEffect, useRef } from "react";
import { useGLTF, useAnimations } from "@react-three/drei";

const DEFAULT_URL = `${import.meta.env.BASE_URL}model/tuna_fish.glb`;

export default function FishModel({ url = DEFAULT_URL, scale = 0.26, ...props }) {
  const group = useRef();
  const { scene, animations } = useGLTF(url);
  const { actions } = useAnimations(animations, group);

  useEffect(() => {
    if (!actions) return;
    const first = Object.keys(actions)[0];
    if (first) actions[first].reset().play();
    return () => { if (first && actions[first]) actions[first].stop(); };
  }, [actions]);

  return (
    <group ref={group} dispose={null} {...props}>
      <primitive object={scene} scale={scale} />
    </group>
  );
}

useGLTF.preload(DEFAULT_URL);

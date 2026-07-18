"use client";

import { Environment, Lightformer } from "@react-three/drei";

/**
 * Studio lighting + a procedural environment map. The Lightformers are baked
 * into an env map in-scene (no HDRI fetch, so the starter runs offline), which
 * is what the crystal refracts and the portal metals reflect.
 */
export function Lighting() {
  return (
    <>
      <ambientLight intensity={0.35} />
      <directionalLight position={[4, 6, 3]} intensity={1.1} />
      <Environment resolution={256}>
        <group rotation={[0, 0, 1]}>
          <Lightformer
            form="rect"
            intensity={2}
            position={[0, 3, -4]}
            scale={[6, 4, 1]}
            color="#8ec5ff"
          />
          <Lightformer
            form="circle"
            intensity={2.5}
            position={[-4, 1, -2]}
            scale={3}
            color="#ffffff"
          />
          <Lightformer form="ring" intensity={2} position={[4, -1, -3]} scale={3} color="#b98eff" />
        </group>
      </Environment>
    </>
  );
}

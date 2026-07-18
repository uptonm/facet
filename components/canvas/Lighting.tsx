"use client";

import { Environment, Lightformer } from "@react-three/drei";

/**
 * Studio lighting + a procedural environment map. The Lightformers are baked
 * into an env map in-scene (no HDRI fetch, so the starter runs offline) — this
 * is what the crystal refracts and the portal metals reflect. A big bright key
 * panel behind the crystal gives it strong, legible highlights against the void.
 */
export function Lighting() {
  return (
    <>
      <ambientLight intensity={0.5} />
      <directionalLight position={[4, 6, 3]} intensity={1.4} />
      <Environment resolution={512}>
        <group rotation={[0, 0, 1]}>
          {/* Bright key panel — the crystal's main highlight source. */}
          <Lightformer
            form="rect"
            intensity={4}
            position={[0, 0, -6]}
            scale={[12, 12, 1]}
            color="#ffffff"
          />
          <Lightformer
            form="rect"
            intensity={3}
            position={[0, 4, -3]}
            scale={[8, 3, 1]}
            color="#8ec5ff"
          />
          <Lightformer
            form="circle"
            intensity={3}
            position={[-5, 1, -1]}
            scale={4}
            color="#ffffff"
          />
          <Lightformer form="ring" intensity={3} position={[5, -2, -2]} scale={4} color="#b98eff" />
        </group>
      </Environment>
    </>
  );
}

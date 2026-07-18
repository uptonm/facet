"use client";

import { Canvas } from "@react-three/fiber";
import { ActDirector } from "./ActDirector";
import { PerfHarness } from "./PerfHarness";

/**
 * The one persistent WebGL surface. It fills its fixed, full-viewport parent
 * (see FacetRuntime) and stays mounted for the life of the page. The scene
 * animates every frame (particles, liquid), so the frameloop is left at its
 * default "always" — on-demand rendering only suits static scenes.
 */
export function Scene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 5], fov: 45, near: 0.1, far: 100 }}
      dpr={[1, 2]}
      gl={{ antialias: true }}
      performance={{ min: 0.5 }}
    >
      <color attach="background" args={["#05060a"]} />
      <PerfHarness />
      <ActDirector />
    </Canvas>
  );
}

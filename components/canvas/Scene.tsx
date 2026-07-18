"use client";

import { Canvas } from "@react-three/fiber";
import { ACESFilmicToneMapping } from "three";
import { usePageVisible } from "@/lib/usePageVisible";
import { ActDirector } from "./ActDirector";
import { PerfHarness } from "./PerfHarness";

/**
 * The one persistent WebGL surface. It fills its fixed, full-viewport parent
 * (see FacetRuntime) and stays mounted for the life of the page. The scene
 * animates every frame, so the frameloop is "always" — but it's paused to
 * "never" whenever the tab is hidden, to stop burning GPU/battery in background.
 */
export function Scene() {
  const visible = usePageVisible();
  return (
    <Canvas
      frameloop={visible ? "always" : "never"}
      camera={{ position: [0, 0, 5], fov: 45, near: 0.1, far: 100 }}
      dpr={[1, 2]}
      gl={{ antialias: true, toneMapping: ACESFilmicToneMapping, toneMappingExposure: 1.15 }}
      performance={{ min: 0.5 }}
    >
      <color attach="background" args={["#05060a"]} />
      <PerfHarness />
      <ActDirector />
    </Canvas>
  );
}

"use client";

import { AdaptiveDpr, PerformanceMonitor } from "@react-three/drei";
import { useFacet } from "@/lib/store";

/**
 * Adaptive quality, wired from day one. PerformanceMonitor watches the frame
 * rate and pushes a 0→1 `factor` into the store, which the heavier acts read to
 * scale particle counts and raymarch steps. AdaptiveDpr drops the canvas
 * pixel-ratio when the GPU falls behind. Together they keep the "impressive"
 * from turning into "janky" on weak hardware.
 */
export function PerfHarness() {
  const setQuality = useFacet((s) => s.setQuality);
  return (
    <>
      <PerformanceMonitor onChange={({ factor }) => setQuality(factor)} />
      <AdaptiveDpr pixelated={false} />
    </>
  );
}

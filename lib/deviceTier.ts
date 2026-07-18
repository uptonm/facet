import { MathUtils } from "three";

/**
 * A cheap 0→1 estimate of how much GPU/CPU budget the device has, read once at
 * mount to size fixed-cost buffers (e.g. particle count) BEFORE PerformanceMonitor
 * has any frames to react to. Coarse pointers (phones/tablets) are down-weighted
 * since they usually pair a decent CPU with a weak GPU.
 */
export function deviceTier(): number {
  if (typeof navigator === "undefined") return 0.5;

  const cores = navigator.hardwareConcurrency ?? 4;
  const mem = (navigator as { deviceMemory?: number }).deviceMemory ?? 4;
  const coarse = typeof window !== "undefined" && window.matchMedia?.("(pointer: coarse)").matches;

  const cpu = MathUtils.clamp((cores - 2) / 6, 0, 1);
  const ram = MathUtils.clamp((mem - 2) / 6, 0, 1);
  let tier = cpu * 0.5 + ram * 0.5;
  if (coarse) tier *= 0.6;

  return MathUtils.clamp(tier, 0.15, 1);
}

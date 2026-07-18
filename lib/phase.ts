import { MathUtils } from "three";
import { ACT_COUNT } from "./acts";

/**
 * Acts are pinned to evenly spaced scroll "centers": with N acts over N
 * full-height sections, act i peaks exactly when section i fills the viewport,
 * so the 3D phase always lines up with its caption. `center_i = i / (N - 1)`,
 * mapping the first act to progress 0 and the last to progress 1.
 */
const SPACING = 1 / (ACT_COUNT - 1);

export function actCenter(index: number): number {
  return index * SPACING;
}

/** Eased, triangular cross-fade: 1 at this act's centre, 0 at a neighbour's. */
export function actWeight(progress: number, index: number): number {
  const d = Math.min(Math.abs(progress - actCenter(index)) / SPACING, 1);
  return 1 - MathUtils.smoothstep(d, 0, 1);
}

/** A 0→1 sweep across this act's active band, for driving internal motion. */
export function actLocal(progress: number, index: number): number {
  const start = actCenter(index) - SPACING / 2;
  return MathUtils.clamp((progress - start) / SPACING, 0, 1);
}

/**
 * Transition amount from act `index` to `index + 1`: 0 when `index` is centred,
 * 1 when the next act is centred. Drives cross-act morphs (e.g. crystal → particles).
 */
export function handoff(progress: number, index: number): number {
  return MathUtils.clamp((progress - actCenter(index)) / SPACING, 0, 1);
}

import { MathUtils } from "three";
import { ACT_COUNT } from "./acts";

/**
 * Scroll progress (0→1) is split into `ACT_COUNT` equal segments. Each act owns
 * one segment; neighbouring acts cross-fade across a `fade` band at the shared
 * boundary, which is what turns a hard cut into a "melt" between phases.
 */

/** How far, within its own segment, an act has advanced (0→1). Drives per-act motion. */
export function actLocal(progress: number, index: number): number {
  const seg = 1 / ACT_COUNT;
  return MathUtils.clamp((progress - index * seg) / seg, 0, 1);
}

/**
 * Visibility weight (0→1) for an act at a given global progress. The first and
 * last acts hold at full weight past the document edges so the crystal is solid
 * at the very top and the liquid is fully resolved at the very bottom.
 */
export function actWeight(progress: number, index: number, fade = 0.5): number {
  const seg = 1 / ACT_COUNT;
  const start = index * seg;
  const end = start + seg;
  const band = seg * fade;

  const rise = index === 0 ? 1 : MathUtils.smoothstep(progress, start - band, start + band);
  const fall =
    index === ACT_COUNT - 1 ? 1 : 1 - MathUtils.smoothstep(progress, end - band, end + band);

  return MathUtils.clamp(Math.min(rise, fall), 0, 1);
}

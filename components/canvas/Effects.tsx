"use client";

import { Bloom, EffectComposer, Vignette } from "@react-three/postprocessing";

/**
 * Post-processing ties the four acts into one visual language: bloom lifts the
 * crystal edges, particle cores, and liquid highlights into glow, and the
 * vignette pulls focus to the centre.
 *
 * EXTEND: add <ChromaticAberration/> for extra prism fringing, or gate this
 * whole composer behind a quality threshold on very weak GPUs.
 */
export function Effects() {
  return (
    <EffectComposer>
      <Bloom mipmapBlur intensity={0.7} luminanceThreshold={0.2} luminanceSmoothing={0.3} />
      <Vignette offset={0.15} darkness={0.85} />
    </EffectComposer>
  );
}

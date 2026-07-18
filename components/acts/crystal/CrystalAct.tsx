"use client";

import { MeshTransmissionMaterial } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import { type Group, MathUtils, type Mesh } from "three";
import { actLocal, actWeight } from "@/lib/phase";
import { useFacet } from "@/lib/store";

const INDEX = 0;

/**
 * Act 1 — Solid. A refractive icosahedron turning in the void. Real refraction
 * + chromatic dispersion come from drei's MeshTransmissionMaterial reading the
 * procedural environment (see Lighting). It scales in as the hero and shrinks
 * away as the crystal "sublimates" into the particle field.
 *
 * EXTEND: swap MeshTransmissionMaterial for a custom FBO refraction shader with
 * per-RGB IOR for hand-tuned dispersion (the Awwwards-tier version).
 */
export function CrystalAct() {
  const group = useRef<Group>(null);
  const mesh = useRef<Mesh>(null);

  useFrame((_, dt) => {
    const g = group.current;
    if (!g) return;

    const { progress } = useFacet.getState();
    const w = actWeight(progress, INDEX);
    g.visible = w > 0.001;
    if (!g.visible) return;

    const local = actLocal(progress, INDEX);
    g.scale.setScalar(MathUtils.lerp(0.2, 1.15, w));
    if (mesh.current) {
      mesh.current.rotation.y += dt * 0.2;
      mesh.current.rotation.x = local * 0.6;
    }
  });

  return (
    <group ref={group} visible={false}>
      <mesh ref={mesh}>
        <icosahedronGeometry args={[1.2, 0]} />
        <MeshTransmissionMaterial
          transmission={1}
          thickness={0.9}
          roughness={0.05}
          ior={1.55}
          chromaticAberration={0.35}
          distortion={0.2}
          distortionScale={0.4}
          temporalDistortion={0.1}
          resolution={256}
          samples={6}
          color="#eaf3ff"
        />
      </mesh>
    </group>
  );
}

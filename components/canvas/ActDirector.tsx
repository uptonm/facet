"use client";

import { useFrame, useThree } from "@react-three/fiber";
import { MathUtils } from "three";
import { CrystalAct } from "@/components/acts/crystal/CrystalAct";
import { LiquidAct } from "@/components/acts/liquid/LiquidAct";
import { ParticlesAct } from "@/components/acts/particles/ParticlesAct";
import { PortalsAct } from "@/components/acts/portals/PortalsAct";
import { useFacet } from "@/lib/store";
import { Effects } from "./Effects";
import { Lighting } from "./Lighting";

/**
 * The spine. Every frame it damps raw scroll (`target`) toward a smoothed
 * `progress` and writes it back to the store — the single value every act reads
 * to decide its own visibility and motion. It also handles the shared camera
 * (a gentle dolly on scroll + pointer parallax). It passes NO per-frame props,
 * so nothing here re-renders React; the acts self-select from the store.
 */
export function ActDirector() {
  const camera = useThree((s) => s.camera);

  useFrame((_, dt) => {
    const { target, progress, pointer } = useFacet.getState();
    const next = MathUtils.damp(progress, target, 3, dt);
    useFacet.setState({ progress: next });

    camera.position.x = MathUtils.damp(camera.position.x, pointer.x * 0.6, 4, dt);
    camera.position.y = MathUtils.damp(camera.position.y, pointer.y * 0.4, 4, dt);
    camera.position.z = MathUtils.lerp(5, 6.5, next);
    camera.lookAt(0, 0, 0);
  });

  return (
    <>
      <Lighting />
      <CrystalAct />
      <ParticlesAct />
      <PortalsAct />
      <LiquidAct />
      <Effects />
    </>
  );
}

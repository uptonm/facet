"use client";

import { MeshPortalMaterial, RoundedBox } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useRef, useState } from "react";
import { type Group, MathUtils, type Mesh } from "three";
import { actLocal, actWeight } from "@/lib/phase";
import { useFacet } from "@/lib/store";

const INDEX = 2;

const PORTALS = [
  { color: "#b98eff", shape: "knot" },
  { color: "#8ec5ff", shape: "ico" },
  { color: "#8effc8", shape: "box" },
] as const;

type PortalDef = (typeof PORTALS)[number];

/** The little world seen through each portal — its own scene, lights, and background. */
function MiniWorld({ color, shape }: { color: string; shape: string }) {
  const mesh = useRef<Mesh>(null);
  useFrame((_, dt) => {
    if (!mesh.current) return;
    mesh.current.rotation.x += dt * 0.4;
    mesh.current.rotation.y += dt * 0.5;
  });
  return (
    <>
      <color attach="background" args={[color]} />
      <ambientLight intensity={0.6} />
      <directionalLight position={[2, 3, 2]} intensity={1.5} />
      <mesh ref={mesh}>
        {shape === "knot" && <torusKnotGeometry args={[0.5, 0.18, 128, 16]} />}
        {shape === "ico" && <icosahedronGeometry args={[0.7, 0]} />}
        {shape === "box" && <boxGeometry args={[0.9, 0.9, 0.9]} />}
        <meshStandardMaterial
          color="#0b0d12"
          metalness={0.6}
          roughness={0.2}
          emissive={color}
          emissiveIntensity={0.15}
        />
      </mesh>
    </>
  );
}

function Portal({ index, def }: { index: number; def: PortalDef }) {
  const group = useRef<Group>(null);
  const [hover, setHover] = useState(false);

  useFrame((_, dt) => {
    const g = group.current;
    if (!g) return;

    const { progress } = useFacet.getState();
    const w = actWeight(progress, INDEX);
    g.visible = w > 0.001;
    if (!g.visible) return;

    const local = actLocal(progress, INDEX);
    const target = (hover ? 1.12 : 1) * MathUtils.lerp(0.4, 1, local) * w;
    g.scale.x = MathUtils.damp(g.scale.x, target, 6, dt);
    g.scale.y = MathUtils.damp(g.scale.y, target, 6, dt);
    g.scale.z = MathUtils.damp(g.scale.z, target, 6, dt);
    g.position.y = MathUtils.damp(g.position.y, (1 - local) * -1.5, 6, dt);
  });

  return (
    <group ref={group} position={[(index - 1) * 2.2, 0, 0]} visible={false}>
      <RoundedBox
        args={[1.7, 2.3, 0.2]}
        radius={0.12}
        smoothness={6}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHover(true);
        }}
        onPointerOut={() => setHover(false)}
      >
        <MeshPortalMaterial resolution={512} blur={0}>
          <MiniWorld color={def.color} shape={def.shape} />
        </MeshPortalMaterial>
      </RoundedBox>
    </group>
  );
}

/**
 * Act 3 — Framed. Particles condense into portal windows, each a live peek into
 * its own scene. Hover opens a card wider. Wire real projects here.
 */
export function PortalsAct() {
  return (
    <group>
      {PORTALS.map((def, i) => (
        <Portal key={def.color} index={i} def={def} />
      ))}
    </group>
  );
}

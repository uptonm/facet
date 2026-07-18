"use client";

import { useFrame, useThree } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import {
  AdditiveBlending,
  Color,
  MathUtils,
  type Points,
  type ShaderMaterial,
  Vector2,
} from "three";
import { glsl } from "@/lib/glsl";
import { actLocal, actWeight } from "@/lib/phase";
import { useFacet } from "@/lib/store";

const INDEX = 1;

// Motion lives in the vertex shader (positions never touch JS after upload),
// which is how thousands of particles stay cheap. `uProgress` disperses the
// galaxy into a nebula; `uPointer` repels it near the cursor.
const vertexShader = glsl`
  uniform float uTime;
  uniform float uSize;
  uniform float uProgress;
  uniform vec2 uPointer;
  uniform float uPixelRatio;
  attribute float aScale;
  attribute vec3 aColor;
  attribute vec3 aRandom;
  varying vec3 vColor;

  vec3 flow(vec3 p) {
    return vec3(
      sin(p.y * 1.5 + uTime * 0.3),
      cos(p.z * 1.5 + uTime * 0.25),
      sin(p.x * 1.5 + uTime * 0.2)
    );
  }

  void main() {
    vColor = aColor;
    vec3 pos = position;

    float radius = length(pos.xz);
    float angle = uTime * 0.06 * (1.0 / (radius + 0.4));
    float s = sin(angle);
    float c = cos(angle);
    pos.xz = mat2(c, -s, s, c) * pos.xz;

    pos += flow(pos * 0.6 + aRandom) * uProgress * (1.2 + aRandom.x);
    pos += aRandom * uProgress * 1.5;

    vec2 toP = pos.xz - uPointer * 3.0;
    float d = length(toP);
    pos.xz += normalize(toP + 0.0001) * (0.4 / (d * d + 0.3)) * (1.0 - uProgress);

    vec4 mv = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = uSize * aScale * uPixelRatio;
    gl_PointSize *= 1.0 / -mv.z;
  }
`;

const fragmentShader = glsl`
  uniform float uWeight;
  varying vec3 vColor;

  void main() {
    float d = length(gl_PointCoord - 0.5);
    if (d > 0.5) discard;
    float a = smoothstep(0.5, 0.0, d);
    gl_FragColor = vec4(vColor, a * uWeight);
  }
`;

/**
 * Act 2 — Gas. A GPU particle galaxy that swirls, disperses on scroll, and
 * reacts to the cursor. Count is snapshotted from the quality factor at mount.
 *
 * EXTEND: sample text/logo pixels into the target positions so the field spells
 * your name before it dissolves (a `sampleTextToPositions` helper is the seam).
 */
export function ParticlesAct() {
  const points = useRef<Points>(null);
  const material = useRef<ShaderMaterial>(null);
  const gl = useThree((s) => s.gl);

  const count = useMemo(
    () => Math.floor(MathUtils.lerp(6000, 22000, useFacet.getState().quality)),
    [],
  );

  const { positions, colors, scales, randoms } = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const scales = new Float32Array(count);
    const randoms = new Float32Array(count * 3);
    const inside = new Color("#ffb48e");
    const outside = new Color("#5b8cff");
    const arms = 4;
    const radiusMax = 3;

    for (let i = 0; i < count; i++) {
      const radius = Math.random() ** 0.6 * radiusMax;
      const branch = ((i % arms) / arms) * Math.PI * 2 + radius * 0.8;
      const scatter = () => Math.random() ** 3 * (Math.random() < 0.5 ? 1 : -1) * 0.35 * radius;

      positions.set(
        [
          Math.cos(branch) * radius + scatter(),
          scatter() * 0.6,
          Math.sin(branch) * radius + scatter(),
        ],
        i * 3,
      );
      const c = inside.clone().lerp(outside, radius / radiusMax);
      colors.set([c.r, c.g, c.b], i * 3);
      scales[i] = Math.random() * 0.8 + 0.2;
      randoms.set([Math.random() * 2 - 1, Math.random() * 2 - 1, Math.random() * 2 - 1], i * 3);
    }
    return { positions, colors, scales, randoms };
  }, [count]);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uSize: { value: 22 },
      uProgress: { value: 0 },
      uPointer: { value: new Vector2() },
      uWeight: { value: 0 },
      uPixelRatio: { value: 1 },
    }),
    [],
  );

  useFrame((_, dt) => {
    const p = points.current;
    if (!p || !material.current) return;

    const { progress, pointer } = useFacet.getState();
    const w = actWeight(progress, INDEX);
    p.visible = w > 0.001;
    if (!p.visible) return;

    const u = material.current.uniforms;
    u.uTime.value += dt;
    u.uWeight.value = w;
    u.uProgress.value = actLocal(progress, INDEX);
    u.uPixelRatio.value = gl.getPixelRatio();
    (u.uPointer.value as Vector2).set(pointer.x, pointer.y);
  });

  return (
    <points ref={points} visible={false}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-aColor" args={[colors, 3]} />
        <bufferAttribute attach="attributes-aScale" args={[scales, 1]} />
        <bufferAttribute attach="attributes-aRandom" args={[randoms, 3]} />
      </bufferGeometry>
      <shaderMaterial
        ref={material}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        blending={AdditiveBlending}
      />
    </points>
  );
}

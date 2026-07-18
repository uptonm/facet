"use client";

import { useFrame, useThree } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import { MathUtils, type Mesh, type ShaderMaterial, Vector2 } from "three";
import { glsl } from "@/lib/glsl";
import { actLocal, actWeight } from "@/lib/phase";
import { useFacet } from "@/lib/store";

const INDEX = 3;

// A [2,2] plane whose vertices are emitted straight to clip space, so it always
// fills the viewport regardless of the camera. The raymarch happens per pixel.
const vertexShader = glsl`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;

// Raymarched metaballs blended with smin, chromed against a fake gradient env.
// `uProgress` grows the blend radius (frames "melting" into one pool),
// `uPointer` adds a fourth ball that follows the cursor, `uSteps` scales with
// quality, and `uWeight` fades the whole layer in over the frames beneath it.
const fragmentShader = glsl`
  uniform float uTime;
  uniform float uProgress;
  uniform float uWeight;
  uniform vec2 uPointer;
  uniform float uSteps;
  uniform vec2 uRes;
  varying vec2 vUv;

  float smin(float a, float b, float k) {
    float h = clamp(0.5 + 0.5 * (b - a) / k, 0.0, 1.0);
    return mix(b, a, h) - k * h * (1.0 - h);
  }

  float sdSphere(vec3 p, vec3 c, float r) {
    return length(p - c) - r;
  }

  float map(vec3 p) {
    float t = uTime * 0.4;
    float k = mix(0.15, 0.9, uProgress);
    float d = sdSphere(p, vec3(sin(t) * 0.6, cos(t * 0.8) * 0.5, 0.0), 0.5);
    d = smin(d, sdSphere(p, vec3(cos(t * 0.7) * 0.7, sin(t * 0.6) * 0.4, sin(t) * 0.3), 0.45), k);
    d = smin(d, sdSphere(p, vec3(sin(t * 1.1) * 0.5, cos(t) * 0.6, cos(t * 0.9) * 0.3), 0.4), k);
    d = smin(d, sdSphere(p, vec3(uPointer.x * 1.2, uPointer.y * 1.2, 0.4), 0.35), k);
    return d;
  }

  vec3 calcNormal(vec3 p) {
    vec2 e = vec2(0.001, 0.0);
    return normalize(vec3(
      map(p + e.xyy) - map(p - e.xyy),
      map(p + e.yxy) - map(p - e.yxy),
      map(p + e.yyx) - map(p - e.yyx)
    ));
  }

  void main() {
    vec2 uv = vUv * 2.0 - 1.0;
    uv.x *= uRes.x / uRes.y;

    vec3 ro = vec3(0.0, 0.0, 3.0);
    vec3 rd = normalize(vec3(uv, -1.6));

    float tdist = 0.0;
    float hit = 0.0;
    int steps = int(uSteps);
    for (int i = 0; i < 128; i++) {
      if (i >= steps) break;
      vec3 p = ro + rd * tdist;
      float d = map(p);
      if (d < 0.001) {
        hit = 1.0;
        break;
      }
      tdist += d;
      if (tdist > 8.0) break;
    }

    if (hit < 0.5) {
      gl_FragColor = vec4(0.0);
      return;
    }

    vec3 p = ro + rd * tdist;
    vec3 n = calcNormal(p);
    vec3 l = normalize(vec3(0.6, 0.8, 0.4));
    float diff = clamp(dot(n, l), 0.0, 1.0);
    float fres = pow(1.0 - clamp(dot(n, -rd), 0.0, 1.0), 3.0);
    vec3 refl = reflect(rd, n);
    vec3 env = mix(vec3(0.05, 0.06, 0.09), vec3(0.9, 0.95, 1.0), refl.y * 0.5 + 0.5);
    vec3 col = env * (0.4 + 0.6 * diff) + fres * vec3(0.6, 0.7, 1.0);
    gl_FragColor = vec4(col, uWeight);
  }
`;

/**
 * Act 4 — Liquid. A fullscreen raymarched chrome-metaball finale that pools
 * around the cursor. Step count scales with the quality factor so weak GPUs
 * still get 60fps. Closes the loop back toward the crystal at the top.
 */
export function LiquidAct() {
  const mesh = useRef<Mesh>(null);
  const material = useRef<ShaderMaterial>(null);
  const size = useThree((s) => s.size);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uProgress: { value: 0 },
      uWeight: { value: 0 },
      uPointer: { value: new Vector2() },
      uSteps: { value: 48 },
      uRes: { value: new Vector2(1, 1) },
    }),
    [],
  );

  useFrame((_, dt) => {
    const m = mesh.current;
    if (!m || !material.current) return;

    const { progress, pointer, quality } = useFacet.getState();
    const w = actWeight(progress, INDEX);
    m.visible = w > 0.001;
    if (!m.visible) return;

    const u = material.current.uniforms;
    u.uTime.value += dt;
    u.uWeight.value = w;
    u.uProgress.value = actLocal(progress, INDEX);
    u.uSteps.value = Math.floor(MathUtils.lerp(24, 64, quality));
    (u.uPointer.value as Vector2).set(pointer.x, pointer.y);
    (u.uRes.value as Vector2).set(size.width, size.height);
  });

  return (
    <mesh ref={mesh} frustumCulled={false} renderOrder={10} visible={false}>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial
        ref={material}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms}
        transparent
        depthTest={false}
        depthWrite={false}
      />
    </mesh>
  );
}

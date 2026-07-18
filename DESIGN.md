# facet — design

> One crystal, four phases, driven by scroll. **Solid → Gas → Framed → Liquid → Solid.**
> The transitions are the show.

A Three.js portfolio starter. The hero isn't a single effect — it's a
**material-state journey**: one crystal that changes phase as you scroll, with
four rendering techniques as its four acts. Combining all four reads as
intentional artistry (not a demo reel) because they're states of the same matter.

## Stack

| Concern | Choice |
| --- | --- |
| Framework | Next.js 16 (App Router), React 19 |
| Runtime / PM | Bun |
| Lint / format | Biome |
| 3D | three, @react-three/fiber v9, @react-three/drei, @react-three/postprocessing |
| State | zustand (imperative bridge), leva (dev tuning — add as needed) |
| Animation | gsap, maath, `THREE.MathUtils.damp` |
| Styling | Tailwind v4 (DOM overlay only) |
| Shaders | inline `glsl\`...\`` template strings (no bundler loader) |

## Architecture

```
FacetRuntime (client)        ← scroll + pointer listeners → store; reduced-motion swap
  └─ Scene (dynamic ssr:false) ← one persistent <Canvas>, fixed & full-screen, z -10
       ├─ PerfHarness           ← PerformanceMonitor → store.quality; AdaptiveDpr
       └─ ActDirector           ← damps scroll→progress each frame; camera; renders:
            ├─ Lighting          ← procedural env map (no HDRI fetch)
            ├─ CrystalAct   (0)  ← MeshTransmissionMaterial refraction/dispersion
            ├─ ParticlesAct (1)  ← GPU galaxy, vertex-shader flow field
            ├─ PortalsAct   (2)  ← MeshPortalMaterial windows into mini-scenes
            ├─ LiquidAct    (3)  ← fullscreen raymarched chrome metaballs
            └─ Effects           ← bloom + vignette
```

**The single contract.** `lib/store.ts` holds `progress` (0→1). `lib/phase.ts`
maps it to each act's `actWeight` (visibility, with cross-fade bands at segment
boundaries — this is the "melt") and `actLocal` (0→1 within its own segment,
drives motion). Each act reads the store in its own `useFrame`, toggles
`group.visible` at a weight threshold, and early-returns when idle — so only the
active act (plus whatever it's cross-fading into) does real work. **No per-frame
React props, so nothing re-renders the tree.**

## Acts (each is an isolated module under `components/acts/<id>/`)

1. **Crystal** — drei `MeshTransmissionMaterial` on an icosahedron, lit by the
   procedural env. Scales in as hero, shrinks as it hands off. _EXTEND: custom
   FBO refraction with per-RGB IOR._
2. **Particles** — GPU galaxy; all motion in the vertex shader (`uProgress`
   disperses, `uPointer` repels). Count snapshots from quality at mount.
   _EXTEND: sample text/logo pixels into target positions to spell your name._
3. **Portals** — three `MeshPortalMaterial` cards, each a live mini-scene; hover
   opens them. _EXTEND: real projects, routing per portal._
4. **Liquid** — fullscreen raymarched metaballs (smin blend, chrome env),
   cursor-poked; steps scale with quality. Closes the loop toward the crystal.

## Performance & shipping (wired from line one)

- `PerformanceMonitor` → `store.quality` → particle count + raymarch steps.
- `AdaptiveDpr` cuts pixel-ratio on GPU regression; Canvas `dpr={[1,2]}`.
- `prefers-reduced-motion` → static `ReducedMotionPoster`, no canvas at all.
- Canvas is `dynamic(ssr:false)`, lazy after paint; the DOM overlay is real
  server-rendered HTML so content stays crawlable.

## What "done" means

`bun install && bun dev` boots a scrollable four-act site that runs smoothly,
degrades on weak hardware, typechecks clean, and passes Biome. Every act is a
real-but-extendable module with an `EXTEND` seam.

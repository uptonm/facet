import { create } from "zustand";

/**
 * One shared store bridges the DOM (scroll + pointer listeners) and the WebGL
 * loop. High-frequency fields (`target`, `progress`, `pointer`) are written and
 * read imperatively via `useFacet.getState()` / `.setState()` inside `useFrame`
 * so they never trigger a React re-render. Low-frequency fields (`quality`,
 * `reducedMotion`) are meant to be subscribed to with selectors.
 */
type FacetState = {
  /** Raw scroll position 0→1, written by the DOM scroll listener. */
  target: number;
  /** Damped scroll position 0→1, written each frame by ActDirector. */
  progress: number;
  /** Normalized cursor, each axis -1→1. */
  pointer: { x: number; y: number };
  /** Adaptive quality factor 0→1 from PerformanceMonitor. */
  quality: number;
  /** Whether the visitor asked for reduced motion. */
  reducedMotion: boolean;

  setTarget: (v: number) => void;
  setPointer: (x: number, y: number) => void;
  setQuality: (v: number) => void;
  setReducedMotion: (v: boolean) => void;
};

export const useFacet = create<FacetState>((set) => ({
  target: 0,
  progress: 0,
  pointer: { x: 0, y: 0 },
  quality: 1,
  reducedMotion: false,

  setTarget: (v) => set({ target: v }),
  setPointer: (x, y) => set({ pointer: { x, y } }),
  setQuality: (v) => set({ quality: v }),
  setReducedMotion: (v) => set({ reducedMotion: v }),
}));

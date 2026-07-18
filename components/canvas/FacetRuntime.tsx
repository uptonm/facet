"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { ReducedMotionPoster } from "@/components/dom/ReducedMotionPoster";
import { useFacet } from "@/lib/store";
import { useReducedMotion } from "@/lib/useReducedMotion";

// `ssr: false` keeps Three.js out of the server bundle and off the critical
// render path — the crawlable HTML in page.tsx paints first, the canvas
// hydrates after. This import must live in a Client Component (Next 16 rule).
const Scene = dynamic(() => import("@/components/canvas/Scene").then((m) => m.Scene), {
  ssr: false,
});

/**
 * Owns the DOM→WebGL bridge: it forwards native scroll and pointer into the
 * store, tracks reduced-motion, and renders the fixed background layer — either
 * the live Scene or a static poster. Content lives above this in normal flow.
 */
export function FacetRuntime() {
  const reduced = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  const setTarget = useFacet((s) => s.setTarget);
  const setPointer = useFacet((s) => s.setPointer);
  const setReducedMotion = useFacet((s) => s.setReducedMotion);

  useEffect(() => {
    setReducedMotion(reduced);
  }, [reduced, setReducedMotion]);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (reduced) return;

    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setTarget(max > 0 ? window.scrollY / max : 0);
    };
    const onPointer = (e: PointerEvent) => {
      setPointer(
        (e.clientX / window.innerWidth) * 2 - 1,
        -((e.clientY / window.innerHeight) * 2 - 1),
      );
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pointermove", onPointer, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("resize", onScroll);
    };
  }, [reduced, setTarget, setPointer]);

  return (
    <div
      className={`fixed inset-0 z-0 ${
        reduced
          ? "opacity-100"
          : mounted
            ? "opacity-100 transition-opacity duration-1000"
            : "opacity-0"
      }`}
      aria-hidden="true"
    >
      {reduced ? <ReducedMotionPoster /> : <Scene />}
    </div>
  );
}

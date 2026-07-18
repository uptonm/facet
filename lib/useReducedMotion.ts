"use client";

import { useEffect, useState } from "react";

/**
 * Tracks `prefers-reduced-motion`. Returns `true` when the visitor has asked the
 * OS to minimize animation — the whole WebGL canvas is swapped for a static
 * poster in that case (see FacetRuntime).
 */
export function useReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReduced(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return reduced;
}

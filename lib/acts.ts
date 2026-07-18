/**
 * The four phases of the journey. Order here IS the scroll order, and each
 * act's index maps to an equal slice of scroll progress (see lib/phase.ts).
 * The DOM overlay (crawlable SEO copy) and the 3D acts both read from this one
 * source, so a rename or reorder happens in exactly one place.
 */
export const ACTS = [
  {
    id: "crystal",
    phase: "Solid",
    nav: "Crystal",
    heading: "Every facet catches a different light.",
    body: "A single refractive crystal, turning slowly in a dark studio void. This is the resting state — poised, deliberate, whole. Replace this copy with who you are.",
    accent: "#8ec5ff",
  },
  {
    id: "particles",
    phase: "Gas",
    nav: "Work",
    heading: "Then it comes apart into motion.",
    body: "The solid sublimates into a galaxy of GPU-driven particles — a field that swirls, disperses, and answers your cursor. This is the about / process section.",
    accent: "#ffb48e",
  },
  {
    id: "portals",
    phase: "Framed",
    nav: "Projects",
    heading: "The dust settles into windows.",
    body: "Particles condense into framed portals — each a live peek into its own little world. Hang your projects here; every card is a doorway.",
    accent: "#b98eff",
  },
  {
    id: "liquid",
    phase: "Liquid",
    nav: "Contact",
    heading: "And finally, everything melts.",
    body: "The frames dissolve into raymarched liquid metal that pools around your cursor before re-freezing back into the crystal. Close the loop with a way to reach you.",
    accent: "#8effc8",
  },
] as const;

export type Act = (typeof ACTS)[number];
export type ActId = Act["id"];

export const ACT_COUNT = ACTS.length;

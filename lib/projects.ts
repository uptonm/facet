/**
 * Your projects. Both the DOM list (Act 3 caption) and the 3D portal cards read
 * from here, so adding a project is a one-line change. `shape` picks the mesh
 * shown inside that portal; `color` themes the portal and its DOM label.
 */
export const PROJECTS = [
  {
    title: "Aurora",
    blurb: "Realtime WebGL data-visualization",
    href: "#",
    color: "#b98eff",
    shape: "knot",
  },
  {
    title: "Tideline",
    blurb: "Generative, audio-reactive art",
    href: "#",
    color: "#8ec5ff",
    shape: "ico",
  },
  {
    title: "Monolith",
    blurb: "3D product configurator",
    href: "#",
    color: "#8effc8",
    shape: "box",
  },
] as const;

export type Project = (typeof PROJECTS)[number];

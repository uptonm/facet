import { ACTS } from "@/lib/acts";

/**
 * Fixed nav. `mix-blend-difference` keeps it legible as the 3D background shifts
 * through light and dark phases. The wrapper is click-through so the canvas
 * still receives pointer events; only the links themselves are interactive.
 */
export function Nav() {
  return (
    <nav className="pointer-events-none fixed top-0 z-20 flex w-full items-center justify-between px-6 py-5 mix-blend-difference">
      <a href="#top" className="pointer-events-auto font-mono text-sm uppercase tracking-[0.3em]">
        facet
      </a>
      <ul className="hidden gap-6 md:flex">
        {ACTS.map((act) => (
          <li key={act.id}>
            <a
              href={`#${act.id}`}
              className="pointer-events-auto font-mono text-xs uppercase tracking-widest opacity-70 transition-opacity hover:opacity-100"
            >
              {act.nav}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

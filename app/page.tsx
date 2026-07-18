import { FacetRuntime } from "@/components/canvas/FacetRuntime";
import { Nav } from "@/components/dom/Nav";
import { Section } from "@/components/dom/Section";
import { ACTS } from "@/lib/acts";
import { PROJECTS } from "@/lib/projects";

export default function Home() {
  return (
    <>
      <FacetRuntime />
      <Nav />
      {/* Exactly one full-height section per act, so each 3D phase lines up with
          its caption. Content is click-through; interactive bits opt back in. */}
      <main id="top" className="pointer-events-none relative z-10">
        {/* Act 1 — Crystal / hero */}
        <section
          id={ACTS[0].id}
          className="flex min-h-screen flex-col items-center justify-center gap-6 px-6 text-center"
        >
          <h1 className="text-6xl font-light tracking-tight md:text-8xl">facet</h1>
          <p className="font-mono text-xs uppercase tracking-[0.35em] text-white/50">
            one crystal · many faces
          </p>
          <p className="max-w-lg text-lg font-light text-white/70">{ACTS[0].heading}</p>
          <span className="mt-8 animate-pulse font-mono text-[10px] uppercase tracking-[0.4em] text-white/40">
            scroll ↓
          </span>
        </section>

        {/* Act 2 — Particles / work */}
        <Section act={ACTS[1]} index={1} />

        {/* Act 3 — Portals / projects */}
        <Section act={ACTS[2]} index={2}>
          <ul className="mt-4 flex flex-col gap-3">
            {PROJECTS.map((p) => (
              <li key={p.title}>
                <a href={p.href} className="pointer-events-auto inline-flex items-baseline gap-3">
                  <span className="text-lg" style={{ color: p.color }}>
                    {p.title}
                  </span>
                  <span className="text-xs text-white/40">{p.blurb}</span>
                </a>
              </li>
            ))}
          </ul>
        </Section>

        {/* Act 4 — Liquid / contact */}
        <Section act={ACTS[3]} index={3}>
          <a
            href="mailto:you@example.com"
            className="pointer-events-auto mt-4 font-mono text-sm underline decoration-white/30 underline-offset-4 transition-colors hover:decoration-white"
          >
            you@example.com
          </a>
        </Section>
      </main>
    </>
  );
}

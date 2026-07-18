import { FacetRuntime } from "@/components/canvas/FacetRuntime";
import { Nav } from "@/components/dom/Nav";
import { Section } from "@/components/dom/Section";
import { ACTS } from "@/lib/acts";

export default function Home() {
  return (
    <>
      <FacetRuntime />
      <Nav />
      {/* Content sits above the fixed canvas. It's click-through so the canvas
          keeps receiving pointer events; interactive bits opt back in. */}
      <main id="top" className="pointer-events-none relative z-10">
        <header className="flex min-h-screen flex-col items-center justify-center gap-6 px-6 text-center">
          <h1 className="text-6xl font-light tracking-tight md:text-8xl">facet</h1>
          <p className="max-w-md font-mono text-xs uppercase tracking-[0.35em] text-white/50">
            one crystal · many faces
          </p>
          <span className="mt-10 animate-pulse font-mono text-[10px] uppercase tracking-[0.4em] text-white/40">
            scroll ↓
          </span>
        </header>

        {ACTS.map((act, i) => (
          <Section key={act.id} act={act} index={i} />
        ))}

        <footer className="flex min-h-[70vh] flex-col items-center justify-center gap-4 px-6 text-center">
          <p className="text-2xl font-light md:text-4xl">Let&rsquo;s build something with depth.</p>
          <a
            href="mailto:you@example.com"
            className="pointer-events-auto font-mono text-sm underline decoration-white/30 underline-offset-4 transition-colors hover:decoration-white"
          >
            you@example.com
          </a>
        </footer>
      </main>
    </>
  );
}

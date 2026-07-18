# facet

> One crystal, many faces. A Three.js portfolio starter built as a scroll-driven
> journey through four phases of matter: **crystal → particles → portals → liquid**.

Next.js 16 (App Router) · React 19 · React Three Fiber v9 · Bun · Biome.

## Quick start

```bash
bun install
bun dev            # http://localhost:3000 — scroll through the four acts
```

Scroll drives everything; move the cursor to push the particle field and poke
the liquid metal; hover the portals to open them.

## Scripts

```bash
bun dev            # dev server (Turbopack)
bun run build      # production build (Turbopack)
bun run typecheck  # tsc --noEmit
bun run lint       # biome check
bun run format     # biome format --write
bun test           # unit tests (phase math)
```

## How it's wired

Read [`DESIGN.md`](./DESIGN.md) for the full picture. The short version:

- **One persistent `<Canvas>`** fixed behind the page, mounted client-side only.
- **Scroll → `progress` (0→1) → per-act weight.** `lib/phase.ts` cross-fades
  neighbouring acts at their boundaries (the "melt"); each act self-selects from
  the store in its own `useFrame` and idles when off-screen.
- **Acts are isolated modules** in `components/acts/<id>/`. Each has an `EXTEND`
  comment marking where to go deeper without touching its neighbours.
- **Performance is built in:** `PerformanceMonitor` + `AdaptiveDpr` scale
  quality, and `prefers-reduced-motion` swaps in a static poster.

## Make it yours

1. **Copy** — edit `lib/acts.ts` (headings, body, phase labels, accent colors).
2. **Projects** — edit `lib/projects.ts` (title, blurb, link, color, portal shape);
   the DOM list and the 3D portals both read from it.
3. **Contact** — the mailto in `app/page.tsx`.
4. **Deploy URL** — set `NEXT_PUBLIC_SITE_URL` so OG/Twitter cards resolve.
5. **Go deeper** — follow any `EXTEND:` seam (custom crystal shader, text-shaped
   particles, per-portal routing).

## Deploy (Vercel)

Push to a Git repo and import it at [vercel.com/new](https://vercel.com/new) —
zero config. Or:

```bash
bunx vercel        # preview
bunx vercel --prod # production
```

## License

MIT — do whatever. Attribution appreciated, not required.

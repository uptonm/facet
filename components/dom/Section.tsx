import type { ReactNode } from "react";
import type { Act } from "@/lib/acts";

/**
 * One scroll section of crawlable copy, alternating sides, rendered as real
 * server HTML (indexable even though the canvas is client-only). One section
 * per act keeps the 3D phase aligned with its caption. `children` hangs extra
 * content (a project list, a contact link) under the body.
 */
export function Section({
  act,
  index,
  children,
}: {
  act: Act;
  index: number;
  children?: ReactNode;
}) {
  const align = index % 2 === 0 ? "items-start text-left" : "items-end text-right";
  return (
    <section
      id={act.id}
      className={`relative flex min-h-screen w-full flex-col justify-center gap-4 px-6 md:px-16 ${align}`}
    >
      <p className="font-mono text-xs uppercase tracking-[0.4em]" style={{ color: act.accent }}>
        {`0${index + 1} · ${act.phase}`}
      </p>
      <h2 className="max-w-2xl text-4xl font-light leading-tight md:text-6xl">{act.heading}</h2>
      <p className="max-w-md text-sm leading-relaxed text-white/60 md:text-base">{act.body}</p>
      {children}
    </section>
  );
}

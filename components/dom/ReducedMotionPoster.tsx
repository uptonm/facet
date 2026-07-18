/**
 * Static stand-in shown when the visitor prefers reduced motion. No canvas, no
 * animation — just a still nod to the crystal so the page still has presence.
 */
export function ReducedMotionPoster() {
  return (
    <div
      className="h-full w-full"
      style={{ background: "radial-gradient(circle at 50% 38%, #1a2440 0%, #05060a 62%)" }}
    >
      <div
        className="absolute left-1/2 top-[38%] h-56 w-56 -translate-x-1/2 -translate-y-1/2 rotate-45 rounded-3xl"
        style={{
          background: "linear-gradient(135deg, #8ec5ff, #b98eff 50%, #8effc8)",
          opacity: 0.85,
          filter: "blur(2px)",
          boxShadow: "0 0 120px 20px rgba(142, 197, 255, 0.35)",
        }}
      />
    </div>
  );
}

/** Fixed decorative background: aurora blobs, a fading grid and film grain. */
export function Backdrop() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-background">
      <div className="animate-aurora absolute -top-[30%] -left-[10%] size-[70vmax] rounded-full bg-[radial-gradient(closest-side,var(--aurora-1),transparent)] blur-3xl [animation:aurora-drift_22s_ease-in-out_infinite]" />
      <div className="animate-aurora absolute -top-[20%] right-[-20%] size-[60vmax] rounded-full bg-[radial-gradient(closest-side,var(--aurora-2),transparent)] blur-3xl [animation:aurora-drift_28s_ease-in-out_infinite_reverse]" />
      <div className="animate-aurora absolute bottom-[-35%] left-[25%] size-[60vmax] rounded-full bg-[radial-gradient(closest-side,var(--aurora-3),transparent)] blur-3xl [animation:aurora-drift_34s_ease-in-out_infinite]" />
      <div className="absolute inset-0 bg-[linear-gradient(var(--grid-line)_1px,transparent_1px),linear-gradient(90deg,var(--grid-line)_1px,transparent_1px)] bg-size-[56px_56px] mask-[radial-gradient(ellipse_80%_60%_at_50%_0%,black_30%,transparent_80%)]" />
      <div className="absolute inset-0 opacity-[0.035] mix-blend-overlay bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%22160%22 height=%22160%22><filter id=%22n%22><feTurbulence type=%22fractalNoise%22 baseFrequency=%220.9%22 numOctaves=%223%22 stitchTiles=%22stitch%22/></filter><rect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23n)%22/></svg>')]" />
    </div>
  );
}

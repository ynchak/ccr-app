/** CCR mark: a pasted column turning into an action. Same drawing as app/icon.svg. */
export function Logo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" className={className}>
      <rect width="64" height="64" rx="16" className="fill-accent" />
      <g className="text-accent-foreground">
        <rect x="13" y="13" width="18" height="38" rx="6" fill="currentColor" fillOpacity=".3" />
        <g fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="5.5">
          <path d="M18.5 23h7M18.5 32h7M18.5 41h7" />
          <path d="M36 32h14M43 25l7 7-7 7" />
        </g>
      </g>
    </svg>
  );
}

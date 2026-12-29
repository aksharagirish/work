export function SpirographMotif({ className = '' }: { className?: string }) {
  // Subtle geometric spirograph/lattice motif inspired by teal/cyan conference brochure geometry
  const rings = Array.from({ length: 18 }, (_, i) => i * 20);

  return (
    <svg
      viewBox="0 0 420 420"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      <g transform="translate(210 210)">
        {rings.map((deg) => (
          <ellipse
            key={deg}
            rx="168"
            ry="64"
            transform={`rotate(${deg})`}
            stroke="currentColor"
            strokeWidth="0.9"
            strokeOpacity="0.32"
          />
        ))}
        <circle r="176" stroke="currentColor" strokeWidth="0.75" strokeOpacity="0.22" />
        <circle r="120" stroke="currentColor" strokeWidth="0.75" strokeOpacity="0.2" strokeDasharray="3 5" />
        <circle r="58" stroke="currentColor" strokeWidth="0.9" strokeOpacity="0.28" />
        <circle r="4" fill="currentColor" fillOpacity="0.45" />
      </g>
    </svg>
  );
}

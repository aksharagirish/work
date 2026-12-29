interface TopicGlyphProps {
  number: string;
  className?: string;
}

export function TopicGlyph({ number, className = 'w-11 h-11' }: TopicGlyphProps) {
  const common = {
    viewBox: '0 0 48 48',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.5,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    className,
    'aria-hidden': true,
  };

  switch (number) {
    case '01': // Abstract Algebra — symmetric cyclic group / hexagon isomorphism
      return (
        <svg {...common}>
          <polygon points="24,6 40,15 40,33 24,42 8,33 8,15" />
          <polygon points="24,14 33,29 15,29" strokeOpacity="0.65" />
          <circle cx="24" cy="6" r="2" fill="currentColor" stroke="none" />
          <circle cx="40" cy="33" r="2" fill="currentColor" stroke="none" />
          <circle cx="8" cy="33" r="2" fill="currentColor" stroke="none" />
        </svg>
      );
    case '02': // Lattice, Multivariate & Isogeny — skewed basis lattice grid
      return (
        <svg {...common}>
          <line x1="8" y1="36" x2="36" y2="28" strokeOpacity="0.45" />
          <line x1="12" y1="22" x2="40" y2="14" strokeOpacity="0.45" />
          <line x1="12" y1="38" x2="20" y2="10" strokeOpacity="0.45" />
          <line x1="28" y1="34" x2="36" y2="6" strokeOpacity="0.45" />
          <line x1="12" y1="35" x2="30" y2="17" stroke="#1D8A99" strokeWidth="2" />
          <circle cx="12" cy="35" r="2.2" fill="currentColor" stroke="none" />
          <circle cx="26" cy="31" r="2" fill="currentColor" stroke="none" />
          <circle cx="16" cy="21" r="2" fill="currentColor" stroke="none" />
          <circle cx="30" cy="17" r="2.4" fill="#1D8A99" stroke="none" />
        </svg>
      );
    case '03': // Linear Algebra in Spectral Threat Analysis — matrix brackets + eigen spectrum
      return (
        <svg {...common}>
          <path d="M11 10H6V38H11" />
          <path d="M37 10H42V38H37" />
          <line x1="15" y1="16" x2="21" y2="16" />
          <line x1="27" y1="16" x2="33" y2="16" strokeOpacity="0.5" />
          <line x1="15" y1="24" x2="21" y2="24" strokeOpacity="0.5" />
          <line x1="27" y1="24" x2="33" y2="24" />
          <line x1="15" y1="32" x2="21" y2="32" strokeOpacity="0.4" />
          <line x1="27" y1="32" x2="33" y2="32" />
          <circle cx="18" cy="16" r="2" fill="#1D8A99" stroke="none" />
          <circle cx="30" cy="24" r="2" fill="#1D8A99" stroke="none" />
        </svg>
      );
    case '04': // Coding Theory & Error Correction — Venn parity circles
      return (
        <svg {...common}>
          <circle cx="24" cy="18" r="10" />
          <circle cx="17" cy="29" r="10" strokeOpacity="0.7" />
          <circle cx="31" cy="29" r="10" strokeOpacity="0.7" />
          <circle cx="24" cy="25" r="2.2" fill="#1D8A99" stroke="none" />
        </svg>
      );
    case '05': // Functional Analysis — orthogonal axes + harmonic signal operator
      return (
        <svg {...common}>
          <line x1="6" y1="36" x2="42" y2="36" strokeOpacity="0.45" />
          <line x1="8" y1="10" x2="8" y2="40" strokeOpacity="0.45" />
          <path d="M8 26 C13 10, 18 10, 22 25 C26 38, 30 16, 34 12 C37 10, 39 22, 42 24" stroke="#1D8A99" strokeWidth="1.8" />
          <line x1="34" y1="12" x2="34" y2="36" strokeDasharray="2.5 2.5" strokeOpacity="0.6" />
        </svg>
      );
    case '06': // Dynamical Systems & Control Theory — phase portrait spiral
      return (
        <svg {...common}>
          <line x1="6" y1="24" x2="42" y2="24" strokeOpacity="0.35" />
          <line x1="24" y1="6" x2="24" y2="42" strokeOpacity="0.35" />
          <path d="M40 24 C40 33, 33 40, 24 40 C13 40, 8 31, 8 23 C8 14, 15 9, 23 9 C30 9, 35 15, 35 22 C35 28, 30 32, 25 32 C20 32, 16 28, 16 24 C16 20, 20 17, 23 17" />
          <circle cx="24" cy="24" r="2.2" fill="#1D8A99" stroke="none" />
        </svg>
      );
    case '07': // Epidemiological Models (ODE/PDE) — coupled SIR trajectories
      return (
        <svg {...common}>
          <line x1="6" y1="38" x2="42" y2="38" strokeOpacity="0.45" />
          <path d="M6 12 C18 13, 24 34, 42 36" strokeOpacity="0.5" />
          <path d="M6 36 C16 34, 18 12, 24 12 C30 12, 33 34, 42 36" stroke="#1D8A99" strokeWidth="1.9" />
          <path d="M6 37 C22 37, 27 16, 42 14" strokeDasharray="3 2.5" />
        </svg>
      );
    case '08': // Combinatorial & Fuzzy Optimization — overlapping membership curves
      return (
        <svg {...common}>
          <line x1="6" y1="37" x2="42" y2="37" strokeOpacity="0.45" />
          <polyline points="6,37 16,13 28,37" />
          <polyline points="16,37 26,13 38,37" stroke="#1D8A99" strokeWidth="1.8" />
          <polyline points="26,37 36,13 42,27" strokeOpacity="0.55" />
          <line x1="6" y1="13" x2="42" y2="13" strokeDasharray="2.5 3" strokeOpacity="0.35" />
        </svg>
      );
    case '09': // Spectral Graph Theory — connected graph Laplacian nodes
      return (
        <svg {...common}>
          <line x1="10" y1="16" x2="26" y2="10" />
          <line x1="10" y1="16" x2="18" y2="34" />
          <line x1="26" y1="10" x2="38" y2="20" />
          <line x1="26" y1="10" x2="18" y2="34" strokeOpacity="0.6" />
          <line x1="18" y1="34" x2="36" y2="36" />
          <line x1="38" y1="20" x2="36" y2="36" />
          <line x1="26" y1="10" x2="36" y2="36" strokeOpacity="0.35" strokeDasharray="2 2" />
          <circle cx="10" cy="16" r="3" fill="#fff" />
          <circle cx="26" cy="10" r="3" fill="#1D8A99" stroke="none" />
          <circle cx="38" cy="20" r="3" fill="#fff" />
          <circle cx="18" cy="34" r="3" fill="#fff" />
          <circle cx="36" cy="36" r="3" fill="#1D8A99" stroke="none" />
        </svg>
      );
    case '10': // Topological Data Analysis — simplicial complex with filled 2-simplex
      return (
        <svg {...common}>
          <polygon points="8,32 22,10 30,28" fill="#1D8A99" fillOpacity="0.14" stroke="#1D8A99" />
          <line x1="22" y1="10" x2="40" y2="16" />
          <line x1="30" y1="28" x2="40" y2="16" />
          <line x1="30" y1="28" x2="36" y2="40" />
          <line x1="8" y1="32" x2="36" y2="40" strokeOpacity="0.55" />
          <circle cx="8" cy="32" r="2.2" fill="currentColor" stroke="none" />
          <circle cx="22" cy="10" r="2.2" fill="currentColor" stroke="none" />
          <circle cx="30" cy="28" r="2.2" fill="#1D8A99" stroke="none" />
          <circle cx="40" cy="16" r="2.2" fill="currentColor" stroke="none" />
          <circle cx="36" cy="40" r="2.2" fill="currentColor" stroke="none" />
        </svg>
      );
    case '11': // Extreme Value Theory — heavy-tail distribution curve
    default:
      return (
        <svg {...common}>
          <line x1="6" y1="37" x2="42" y2="37" strokeOpacity="0.45" />
          <path d="M6 36 C12 35, 14 10, 20 10 C25 10, 27 29, 42 33" />
          <path d="M31 28 L31 37 L42 37 L42 33 C37 32, 34 30, 31 28 Z" fill="#1D8A99" fillOpacity="0.22" stroke="none" />
          <line x1="31" y1="14" x2="31" y2="37" stroke="#1D8A99" strokeDasharray="2.5 2.5" />
        </svg>
      );
  }
}

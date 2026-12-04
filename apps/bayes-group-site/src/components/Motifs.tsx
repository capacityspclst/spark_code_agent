import * as React from 'react';
import { THEME } from '../theme/tokens';

/*
 * Scientific motifs: original, lightweight SVG. Colours come from the brand tokens.
 * No inline style attributes (the CSP has no 'unsafe-inline'); motion lives in global.css
 * and is switched off under prefers-reduced-motion, which leaves every motif in its final state.
 */

/** Path for a normal density curve scaled into a box. */
export function gaussianPath(
  mean: number,
  sd: number,
  { x0, x1, baseline, height, steps = 96 }: { x0: number; x1: number; baseline: number; height: number; steps?: number },
): string {
  const pts: string[] = [];
  for (let i = 0; i <= steps; i += 1) {
    const x = x0 + ((x1 - x0) * i) / steps;
    const z = (x - mean) / sd;
    const y = baseline - height * Math.exp(-0.5 * z * z);
    pts.push(`${i === 0 ? 'M' : 'L'}${x.toFixed(1)} ${y.toFixed(1)}`);
  }
  return pts.join(' ');
}

// Evidence points (x positions) clustered around the posterior mean. Fixed, so server and client render the same.
const EVIDENCE = [318, 352, 371, 389, 402, 410, 421, 433, 446, 458, 479, 512];

/**
 * Hero visual: a wide prior belief, evidence arriving, and the sharper posterior it produces.
 * Decorative here (the hero text carries the meaning); the caption below it is real text.
 */
export function EvidenceUpdateChart({ className }: { className?: string }) {
  const box = { x0: 24, x1: 616, baseline: 300 };
  const prior = gaussianPath(270, 120, { ...box, height: 120 });
  const posterior = gaussianPath(418, 52, { ...box, height: 236 });
  return (
    <svg
      className={`evidence-chart${className ? ` ${className}` : ''}`}
      viewBox="0 0 640 340"
      aria-hidden="true"
      focusable="false"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {/* grid */}
      <g className="ec-grid" stroke={THEME.indigoOnDark} strokeWidth="1">
        {[60, 120, 180, 240].map((y) => (
          <path key={y} d={`M24 ${y}H616`} opacity="0.1" />
        ))}
        {[120, 220, 320, 420, 520].map((x) => (
          <path key={x} d={`M${x} 40V300`} opacity="0.07" />
        ))}
      </g>
      {/* prior: wide, uncertain */}
      <path className="ec-prior" d={prior} stroke={THEME.indigoOnDark} strokeWidth="2.5" strokeDasharray="6 8" opacity="0.85" />
      {/* posterior: sharper, shifted by the evidence */}
      <path className="ec-posterior-fill" d={`${posterior} L616 300 L24 300 Z`} fill={THEME.amber} opacity="0.12" />
      <path className="ec-posterior" d={posterior} stroke={THEME.amber} strokeWidth="3.5" pathLength={1} />
      {/* posterior mean */}
      <path className="ec-mean" d="M418 300V58" stroke={THEME.amberOnDark} strokeWidth="1.5" strokeDasharray="3 6" />
      {/* axis */}
      <path d="M24 300H616" stroke={THEME.mutedOnDark} strokeWidth="1.5" opacity="0.6" />
      {/* evidence ticks */}
      <g className="ec-evidence">
        {EVIDENCE.map((x, i) => (
          <circle key={x} className="ec-dot" cx={x} cy={318} r={4.5} fill={THEME.white} opacity={0.9 - (i % 3) * 0.12} />
        ))}
      </g>
    </svg>
  );
}

/** Large, faint overlapping curves for dark bands. */
export function BellCurveMotif({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 1200 400"
      preserveAspectRatio="xMidYMax slice"
      aria-hidden="true"
      focusable="false"
      fill="none"
      strokeWidth="2"
    >
      <path d="M-50 380 C150 380 250 60 450 60 S750 380 950 380" stroke={THEME.indigoOnDark} opacity="0.1" />
      <path d="M100 380 C300 380 400 100 600 100 S900 380 1100 380" stroke={THEME.indigoOnDark} opacity="0.1" />
      <path d="M300 380 C500 380 600 20 800 20 S1100 380 1300 380" stroke={THEME.amber} opacity="0.14" />
      <path d="M0 380H1200" stroke={THEME.indigoOnDark} opacity="0.1" />
    </svg>
  );
}

/** Fine data-grid pattern. */
export function DataGridMotif({ className }: { className?: string }) {
  const id = `grid-${React.useId().replace(/[^a-zA-Z0-9]/g, '')}`;
  return (
    <svg className={className} width="100%" height="100%" aria-hidden="true" focusable="false">
      <defs>
        <pattern id={id} width="32" height="32" patternUnits="userSpaceOnUse">
          <path d="M32 0H0V32" fill="none" stroke={THEME.indigoOnDark} strokeWidth="1" opacity="0.08" />
          <circle cx="0" cy="0" r="1.5" fill={THEME.indigoOnDark} opacity="0.14" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}

/** Small prior/posterior illustration (404 page). */
export function BellCurveIllustration({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 300 150" aria-hidden="true" focusable="false" fill="none" strokeLinecap="round">
      <path d="M10 130H290" stroke={THEME.border} strokeWidth="2" />
      <path d={gaussianPath(120, 55, { x0: 10, x1: 290, baseline: 130, height: 70 })} stroke={THEME.slate} strokeWidth="2.5" strokeDasharray="5 7" />
      <path d={gaussianPath(175, 24, { x0: 10, x1: 290, baseline: 130, height: 110 })} stroke={THEME.indigo} strokeWidth="4" />
      <path d="M175 20V130" stroke={THEME.amber} strokeWidth="2" strokeDasharray="4 6" />
    </svg>
  );
}

/** Two interlocking loops: people and AI improving each other. */
export function CollaborationLoop({ className, onDark = false }: { className?: string; onDark?: boolean }) {
  const people = onDark ? THEME.indigoOnDark : THEME.indigo;
  return (
    <svg className={className} viewBox="0 0 360 180" aria-hidden="true" focusable="false" fill="none" strokeLinecap="round">
      <path d="M180 90 C150 30 40 30 40 90 C40 150 150 150 180 90" stroke={people} strokeWidth="5" />
      <path d="M180 90 C210 30 320 30 320 90 C320 150 210 150 180 90" stroke={THEME.amber} strokeWidth="5" />
      <path className="cl-arrow" d="M96 40 l12 -6 -4 12" stroke={people} strokeWidth="4" strokeLinejoin="round" />
      <path className="cl-arrow" d="M264 140 l-12 6 4 -12" stroke={THEME.amber} strokeWidth="4" strokeLinejoin="round" />
      <circle cx="180" cy="90" r="9" fill={onDark ? THEME.amber : THEME.navy} />
    </svg>
  );
}

/** Connected systems: nodes joined through one orchestrating hub. */
export function NetworkGraph({ className }: { className?: string }) {
  const nodes: Array<[number, number]> = [
    [60, 60], [60, 150], [60, 240], [300, 50], [300, 150], [300, 250],
  ];
  const hub: [number, number] = [180, 150];
  return (
    <svg className={className} viewBox="0 0 360 300" aria-hidden="true" focusable="false" fill="none" strokeLinecap="round">
      {nodes.map(([x, y]) => (
        <path key={`l${x}-${y}`} d={`M${hub[0]} ${hub[1]}L${x} ${y}`} stroke={THEME.indigoOnDark} strokeWidth="2" opacity="0.55" />
      ))}
      <path d="M60 60L60 150M300 150L300 250" stroke={THEME.indigoOnDark} strokeWidth="1.5" strokeDasharray="3 6" opacity="0.5" />
      {nodes.map(([x, y], i) => (
        <rect key={`n${x}-${y}`} x={x - 22} y={y - 16} width="44" height="32" rx="4" fill={THEME.navyRaised} stroke={i < 3 ? THEME.indigoOnDark : THEME.amber} strokeWidth="2" />
      ))}
      <circle cx={hub[0]} cy={hub[1]} r="30" fill={THEME.navy} stroke={THEME.amber} strokeWidth="3" />
      <circle cx={hub[0]} cy={hub[1]} r="8" fill={THEME.amber} />
    </svg>
  );
}

/** Small brand illustration for a service section, on a navy panel. */
export function ServiceArt({ kind, className }: { kind: string; className?: string }) {
  let art: React.ReactNode;
  if (kind === 'training') art = <CollaborationLoop onDark className="service-art__svg service-art__svg--loop" />;
  else if (kind === 'custom-development') art = <NetworkGraph className="service-art__svg" />;
  else art = <EvidenceUpdateChart className="service-art__svg" />;
  return (
    <div className={`${className ?? ''} on-dark`} aria-hidden="true">
      {art}
    </div>
  );
}

export default { EvidenceUpdateChart, BellCurveMotif, DataGridMotif, BellCurveIllustration, CollaborationLoop, NetworkGraph, ServiceArt };

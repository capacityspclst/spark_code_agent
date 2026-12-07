import * as React from 'react';
import type { ResearchFigure as Figure } from '../content/research';
import { useReveal } from './Illustrations';

/*
 * The published numbers of one research finding as a small figure (docs/brand-and-design-system.md, "Research figures").
 * Form: one ratio is a meter, several are a bar list on one 0-100% scale (one series, so no legend), the EU AI Act is a
 * dated list. Color: emphasis, not categories: the bar the finding is about in indigo, context bars a lighter step of
 * the same indigo, tracks the indigo tint. Every value is printed as text beside its bar, so nothing depends on color
 * or hover. Bars are SVG rects with percentage widths (no style attributes, CSP), aria-hidden; the text carries the
 * meaning. Motion: bars grow once from the baseline when the figure scrolls into view; reduced motion shows them still.
 */

/** A bar on the shared scale: square at the baseline, 4px rounded at the data end. */
function Bar({ pct, focus, step }: { pct: number; focus: boolean; step: number }) {
  const w = `${Math.max(0, Math.min(100, pct))}%`;
  const cls = `rf-bar__fill${focus ? ' rf-bar__fill--focus' : ''}`;
  return (
    <svg className="rf-bar" aria-hidden="true" focusable="false">
      <rect className="rf-bar__track" x="0" y="0" width="100%" height="100%" rx="4" />
      <rect className="rf-bar__track" x="0" y="0" width="4" height="100%" />
      <g className={`ha-grow-x d${step}`}>
        <rect className={cls} x="0" y="0" width={w} height="100%" rx="4" />
        <rect className={cls} x="0" y="0" width={pct >= 2 ? '4' : '0'} height="100%" />
      </g>
    </svg>
  );
}

export default function ResearchFigure({ figure }: { figure: Figure }) {
  const [ref, reveal] = useReveal<HTMLElement>();

  if (figure.kind === 'dates') {
    return (
      <figure ref={ref} className={`research-fig research-fig--dates reveal${reveal}`}>
        <ol className="rf-dates">
          {figure.dates.map((d, i) => (
            <li key={d.iso} className={`ha-in d${i + 1}`}>
              <time dateTime={d.iso}>{d.label}</time>
              <span>{d.text}</span>
            </li>
          ))}
        </ol>
      </figure>
    );
  }

  if (figure.kind === 'functions') {
    return (
      <figure ref={ref} className={`research-fig research-fig--functions reveal${reveal}`}>
        <ol className="rf-functions">
          {figure.steps.map((s, i) => (
            <li key={s} className={`ha-in d${i + 1}`}>
              {s}
            </li>
          ))}
        </ol>
        <p className={`rf-functions__across ha-in d${figure.steps.length + 1}`}>
          {figure.across}
          <span className="visually-hidden"> applies across all three</span>
        </p>
      </figure>
    );
  }

  const max = figure.max ?? 100;
  return (
    <figure ref={ref} className={`research-fig reveal${reveal}`}>
      {figure.caption && <figcaption className="research-fig__caption">{figure.caption}</figcaption>}
      <ul className="rf-bars">
        {figure.bars.map((b, i) => (
          <li key={b.label} className="rf-bars__row">
            <span className="rf-bars__label">{b.label}</span>
            <span className={`rf-bars__value${b.focus ? ' rf-bars__value--focus' : ''}`}>{b.display}</span>
            <Bar pct={(b.value / max) * 100} focus={!!b.focus} step={i + 1} />
          </li>
        ))}
      </ul>
    </figure>
  );
}

import * as React from 'react';
import { Link } from 'react-router-dom';
import { CITATIONS, getResearch } from '../content/research';
import ExternalLink from './ExternalLink';

/** One research finding next to the pitch: the figure, what it measures, the source and a link to the research page. */
export default function ResearchCitation({ page, className }: { page: keyof typeof CITATIONS | string; className?: string }) {
  const cite = CITATIONS[page];
  if (!cite) return null;
  const r = getResearch(cite.id);
  return (
    <aside className={`research-cite${className ? ` ${className}` : ''}`} aria-label="Research">
      <p className="research-cite__stat">{cite.stat}</p>
      <div className="research-cite__body">
        <p className="research-cite__text">{cite.text}</p>
        <p className="research-cite__source">
          Source: <ExternalLink href={r.href}>{r.source}, {r.report}</ExternalLink>
          <span aria-hidden="true"> · </span>
          <Link to={`/insights/research#${r.id}`}>What the research says</Link>
        </p>
      </div>
    </aside>
  );
}

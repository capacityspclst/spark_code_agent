import * as React from 'react';
import { Link } from 'react-router-dom';
import { RESEARCH_REVIEWED, RESEARCH_THEMES } from '../content/research';
import { ArrowIcon } from './Icons';
import ExternalLink from './ExternalLink';
import ResearchFigure from './ResearchFigure';

/** The research findings on /insights: a note on how to read them, then one section per theme. */
export default function ResearchSections() {
  return (
    <>
      <section className="section section-tight" aria-label="About the research">
        <div className="container research-intro">
          <p>
            We summarize each finding in our own words; the figures are as the publisher reports them. The publishers
            don't endorse The Bayes Group.
          </p>
          <p className="research-intro__reviewed">
            Last reviewed <time dateTime={RESEARCH_REVIEWED.iso}>{RESEARCH_REVIEWED.label}</time>
          </p>
        </div>
      </section>

      {RESEARCH_THEMES.map((t, idx) => (
        <section
          key={t.id}
          id={t.id}
          className={`section research-theme${idx % 2 === 0 ? ' section-alt' : ''}`}
          aria-labelledby={`${t.id}-title`}
        >
          <div className="container">
            {idx === 0 && <p className="eyebrow">What the research says</p>}
            <h2 id={`${t.id}-title`}>{t.title}</h2>
            <ul className={`research-grid research-grid--n${t.items.length}`}>
              {t.items.map((r) => (
                <li key={r.id} id={r.id} className="research-card">
                  <p className="research-card__source">
                    {r.source} <span aria-hidden="true">·</span> {r.date}
                  </p>
                  <h3>{r.finding}</h3>
                  {r.figure && <ResearchFigure figure={r.figure} />}
                  <p>{r.detail}</p>
                  <p className="research-card__why">
                    <span>Why it matters</span> {r.why}
                  </p>
                  <div className="research-card__links">
                    <ExternalLink href={r.href} className="research-card__report">
                      {r.report}
                    </ExternalLink>
                    <Link to={r.related.to} className="text-link">
                      {r.related.label} <ArrowIcon />
                    </Link>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ))}
    </>
  );
}

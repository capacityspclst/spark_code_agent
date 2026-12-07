import * as React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useDocumentTitle } from '../lib/useDocumentTitle';
import { RESEARCH_REVIEWED, RESEARCH_THEMES } from '../content/research';
import { DataGridMotif } from '../components/Motifs';
import { ArrowIcon } from '../components/Icons';
import ExternalLink from '../components/ExternalLink';
import CtaBand from '../components/CtaBand';

export default function ResearchPage() {
  const { pathname } = useLocation();
  useDocumentTitle(pathname);
  return (
    <div className="research-page">
      <section className="page-hero hero band-navy" aria-labelledby="research-title">
        <DataGridMotif className="band-motif" />
        <div className="container band-content">
          <nav aria-label="Breadcrumb" className="breadcrumb breadcrumb--on-dark">
            <Link to="/insights">Insights</Link> <span aria-hidden="true">/</span> <span aria-current="page">What the research says</span>
          </nav>
          <p className="eyebrow">Research</p>
          <h1 id="research-title">What the research says</h1>
          <p className="lead">
            Independent research on what AI is delivering, where it goes wrong and what it costs. Each finding links to the original report.
          </p>
          <nav aria-label="Themes on this page" className="jump-links">
            <ul>
              {RESEARCH_THEMES.map((t) => (
                <li key={t.id}>
                  <a href={`#${t.id}`}>{t.title}</a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </section>

      <section className="section section-tight" aria-label="About these findings">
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
            <h2 id={`${t.id}-title`}>{t.title}</h2>
            <ul className={`research-grid research-grid--n${t.items.length}`}>
              {t.items.map((r) => (
                <li key={r.id} id={r.id} className="research-card">
                  <p className="research-card__source">
                    {r.source} <span aria-hidden="true">·</span> {r.date}
                  </p>
                  <h3>{r.finding}</h3>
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

      <CtaBand />
    </div>
  );
}

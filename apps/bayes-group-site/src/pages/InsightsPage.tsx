import * as React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ARTICLES } from '../content/insights';
import ArticleCard from '../components/ArticleCard';
import CtaBand from '../components/CtaBand';
import { DataGridMotif } from '../components/Motifs';
import { useDocumentTitle } from '../lib/useDocumentTitle';

export default function InsightsPage() {
  const { pathname } = useLocation();
  useDocumentTitle(pathname);
  return (
    <div className="insights-page">
      <section className="page-hero hero band-navy">
        <DataGridMotif className="band-motif" />
        <div className="container band-content">
          <p className="eyebrow">INSIGHTS</p>
          <h1>Insights</h1>
          <p className="lead">Practical, evidence-driven thinking on putting AI to work.</p>
        </div>
      </section>
      <section className="section section-surface">
        <div className="container">
          <div className="article-grid">
            {ARTICLES.map((a) => (
              <ArticleCard key={a.slug} article={a} level="h2" />
            ))}
          </div>
        </div>
      </section>
      <section className="section" aria-labelledby="research-teaser-title">
        <div className="container research-teaser">
          <div>
            <p className="eyebrow">Research</p>
            <h2 id="research-teaser-title">What the research says</h2>
            <p>Independent findings on AI returns, shadow AI, security, regulation and AI spend, each linked to the original report.</p>
          </div>
          <Link to="/insights/research" className="btn btn-primary">
            Read the findings
          </Link>
        </div>
      </section>
      <CtaBand />
    </div>
  );
}

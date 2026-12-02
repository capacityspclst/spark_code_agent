import * as React from 'react';
import { useLocation } from 'react-router-dom';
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
      <section className="page-hero band-navy" aria-labelledby="insights-hero">
        <DataGridMotif className="band-motif" />
        <div className="container band-content">
          <p className="eyebrow">INSIGHTS</p>
          <h1 id="insights-hero">Insights</h1>
          <p className="lead">Practical, evidence-driven thinking on putting AI to work.</p>
        </div>
      </section>
      <section className="section section-surface" aria-label="Articles">
        <div className="container">
          <div className="article-grid">
            {ARTICLES.map((a) => (
              <ArticleCard key={a.slug} article={a} level="h2" />
            ))}
          </div>
        </div>
      </section>
      <CtaBand />
    </div>
  );
}

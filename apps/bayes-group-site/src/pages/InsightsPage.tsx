import * as React from 'react';
import { Link } from 'react-router-dom';
import { ARTICLES, readingMinutes } from '../content/insights';
import { formatArticleDate } from '../lib/formatDate';
import ArticleCard from '../components/ArticleCard';
import CtaBand from '../components/CtaBand';

import { useDocumentTitle } from '../lib/useDocumentTitle';

export default function InsightsPage() {
  useDocumentTitle('/insights');
  // newest first already order
  const latest = ARTICLES;
  const newestDate = latest[0].date; // all same in this task
  return (
    <div className="insights-page">
      {/* Page band */}
      <section className="section band-navy" aria-label="Insights">
        <div className="container">
          <p className="eyebrow">INSIGHTS</p>
          <h1>Insights</h1>
          <p className="lead">Practical, evidence-driven thinking on putting AI to work.</p>
        </div>
      </section>
      {/* Articles list */}
      <section className="section" aria-label="Insights list">
        <div className="container">
          <div className="article-grid" style={{ display: 'grid', gap: '24px' }}>
            {latest.map((a) => (
              <ArticleCard
                key={a.slug}
                article={a}
                level="h2"
              />
            ))}
          </div>
        </div>
      </section>
      {/* CTA band */}
      <CtaBand />
    </div>
  );
}

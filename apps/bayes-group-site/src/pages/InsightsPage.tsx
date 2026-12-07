import * as React from 'react';
import { useLocation } from 'react-router-dom';
import { ARTICLES } from '../content/insights';
import { RESEARCH_THEMES } from '../content/research';
import ArticleCard from '../components/ArticleCard';
import CtaBand from '../components/CtaBand';
import ResearchSections from '../components/ResearchSections';
import { DataGridMotif } from '../components/Motifs';
import { useDocumentTitle } from '../lib/useDocumentTitle';
import { HeroArt } from '../components/Illustrations';

// Insights (Phase 5, founder 2026-12-07): independent research first, our own articles after it.
export default function InsightsPage() {
  const { pathname } = useLocation();
  useDocumentTitle(pathname);
  return (
    <div className="insights-page">
      <section className="page-hero hero band-navy" aria-labelledby="insights-title">
        <DataGridMotif className="band-motif" />
        <div className="container band-content page-hero__grid">
          <div className="page-hero__text">
            <p className="eyebrow">INSIGHTS</p>
            <h1 id="insights-title">Insights</h1>
            <p className="lead">
              What independent research says about AI returns, risk and cost, with each finding linked to the original
              report. Then our own practical guidance.
            </p>
            <nav aria-label="Sections on this page" className="jump-links">
              <ul>
                {RESEARCH_THEMES.map((t) => (
                  <li key={t.id}>
                    <a href={`#${t.id}`}>{t.title}</a>
                  </li>
                ))}
                <li>
                  <a href="#articles">Our articles</a>
                </li>
              </ul>
            </nav>
          </div>
          <HeroArt name="insights" />
        </div>
      </section>

      <ResearchSections />

      <section className="section section-surface" id="articles" aria-labelledby="articles-title">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">Articles</p>
            <h2 id="articles-title">Our articles</h2>
            <p className="section-head__intro">Practical guidance from our own work on putting AI to work.</p>
          </div>
          <div className="article-grid">
            {ARTICLES.map((a) => (
              <ArticleCard key={a.slug} article={a} level="h3" />
            ))}
          </div>
        </div>
      </section>
      <CtaBand />
    </div>
  );
}

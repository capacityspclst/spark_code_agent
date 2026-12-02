import * as React from 'react';
import { useLocation } from 'react-router-dom';
import { useDocumentTitle } from '../lib/useDocumentTitle';
import { CTA } from '../content/site';
import { Link } from 'react-router-dom';
import { Wordmark } from '../components/Wordmark';
import { BellCurveMotif } from '../components/Motifs';

export default function ProductsPage() {
  const { pathname } = useLocation();
  useDocumentTitle(pathname);

  return (
    <div className="products-page">
      {/* Header band */}
      <section className="page-hero band-navy" aria-label="Products">
        <BellCurveMotif className="band-motif" />
        <div className="container band-content">
          <p className="eyebrow">PRODUCTS</p>
          <h1>Products</h1>
          <p className="lead">Software we build, run and release as open source.</p>
        </div>
      </section>
      {/* Minimal content placeholder */}
      <section className="section" id="posterra">
        <div className="container">
          <span className="tag">Open source · Apache-2.0</span>
          <h2>Posterra</h2>
          <p className="muted">The control plane for all AI use</p>
          <p>Most organizations already use AI in dozens of places: sanctioned chatbots, shadow SaaS apps, scripts calling model APIs directly, and agents built by enthusiastic citizen developers. Few can say what it all costs, who owns which agent, or what data it touches.</p>
          <p>Posterra gives people a safe place to build, and gives IT one place to run all of it.</p>
          <div className="button-group" style={{ display: 'flex', gap: 'var(--space-3)', flexWrap: 'wrap' }}>
            <a
              className="btn btn-primary"
              href="https://github.com/capacityspclst/posterra"
              target="_blank"
              rel="noopener noreferrer"
            >
              View Posterra on GitHub<span className="visually-hidden"> (opens in a new tab)</span>
            </a>
            <Link to="/contact" className="btn btn-secondary">Talk to us about Posterra</Link>
          </div>
          <img
            src="/images/posterra-ai-ledger.png"
            width="1300"
            height="1000"
            alt="Posterra AI ledger: every AI cost charged to a cost center"
            loading="lazy"
          />
        </div>
      </section>
      {/* Closing CTA band reusing Systems CTA */}
      <section className="cta-band band-navy-deep">
        <div className="container band-content">
          <p className="eyebrow">Next step</p>
          <h2>{CTA.label}</h2>
          <Link to={CTA.to} className="btn btn-on-dark">{CTA.label}</Link>
        </div>
      </section>
    </div>
  );
}

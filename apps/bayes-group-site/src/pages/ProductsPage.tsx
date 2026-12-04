import * as React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useDocumentTitle } from '../lib/useDocumentTitle';
import { CTA } from '../content/site';
import { POSTERRA, POSTERRA_DEMO_URL, AUDIENCE, INSIDE, GALLERY, RUNS } from '../content/products';
import { SYSTEMS_CTA } from '../content/systems';
import { ArrowIcon, CheckIcon } from '../components/Icons';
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

      {/* Posterra intro */}
      <section className="section" id="posterra">
        <div className="container">
          <div className="card posterra-panel">
            <div className="posterra-text">
              <span className="tag">{POSTERRA.tag}</span>
              <h2>{POSTERRA.name}</h2>
              <p className="muted">{POSTERRA.subtitle}</p>
              <p>{POSTERRA.description}</p>
              <p>{POSTERRA.description2}</p>
              <div className="button-group">
                <a
                  className="btn btn-primary"
                  href={POSTERRA_DEMO_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Try the live demo<span className="visually-hidden"> (opens in a new tab)</span>
                </a>
                <a
                  className="btn btn-primary"
                  href={POSTERRA.github.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {POSTERRA.github.label}<span className="visually-hidden"> (opens in a new tab)</span>
                </a>
                <Link to="/contact" className="btn btn-secondary">Talk to us about Posterra</Link>
              </div>
              <Link to="/engagements#managed-ai-operations" className="text-link products-run-link">
                Have us run it for you <ArrowIcon />
              </Link>
            </div>
            <img
              src={POSTERRA.image.src}
              width={POSTERRA.image.width}
              height={POSTERRA.image.height}
              alt={POSTERRA.image.alt}
              loading="lazy"
            />
          </div>
        </div>
      </section>

      {/* Audience cards */}
      <section className="section" id="audience">
        <div className="container">
          <div className="card-grid">
            {AUDIENCE.map((group) => (
              <div key={group.title} className="card">
                <h3>{group.title}</h3>
                <ul className="icon-list">
                  {group.items.map((it, i) => (
                    <li key={i}>
                      <span className="icon-bullet"><CheckIcon size={20} /></span>
                      <span>{it}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What's inside */}
      <section className="section" id="inside">
        <div className="container">
          <p className="eyebrow">WHAT'S INSIDE</p>
          <h2>Build, see and govern in one platform</h2>
          <div className="inside-grid">
            {INSIDE.map((col) => (
              <div key={col.heading} className="card">
                <h3>{col.heading}</h3>
                <ul className="icon-list">
                  {col.items.map((it, i) => (
                    <li key={i}>
                      <strong>{it.name}</strong> {it.text}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="section" id="gallery">
        <div className="container">
          <h2>A look inside</h2>
          <div className="gallery-grid">
            {GALLERY.map((fig, i) => (
              <figure key={i}>
                <img src={fig.src} width={fig.width} height={fig.height} alt={fig.alt} loading="lazy" />
                <figcaption>{fig.caption}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Runs where you do */}
      <section className="section section-surface" id="runs">
        <div className="container">
          <h2>{RUNS.heading}</h2>
          <p>{RUNS.text}</p>
          <p className="monospace muted">{RUNS.builtOn}</p>
        </div>
      </section>

      {/* Closing CTA band */}
      <section className="cta-band cta-light">
        <div className="container">
          <p className="eyebrow">Next step</p>
          <h2>{SYSTEMS_CTA.heading}</h2>
          <Link to={SYSTEMS_CTA.button.to} className="btn btn-primary">{SYSTEMS_CTA.button.label}</Link>
        </div>
      </section>
    </div>
  );
}

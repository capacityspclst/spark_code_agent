import * as React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useDocumentTitle } from '../lib/useDocumentTitle';
import { PILLARS, PILLAR_SHOTS, RELEASE, LINKS, BETA_NOTE, NEXT_NOTE } from '../content/posterra';
import { PillarArt } from '../components/Illustrations';
import { IconTile } from '../components/Icons';
import { DataGridMotif } from '../components/Motifs';
import ContactBand from '../components/ContactBand';
import PosterraNav from '../components/PosterraNav';
import ExternalLink from '../components/ExternalLink';

function StatusBadge({ status }: { status: 'available' | 'next' | 'beta' | 'roadmap' }) {
  if (status === 'available') return <span className="status-badge status-badge--available">Available in {RELEASE.version}</span>;
  if (status === 'next') return <span className="status-badge status-badge--next">Next release</span>;
  if (status === 'beta') return <span className="status-badge status-badge--beta">Beta</span>;
  return <span className="status-badge status-badge--roadmap">Roadmap</span>;
}

export default function PosterraCapabilitiesPage() {
  const { pathname } = useLocation();
  useDocumentTitle(pathname);

  return (
    <div className="posterra-capabilities-page">
      <section className="page-hero hero band-navy" aria-labelledby="capabilities-title">
        <DataGridMotif className="band-motif" />
        <div className="container band-content">
          <PosterraNav />
          <nav aria-label="Breadcrumb" className="breadcrumb breadcrumb--on-dark">
            <Link to="/posterra">Posterra</Link> <span aria-hidden="true">/</span> <span aria-current="page">Capabilities</span>
          </nav>
          <p className="eyebrow">Build · Connect · Observe · Govern · Optimize</p>
          <h1 id="capabilities-title">What Posterra does today</h1>
          <p className="lead">Every capability below ships in Posterra {RELEASE.version}, or is marked for the next release, and links to its documentation. Planned work is marked as roadmap, with no dates.</p>
          <nav aria-label="Pillars on this page" className="jump-links">
            <ul>
              {PILLARS.map((p) => (
                <li key={p.id}>
                  <a href={`#${p.id}`}>{p.name}</a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </section>

      <section className="section section-tight" aria-labelledby="status-title">
        <div className="container status-legend">
          <h2 id="status-title" className="status-legend__title">How to read this page</h2>
          <dl>
            <div>
              <dt><StatusBadge status="available" /></dt>
              <dd>Shipped in the current release.</dd>
            </div>
            <div>
              <dt><StatusBadge status="next" /></dt>
              <dd>{NEXT_NOTE}</dd>
            </div>
            <div>
              <dt><StatusBadge status="beta" /></dt>
              <dd>{BETA_NOTE}</dd>
            </div>
            <div>
              <dt><StatusBadge status="roadmap" /></dt>
              <dd>Planned, not available yet. No dates and no commitment.</dd>
            </div>
          </dl>
          <p className="status-legend__note">
            {RELEASE.maturity} <ExternalLink href={LINKS.changelog.href}>{LINKS.changelog.label}</ExternalLink>
          </p>
        </div>
      </section>

      {PILLARS.map((p, idx) => (
        <section
          key={p.id}
          id={p.id}
          className={`section pillar-section${idx % 2 === 0 ? ' section-alt' : ''}`}
          aria-labelledby={`${p.id}-title`}
        >
          <div className="container">
            <div className="pillar-section__top">
              <div className="pillar-section__head">
                <IconTile name={p.icon} />
                <div>
                  <h2 id={`${p.id}-title`}>{p.name}</h2>
                  <p>{p.summary}</p>
                </div>
              </div>
              {PILLAR_SHOTS[p.id] ? (
                <figure className="pillar-media">
                  <div className="screen-frame">
                    <div className="screen-frame__bar" aria-hidden="true"><span /><span /><span /></div>
                    <img src={PILLAR_SHOTS[p.id].src} width="1300" height="813" loading="lazy" decoding="async" alt={PILLAR_SHOTS[p.id].alt} />
                  </div>
                  <figcaption>{PILLAR_SHOTS[p.id].caption}</figcaption>
                </figure>
              ) : (
                <div className="pillar-media">
                  <PillarArt id={p.id} />
                </div>
              )}
            </div>
            <ul className={`capability-grid capability-grid--n${p.capabilities.length}`}>
              {p.capabilities.map((c) => (
                <li key={c.name} className="capability-card">
                  <div className="capability-card__badges">
                    <StatusBadge status={c.next ? 'next' : 'available'} />
                    {c.beta && <StatusBadge status="beta" />}
                  </div>
                  <h3>{c.name}</h3>
                  <p>{c.text}</p>
                  {c.doc && (
                    <ExternalLink href={c.doc} className="capability-card__doc">
                      Documentation<span className="visually-hidden"> for {c.name}</span>
                    </ExternalLink>
                  )}
                </li>
              ))}
            </ul>
            {p.roadmap.length > 0 && (
              <div className="roadmap-box">
                <h3 className="roadmap-box__title">
                  <StatusBadge status="roadmap" /> Not yet in {p.name}
                </h3>
                <ul>
                  {p.roadmap.map((r) => (
                    <li key={r}>{r}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </section>
      ))}

      <ContactBand
        heading="Want to see a capability working?"
        text="Try the live demo, or ask us to walk through the parts that matter to you."
        label="Request a demonstration"
        secondary={{ label: 'Architecture and deployment', to: '/posterra/architecture' }}
      />
    </div>
  );
}

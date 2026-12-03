import * as React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useDocumentTitle } from '../lib/useDocumentTitle';
import {
  HERO,
  PILLARS,
  STEPS,
  WHY_POINTS,
  CTA_BAND,
  CREDIBILITY_POINTS,
  AUDIENCE_PANELS,
  SYSTEMS_BAND,
  CAPABILITIES,
  OPERATE_STEP,
  EXAMPLES_SECTION,
  EXAMPLES,
  POSTERRA,
} from '../content/home';
import { POSTERRA_DEMO_URL } from '../content/products';
import { ArrowIcon, CheckIcon, Icon, IconTile, PillarIcon } from '../components/Icons';
import type { IconName } from '../components/Icons';
import ArchitectureDiagram from '../components/ArchitectureDiagram';
import Photo from '../components/Photo';
import ArticleCard from '../components/ArticleCard';
import { ARTICLES } from '../content/insights';
import { BellCurveMotif, DataGridMotif } from '../components/Motifs';

const CRED_ICONS: IconName[] = ['award', 'compass', 'building', 'shield'];
const CAP_ICONS: IconName[] = ['agent', 'network', 'eye', 'wrench'];
const WHY_ICONS: IconName[] = ['award', 'wrench', 'compass', 'handshake'];
const PILLAR_PHOTOS = ['strategy-session', 'team-workshop', 'custom-development'];
const PILLAR_ALTS = [
  'Colleagues in a strategy session around a table with documents and laptops',
  'A facilitator leading a team workshop at a whiteboard',
  'Two monitors showing code and a network diagram on a developer desk',
];
const PANEL_ALTS: Record<string, string> = {
  smb: 'A business professional working at a laptop with analytics on screen',
  enterprise: 'A large, bright corporate atrium with people walking through',
};

export default function HomePage() {
  const { pathname } = useLocation();
  useDocumentTitle(pathname);

  return (
    <div className="home-page">
      {/* Hero */}
      <section className="hero hero-photo-section" aria-labelledby="hero-title">
        <Photo
          name="hero-boardroom"
          alt="Modern boardroom with a presentation screen and collaboration space"
          sizes="100vw"
          priority
          className="hero-photo"
        />
        <div className="hero-overlay" aria-hidden="true" />
        <BellCurveMotif className="hero-motif" />
        <div className="container hero-grid">
          <div className="hero-text">
            <h1 id="hero-title">{HERO.title}</h1>
            <p className="lead">{HERO.valueProp}</p>
            <div className="hero-buttons">
              <Link to={HERO.primary.to} className="btn btn-on-dark">{HERO.primary.label}</Link>
              <Link to={HERO.secondary.to} className="btn btn-on-dark-secondary">{HERO.secondary.label}</Link>
            </div>
            <p className="hero-posterra">
              <a href={HERO.posterra.href}>{HERO.posterra.label}</a>
            </p>
          </div>
        </div>
      </section>

      {/* Credibility strip */}
      <section className="cred-strip" aria-label="Credibility">
        <div className="container">
          <ul className="cred-bar">
            {CREDIBILITY_POINTS.map((point, i) => (
              <li key={point} className="cred-item">
                <IconTile name={CRED_ICONS[i]} />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* What we build */}
      <section className="section section-surface examples" aria-label="What we build">
        <div className="container">
          <p className="eyebrow">{EXAMPLES_SECTION.eyebrow}</p>
          <h2>{EXAMPLES_SECTION.heading}</h2>
          {/* Posterra panel */}
          <div className="card posterra-panel" id="posterra">
            <div className="posterra-text">
              <span className="tag">{POSTERRA.tag}</span>
              <h3>{POSTERRA.name}</h3>
              <p className="posterra-subtitle muted">{POSTERRA.subtitle}</p>
              <p className="posterra-description">{POSTERRA.description}</p>
              <ul className="icon-list posterra-highlights">
                {POSTERRA.highlights.map((hl, i) => (
                  <li key={i}>
                    <span className="icon-bullet"><CheckIcon size={20} /></span>
                    <span>{hl}</span>
                  </li>
                ))}
              </ul>
              <p className="posterra-built-on monospace muted">{POSTERRA.builtOn}</p>
              <a
                className="btn btn-primary"
                href={POSTERRA_DEMO_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                Try the live demo<span className="visually-hidden"> (opens in a new tab)</span>
              </a>
              <a
                className="btn btn-secondary"
                href={POSTERRA.link.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                {POSTERRA.link.label}
                <span className="visually-hidden"> (opens in a new tab)</span>
              </a>
              <div className="posterra-links">
                <Link to="/products" className="text-link">More about Posterra</Link>
                <Link to="/services#ai-operations" className="text-link">
                  Have us run it for you <ArrowIcon />
                </Link>
              </div>
            </div>
            <img
              src={POSTERRA.image.src}
              width={POSTERRA.image.width}
              height={POSTERRA.image.height}
              loading="lazy"
              alt={POSTERRA.image.alt}
            />
          </div>
          <div className="example-cards">
            {EXAMPLES.map((ex) => (
              <div key={ex.name} className="card example-card">
                <p className="industry">{ex.industry}</p>
                <h3>{ex.name}</h3>
                <dl>
                  <dt>Challenge</dt><dd>{ex.challenge}</dd>
                  <dt>System</dt><dd>{ex.system}</dd>
                  <dt>Observed and sustained</dt><dd>{ex.sustained}</dd>
                </dl>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Who we serve panels */}
      <section className="section who-serve" aria-label="Who we serve">
        <div className="container">
          <p className="eyebrow">WHO WE SERVE</p>
          <div className="panel-grid">
            {AUDIENCE_PANELS.map((panel) => (
              <div key={panel.id} className={`panel${panel.premium ? ' premium' : ''}`} id={panel.id}>
                <Photo
                  name={panel.photo}
                  alt={PANEL_ALTS[panel.id]}
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="panel-photo"
                />
                {panel.premium && <span className="premium-label">Premium</span>}
                <p className="eyebrow">{panel.premium ? 'For large organizations' : 'For growing teams'}</p>
                <h2>{panel.title}</h2>
                <p>{panel.text}</p>
                <Link to={panel.link.to} className="text-link">
                  {panel.link.label} <ArrowIcon />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Systems band */}
      <section className="systems-band band-navy" aria-label="Systems">
        <DataGridMotif className="band-motif" />
        <div className="container band-content">
          <p className="eyebrow">{SYSTEMS_BAND.eyebrow}</p>
          <h2>{SYSTEMS_BAND.heading}</h2>
          <div className="systems-content">
            <ArchitectureDiagram variant="dark" />
            <div className="capabilities">
              {CAPABILITIES.map((c, i) => (
                <div key={c.title} className="capability">
                  <IconTile name={CAP_ICONS[i]} />
                  <h3>{c.title}</h3>
                  <p>{c.description}</p>
                </div>
              ))}
            </div>
          </div>
          <Link to={SYSTEMS_BAND.link.to} className="text-link">
            {SYSTEMS_BAND.link.label} <ArrowIcon />
          </Link>
        </div>
      </section>

      {/* Pillars */}
      <section className="section section-surface" aria-label="What we do">
        <div className="container">
          <p className="eyebrow">What we do</p>
          <h2>Four ways we help</h2>
          <div className="pillars">
            {PILLARS.map((p, i) => (
              <div key={p.title} className="card pillar-card">
                {PILLAR_PHOTOS[i] ? (
                  <Photo name={PILLAR_PHOTOS[i]} alt={PILLAR_ALTS[i]} sizes="(min-width: 1024px) 50vw, 100vw" className="strip-photo" />
                ) : (
                  <div className="strip-photo">
                    <img
                      src="/images/posterra-ai-ledger-2026-12.png"
                      width="1300"
                      height="813"
                      loading="lazy"
                      alt="An AI spend report with every AI cost charged to a team"
                      className="pillar-strip-screenshot"
                    />
                  </div>
                )}
                <PillarIcon kind={i} />
                <h3 className="pillar-title">{p.title}</h3>
                <p>{p.description}</p>
                <Link to={p.href} className="text-link">
                  Learn more<span className="visually-hidden"> about {p.title}</span> <ArrowIcon />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How we work */}
      <section className="section how-we-work">
        <div className="container">
          <p className="eyebrow">Our process</p>
          <h2>How we work</h2>
          <ol className="steps">
            {STEPS.map((s, i) => (
              <li key={s.title}>
                <div className="step-num" aria-hidden="true">{i + 1}</div>
                <h3>{s.title}</h3>
                <p>{s.description}</p>
              </li>
            ))}
          </ol>
          <div className="operate-step">
            <IconTile name="refresh" />
            <div>
              <h3>{OPERATE_STEP.title}</h3>
              <p>{OPERATE_STEP.description}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Why */}
      <section className="section why">
        <div className="container why-layout">
          <Photo name="about-office" alt="Bright, modern office interior with desks and large windows" sizes="(min-width: 1024px) 40vw, 100vw" className="why-photo" />
          <div className="why-text">
            <p className="eyebrow">Why us</p>
            <h2>Why The Bayes Group</h2>
            <div className="why-list">
              {WHY_POINTS.map((w, i) => (
                <div key={w.title} className="why-point">
                  <IconTile name={WHY_ICONS[i]} />
                  <div>
                    <h3>{w.title}</h3>
                    <p>{w.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Latest insights */}
      <section className="section latest-insights" aria-label="Latest insights">
        <div className="container">
          <p className="eyebrow">INSIGHTS</p>
          <h2>Latest insights</h2>
          <div className="article-grid">
            {ARTICLES.map((a) => (
              <ArticleCard key={a.slug} article={a} level="h3" />
            ))}
          </div>
          <p className="all-insights">
            <Link to="/insights" className="text-link">
              All insights <ArrowIcon />
            </Link>
          </p>
        </div>
      </section>

      {/* CTA band */}
      <section className="cta-band band-navy-deep">
        <BellCurveMotif className="band-motif" />
        <div className="container band-content">
          <p className="eyebrow">Next step</p>
          <h2>{CTA_BAND.heading}</h2>
          <Link to={CTA_BAND.button.to} className="btn btn-on-dark">{CTA_BAND.button.label}</Link>
        </div>
      </section>
    </div>
  );
}

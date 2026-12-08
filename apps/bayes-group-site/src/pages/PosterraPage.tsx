import * as React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useDocumentTitle } from '../lib/useDocumentTitle';
import {
  HERO, LINKS, RELEASE, PROBLEM, PILLARS, AUDIENCES, GALLERY, GALLERY_NOTE, BOUNDARY_NOTE, PATHS,
  KITS_NOTE,
} from '../content/posterra';
import { ArrowIcon, IconTile } from '../components/Icons';
import { DataGridMotif } from '../components/Motifs';
import ContactBand from '../components/ContactBand';
import PosterraNav from '../components/PosterraNav';
import ExternalLink from '../components/ExternalLink';
import ResearchCitation from '../components/ResearchCitation';


export default function PosterraPage() {
  const { pathname } = useLocation();
  useDocumentTitle(pathname);

  return (
    <div className="posterra-page">
      <section className="page-hero hero band-navy posterra-hero" aria-labelledby="posterra-title">
        <DataGridMotif className="band-motif" />
        <div className="container band-content">
          <PosterraNav />
          <div className="posterra-hero__grid">
            <div>
              <p className="eyebrow">{HERO.eyebrow}</p>
              <h1 id="posterra-title">{HERO.title}</h1>
              <p className="lead posterra-hero__lead">{HERO.lead}</p>
              <p className="posterra-hero__text">{HERO.text}</p>
              <div className="button-row">
                <ExternalLink href={LINKS.demo.href} className="btn btn-accent">{LINKS.demo.label}</ExternalLink>
                <ExternalLink href={LINKS.github.href} className="btn btn-ghost-dark">{LINKS.github.label}</ExternalLink>
              </div>
              <p className="posterra-release">
                <span className="posterra-release__version">Version {RELEASE.version}</span>
                <span aria-hidden="true"> · </span>
                <span>{RELEASE.dateLabel}</span>
                <span aria-hidden="true"> · </span>
                <ExternalLink href={LINKS.changelog.href}>{LINKS.changelog.label}</ExternalLink>
              </p>
            </div>
            <div className="screen-frame posterra-hero__shot">
              <div className="screen-frame__bar" aria-hidden="true"><span /><span /><span /></div>
              <img src={HERO.image.src} width={HERO.image.width} height={HERO.image.height} alt={HERO.image.alt} />
            </div>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="problem-title">
        <div className="container posterra-problem">
          <div className="posterra-problem__head">
            <p className="eyebrow">Why Posterra</p>
            <h2 id="problem-title">{PROBLEM.heading}</h2>
          </div>
          <div className="posterra-problem__text">
            {PROBLEM.text.map((t) => (
              <p key={t}>{t}</p>
            ))}
            <ResearchCitation page="posterra" />
          </div>
        </div>
      </section>

      <section className="section section-alt" aria-labelledby="pillars-title">
        <div className="container">
          <div className="section-head section-head--split">
            <div>
              <p className="eyebrow">What it does</p>
              <h2 id="pillars-title">Five things, in one place</h2>
            </div>
            <Link to="/posterra/capabilities" className="text-link">
              All capabilities <ArrowIcon />
            </Link>
          </div>
          <ul className="pillar-cards">
            {PILLARS.map((p) => (
              <li key={p.id} className="pillar-card">
                <IconTile name={p.icon} />
                <h3>
                  <Link to={`/posterra/capabilities#${p.id}`} className="pillar-card__link">{p.name}</Link>
                </h3>
                <p>{p.summary}</p>
                <ul className="pillar-card__list">
                  {p.capabilities.slice(0, 3).map((c) => (
                    <li key={c.name}>
                      {c.name}
                      {c.beta && <> <span className="pillar-card__beta">Beta</span></>}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section" aria-labelledby="audience-title">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">Who it is for</p>
            <h2 id="audience-title">One platform, seen from every seat</h2>
          </div>
          <dl className="audience-rows">
            {AUDIENCES.map((a) => (
              <div key={a.who} className="audience-rows__row">
                <dt>{a.who}</dt>
                <dd>{a.what}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="section section-alt" aria-labelledby="gallery-title">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">A look inside</p>
            <h2 id="gallery-title">Real screens from Posterra</h2>
            <p className="section-head__intro">{GALLERY_NOTE}</p>
          </div>
          <ul className="shot-gallery">
            {GALLERY.map((g) => (
              <li key={g.id}>
                <figure>
                  <a href={g.src} className="shot-gallery__link" target="_blank" rel="noopener noreferrer">
                    <img src={g.src} width="1300" height="813" alt={g.alt} loading="lazy" decoding="async" />
                    <span className="visually-hidden"> (full size, opens in a new tab)</span>
                  </a>
                  <figcaption>{g.caption}</figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="posterra-note on-dark" aria-labelledby="boundary-title">
        <div className="container posterra-note__inner">
          <p className="eyebrow">Know the boundaries</p>
          <h2 id="boundary-title" className="posterra-note__title">Posterra sees what you connect to it</h2>
          <p>{BOUNDARY_NOTE}</p>
          <Link to="/posterra/architecture#boundaries" className="text-link">
            What each part needs <ArrowIcon />
          </Link>
        </div>
      </section>

      <section className="section" aria-labelledby="paths-title">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">Get started</p>
            <h2 id="paths-title">Ways to start with Posterra</h2>
            <p className="section-head__intro">
              Free and open source under the{' '}
              <ExternalLink href={LINKS.license.href}>{LINKS.license.label}</ExternalLink>. {RELEASE.maturity}
            </p>
          </div>
          <ul className="path-grid">
            {PATHS.map((p) => (
              <li key={p.id} className="path-card">
                <h3>{p.title}</h3>
                <p>{p.text}</p>
                {p.link.href ? (
                  <ExternalLink href={p.link.href} className="text-link">
                    {p.link.label} <ArrowIcon />
                  </ExternalLink>
                ) : (
                  <Link to={p.link.to!} className="text-link">
                    {p.link.label} <ArrowIcon />
                  </Link>
                )}
              </li>
            ))}
          </ul>
          <p className="path-note">
            {KITS_NOTE.text}{' '}
            <Link to={KITS_NOTE.link.to} className="text-link">
              {KITS_NOTE.link.label} <ArrowIcon />
            </Link>{' '}
            <span className="path-note__after">{KITS_NOTE.after}</span>
          </p>
        </div>
      </section>

      <ContactBand
        heading="See Posterra with your own questions."
        text="We will walk through it with your models, systems and policies in mind, and tell you honestly whether it fits."
        label="Request a demonstration"
        secondary={{ label: 'Posterra Implementation & Support', to: '/services/posterra-implementation' }}
      />
    </div>
  );
}

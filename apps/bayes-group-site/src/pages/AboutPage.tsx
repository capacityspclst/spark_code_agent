import * as React from 'react';
import { useLocation } from 'react-router-dom';
import { useDocumentTitle } from '../lib/useDocumentTitle';
import { INTRO, MISSION, WHY_BAYES, TEAM, FOUNDERS, VALUES } from '../content/about';
import { IconTile } from '../components/Icons';
import type { IconName } from '../components/Icons';
import { DataGridMotif } from '../components/Motifs';
import { HeroArt } from '../components/Illustrations';

const VALUE_ICONS: IconName[] = ['chart', 'handshake', 'compass', 'shield'];
const TEAM_ICONS: IconName[] = ['target', 'users', 'layers'];

export default function AboutPage() {
  const { pathname } = useLocation();
  useDocumentTitle(pathname);

  return (
    <div className="about-page">
      <section className="page-hero hero band-navy">
        <DataGridMotif className="band-motif" />
        <div className="container band-content page-hero__grid">
          <div className="page-hero__text">
            <p className="eyebrow">Who we are</p>
            <h1>About</h1>
            <p className="lead">{INTRO}</p>
          </div>
          <HeroArt name="team" />
        </div>
      </section>
      <section className="section mission">
        <div className="container mission__grid">
          <div className="mission__statement">
            <p className="eyebrow">Mission</p>
            <h2>Our mission</h2>
            <p className="lead">{MISSION}</p>
          </div>
          <div className="mission__why">
            <h3>Why Bayes</h3>
            <p>{WHY_BAYES}</p>
          </div>
        </div>
      </section>
      <section className="section section-surface" id="team" aria-labelledby="team-title">
        <div className="container">
          <p className="eyebrow">{TEAM.eyebrow}</p>
          <h2 id="team-title">{TEAM.heading}</h2>
          <p className="lead">{TEAM.lead}</p>
          <div className="about-grid team">
            {TEAM.points.map((p, i) => (
              <div key={p.title} className="card value-card">
                <IconTile name={TEAM_ICONS[i % TEAM_ICONS.length]} />
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="section" id="leadership" aria-labelledby="leadership-title">
        <div className="container">
          <p className="eyebrow">Leadership</p>
          <h2 id="leadership-title">Our leadership</h2>
          <div className="about-grid founders">
            {FOUNDERS.map((f, idx) => (
              <div key={idx} className="card founder-card">
                <img
                  className="founder-card__photo"
                  src={f.image.src}
                  srcSet={`${f.image.srcSmall} 320w, ${f.image.src} 600w`}
                  sizes="(min-width: 768px) 160px, 128px"
                  width="160"
                  height="160"
                  alt={f.image.alt}
                  loading="lazy"
                  decoding="async"
                />
                <h3>{f.name}</h3>
                <p className="founder-role">{f.role}</p>
                <ul>
                  {f.credentials.map((c, i) => (
                    <li key={i}>{c}</li>
                  ))}
                </ul>
                <div className="founder-card__bio">
                  {Array.isArray(f.bio) ? f.bio.map((p, i) => (<p key={i}>{p}</p>)) : <p>{f.bio}</p>}
                  {f.project && (
                    <p className="founder-project">
                      {f.project.text}{' '}
                      <a href={f.project.link.href} target="_blank" rel="noopener noreferrer">
                        {f.project.link.label}
                        <span className="visually-hidden"> (opens in a new tab)</span>
                      </a>
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="section section-surface">
        <div className="container">
          <p className="eyebrow">What guides us</p>
          <h2>Our values</h2>
          <div className="about-grid values">
            {VALUES.map((v, i) => (
              <div key={i} className="card value-card">
                <IconTile name={VALUE_ICONS[i % VALUE_ICONS.length]} />
                <h3>{v.title}</h3>
                <p>{v.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

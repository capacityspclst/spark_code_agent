import * as React from 'react';
import { useLocation } from 'react-router-dom';
import { useDocumentTitle } from '../lib/useDocumentTitle';
import { MISSION, WHY_BAYES, FOUNDERS, VALUES } from '../content/about';
import Photo from '../components/Photo';
import { IconTile } from '../components/Icons';
import type { IconName } from '../components/Icons';
import { DataGridMotif } from '../components/Motifs';

const VALUE_ICONS: IconName[] = ['chart', 'handshake', 'compass', 'shield'];

export default function AboutPage() {
  const { pathname } = useLocation();
  useDocumentTitle(pathname);

  return (
    <div className="about-page">
      <section className="page-hero hero band-navy">
        <DataGridMotif className="band-motif" />
        <div className="container band-content">
          <p className="eyebrow">Who we are</p>
          <h1>About</h1>
        </div>
      </section>
      <section className="section mission">
        <div className="container split">
          <Photo name="about-office" alt="Bright, modern office interior with desks and large windows" sizes="(min-width: 1024px) 40vw, 100vw" className="split-photo" />
          <div className="split-text">
            <p className="eyebrow">Mission</p>
            <h2>Our mission</h2>
            <p className="lead">{MISSION}</p>
            <h3>Why Bayes</h3>
            <p>{WHY_BAYES}</p>
          </div>
        </div>
      </section>
      <section className="section section-surface">
        <div className="container">
          <p className="eyebrow">Leadership</p>
          <h2>Founder</h2>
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
            ))}
          </div>
        </div>
      </section>
      <section className="section">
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

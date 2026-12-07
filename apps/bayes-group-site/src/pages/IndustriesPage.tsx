import * as React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useDocumentTitle } from '../lib/useDocumentTitle';
import { INDUSTRIES, INDUSTRIES_INTRO } from '../content/industries';
import { getServiceLine } from '../content/portfolio';
import { ArrowIcon, IconTile } from '../components/Icons';
import { DataGridMotif } from '../components/Motifs';
import ContactBand from '../components/ContactBand';
import { HeroArt, IndustryArt } from '../components/Illustrations';

export default function IndustriesPage() {
  const { pathname } = useLocation();
  useDocumentTitle(pathname);

  return (
    <div className="industries-page">
      <section className="page-hero hero band-navy" aria-labelledby="industries-title">
        <DataGridMotif className="band-motif" />
        <div className="container band-content page-hero__grid">
          <div className="page-hero__text">
            <p className="eyebrow">Industries</p>
            <h1 id="industries-title">Where we apply AI</h1>
            <p className="lead">{INDUSTRIES_INTRO}</p>
            <nav aria-label="Industries on this page" className="jump-links">
              <ul>
                {INDUSTRIES.map((i) => (
                  <li key={i.id}>
                    <a href={`#${i.id}`}>{i.name}</a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
          <HeroArt name="industries" />
        </div>
      </section>

      {INDUSTRIES.map((ind, idx) => (
        <section
          key={ind.id}
          id={ind.id}
          className={`section industry${idx % 2 === 1 ? ' section-alt' : ''}`}
          aria-labelledby={`${ind.id}-title`}
        >
          <div className="container industry__grid">
            <div className="industry__intro">
              <IconTile name={ind.icon} />
              <h2 id={`${ind.id}-title`}>{ind.name}</h2>
              <p>{ind.intro}</p>
              {ind.experience && <p className="industry__experience">{ind.experience}</p>}
              {ind.pastWork && (
                <p className="industry__past">
                  <span className="industry__past-label">Past work</span>{' '}
                  <Link to="/#past-work">{ind.pastWork}</Link>
                </p>
              )}
              {ind.note && <p className="industry__note">{ind.note}</p>}
              <IndustryArt id={ind.id} />
            </div>
            <div>
              <h3 className="industry__h">Where AI helps</h3>
              <ul className="application-list">
                {ind.applications.map((a) => (
                  <li key={a}>{a}</li>
                ))}
              </ul>
              <h3 className="industry__h">Services that fit</h3>
              <ul className="industry__services">
                {ind.services.map((id) => {
                  const s = getServiceLine(id);
                  return s ? (
                    <li key={id}>
                      <Link to={`/services/${s.slug}`} className="text-link">
                        {s.title} <ArrowIcon />
                      </Link>
                    </li>
                  ) : null;
                })}
              </ul>
            </div>
          </div>
        </section>
      ))}

      <ContactBand
        heading="Your industry has its own rules. Let's start from them."
        text="Tell us about your systems, data and constraints, and we will tell you where AI fits."
        secondary={{ label: 'Start from your problem', to: '/solutions' }}
      />
    </div>
  );
}

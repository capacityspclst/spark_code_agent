import * as React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useDocumentTitle } from '../lib/useDocumentTitle';
import { SOLUTIONS, SOLUTIONS_INTRO } from '../content/solutions';
import { getServiceLine, TRAINING_LINE } from '../content/portfolio';
import { getOffering } from '../content/engagements';
import { IconTile } from '../components/Icons';
import { DataGridMotif } from '../components/Motifs';
import ContactBand from '../components/ContactBand';
import { HeroArt } from '../components/Illustrations';

function serviceOf(id: string): { title: string; to: string } {
  if (id === 'training') return { title: 'Training', to: TRAINING_LINE.link.to };
  const s = getServiceLine(id);
  return s ? { title: s.title, to: `/services/${s.slug}` } : { title: 'Services', to: '/services' };
}

export default function SolutionsPage() {
  const { pathname } = useLocation();
  useDocumentTitle(pathname);

  return (
    <div className="solutions-page">
      <section className="page-hero hero band-navy" aria-labelledby="solutions-title">
        <DataGridMotif className="band-motif" />
        <div className="container band-content page-hero__grid">
          <div className="page-hero__text">
            <p className="eyebrow">Solutions</p>
            <h1 id="solutions-title">Start from your problem</h1>
            <p className="lead">{SOLUTIONS_INTRO}</p>
            <p className="band-links">
              Prefer to browse by sector? <Link to="/industries">See industries</Link>
            </p>
          </div>
          <HeroArt name="solutions" />
        </div>
      </section>

      <section className="section" aria-labelledby="problems-title">
        <div className="container">
          <h2 id="problems-title" className="visually-hidden">Problems we solve</h2>
          <ul className="solution-list">
            {SOLUTIONS.map((s) => {
              const svc = serviceOf(s.service);
              const eng = getOffering(s.engagement);
              const external = /^https?:/.test(s.resource.to);
              return (
                <li key={s.id} id={s.id} className="solution">
                  <div className="solution__problem">
                    <IconTile name={s.icon} />
                    <div>
                      <h3>{s.problem}</h3>
                      <p>{s.text}</p>
                    </div>
                  </div>
                  <dl className="solution__path">
                    <div>
                      <dt>Service</dt>
                      <dd>
                        <Link to={svc.to}>{svc.title}</Link>
                      </dd>
                    </div>
                    {eng && (
                      <div>
                        <dt>A way to start</dt>
                        <dd>
                          <Link to={`/engagements#${eng.id}`}>{eng.name}</Link>
                          <span className="solution__duration">{eng.duration}</span>
                        </dd>
                      </div>
                    )}
                    <div>
                      <dt>Read first</dt>
                      <dd>
                        {external ? <a href={s.resource.to}>{s.resource.label}</a> : <Link to={s.resource.to}>{s.resource.label}</Link>}
                      </dd>
                    </div>
                  </dl>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <ContactBand
        heading="Your problem isn't on the list?"
        text="Most are not, exactly. Describe it and we will tell you honestly whether AI is the right tool."
        secondary={{ label: 'Browse services', to: '/services' }}
      />
    </div>
  );
}

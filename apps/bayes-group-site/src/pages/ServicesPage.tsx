import * as React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useDocumentTitle } from '../lib/useDocumentTitle';
import { SERVICE_LINES, SUPPORTING, TRAINING_LINE, SERVICES_INTRO } from '../content/portfolio';
import { OFFERINGS, STAGES } from '../content/engagements';
import { ArrowIcon, CheckIcon, IconTile } from '../components/Icons';
import { DataGridMotif } from '../components/Motifs';
import ContactBand from '../components/ContactBand';
import { HeroArt } from '../components/Illustrations';

export default function ServicesPage() {
  const { pathname } = useLocation();
  useDocumentTitle(pathname);

  return (
    <div className="services-page">
      <section className="page-hero hero band-navy" aria-labelledby="services-title">
        <DataGridMotif className="band-motif" />
        <div className="container band-content page-hero__grid">
          <div className="page-hero__text">
            <p className="eyebrow">What we do</p>
            <h1 id="services-title">Services</h1>
            <p className="services-intro lead">{SERVICES_INTRO}</p>
          </div>
          <HeroArt name="services" />
        </div>
      </section>

      <section className="section" aria-labelledby="lines-title">
        <div className="container">
          <h2 id="lines-title" className="visually-hidden">Service lines</h2>
          <ul className="line-grid">
            {SERVICE_LINES.map((s) => (
              <li key={s.slug} id={s.slug} className="line-card">
                {s.aliases.map((a) => (
                  <span key={a} id={a} className="anchor-alias" aria-hidden="true" />
                ))}
                <IconTile name={s.icon} />
                <p className="eyebrow">{s.eyebrow}</p>
                <h3>
                  <Link to={`/services/${s.slug}`} className="line-card__link">{s.title}</Link>
                </h3>
                <p className="line-card__short">{s.short}</p>
                <ul className="check-list line-card__list">
                  {s.deliverables.slice(0, 3).map((d) => (
                    <li key={d}>
                      <CheckIcon size={18} /> <span>{d}</span>
                    </li>
                  ))}
                </ul>
                <span className="line-card__more" aria-hidden="true">
                  Explore {s.title} <ArrowIcon />
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section-alt" aria-labelledby="supporting-title">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">Capabilities</p>
            <h2 id="supporting-title">{SUPPORTING.overviewHeading}</h2>
            <p className="section-head__intro">
              Delivered inside the service lines above, wherever the work needs them.
            </p>
          </div>
          <ul className="capability-list">
            {SUPPORTING.items.map((c) => (
              <li key={c.name} className="capability">
                <IconTile name={c.icon} />
                <div>
                  <h3>{c.name}</h3>
                  <p>{c.text}</p>
                </div>
              </li>
            ))}
            <li key={TRAINING_LINE.id} id={TRAINING_LINE.id} className="capability">
              <IconTile name={TRAINING_LINE.icon} />
              <div>
                <h3>{TRAINING_LINE.title}</h3>
                <p>{TRAINING_LINE.text}</p>
                <Link to={TRAINING_LINE.link.to} className="text-link">
                  {TRAINING_LINE.link.label} <ArrowIcon />
                </Link>
              </div>
            </li>
          </ul>
        </div>
      </section>

      <section className="section" aria-labelledby="engage-title">
        <div className="container">
          <div className="section-head section-head--split">
            <div>
              <p className="eyebrow">Engagements</p>
              <h2 id="engage-title">Start small, build, then run</h2>
            </div>
            <Link to="/engagements" className="text-link">
              All engagements <ArrowIcon />
            </Link>
          </div>
          <ol className="stage-strip">
            {STAGES.map((st) => (
              <li key={st.id} className="stage-strip__col">
                <h3>{st.title}</h3>
                <p>{st.text}</p>
                <ul>
                  {OFFERINGS.filter((o) => o.stage === st.id).map((o) => (
                    <li key={o.id}>
                      <Link to={`/engagements#${o.id}`}>{o.name}</Link>
                      <span className="stage-strip__duration">{o.duration}</span>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <ContactBand
        heading="Not sure which service fits?"
        text="Tell us the problem. We will tell you where we would start, and whether we are the right people to help."
        secondary={{ label: 'Start from your problem', to: '/solutions' }}
      />
    </div>
  );
}

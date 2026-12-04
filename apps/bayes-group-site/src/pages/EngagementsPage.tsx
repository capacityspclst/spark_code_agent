import * as React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useDocumentTitle } from '../lib/useDocumentTitle';
import { ENGAGEMENTS_INTRO, STAGES, OFFERINGS, ENTERPRISE, NOT_SURE } from '../content/engagements';
import type { Offering } from '../content/engagements';
import { getServiceLine } from '../content/portfolio';
import { CheckIcon, ClockIcon, IconTile } from '../components/Icons';
import { DataGridMotif } from '../components/Motifs';

function OfferingCard({ o }: { o: Offering }) {
  const service = o.service ? getServiceLine(o.service) : undefined;
  return (
    <article id={o.id} className="offer-card" aria-labelledby={`${o.id}-title`}>
      {o.aliases.map((a) => (
        <span key={a} id={a} className="anchor-alias" aria-hidden="true" />
      ))}
      <div className="offer-card__head">
        <IconTile name={o.icon} />
        <p className="offer-duration">
          <ClockIcon size={16} /> <span>{o.duration}</span>
        </p>
      </div>
      <h3 id={`${o.id}-title`}>{o.name}</h3>
      <p className="offer-card__ideal">
        <span className="offer-card__label">For</span> {o.idealCustomer}
      </p>
      <p className="offer-card__problem">{o.problem}</p>
      <h4 className="offer-card__subhead">What you receive</h4>
      <ul className="check-list offer-card__list">
        {o.deliverables.map((d) => (
          <li key={d}>
            <CheckIcon size={18} /> <span>{d}</span>
          </li>
        ))}
      </ul>
      <details className="offer-card__details">
        <summary>Scope and next step</summary>
        <dl>
          <dt>Scope</dt>
          <dd>{o.scope}</dd>
          <dt>Your part</dt>
          <dd>
            <ul>
              {o.responsibilities.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
          </dd>
          <dt>Outcome</dt>
          <dd>{o.outcome}</dd>
          <dt>Usual next step</dt>
          <dd>
            {o.next.to.startsWith('#') ? (
              <a href={o.next.to}>{o.next.label}</a>
            ) : (
              <Link to={o.next.to}>{o.next.label}</Link>
            )}
          </dd>
        </dl>
      </details>
      {service && (
        <p className="offer-card__service">
          Part of <Link to={`/services/${service.slug}`}>{service.title}</Link>
        </p>
      )}
    </article>
  );
}

export default function EngagementsPage() {
  const { pathname } = useLocation();
  useDocumentTitle(pathname);

  return (
    <div className="engagements-page">
      <section className="page-hero hero band-navy" aria-labelledby="engagements-hero">
        <DataGridMotif className="band-motif" />
        <div className="container band-content">
          <p className="eyebrow">Work with us</p>
          <h1 id="engagements-hero">Engagements</h1>
          <p className="lead">{ENGAGEMENTS_INTRO}</p>
          <ol className="stage-nav" aria-label="Stages">
            {STAGES.map((st, i) => (
              <li key={st.id}>
                <a href={`#stage-${st.id}`}>
                  <span className="stage-nav__num" aria-hidden="true">{i + 1}</span> {st.title}
                </a>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {STAGES.map((st, i) => (
        <section
          key={st.id}
          id={`stage-${st.id}`}
          className={`section stage-section${i % 2 === 1 ? ' section-alt' : ''}`}
          aria-labelledby={`stage-${st.id}-title`}
        >
          <div className="container">
            <div className="section-head">
              <p className="eyebrow">Stage {i + 1}</p>
              <h2 id={`stage-${st.id}-title`}>{st.title}</h2>
              <p className="section-head__intro">{st.text}</p>
            </div>
            {(() => {
              const items = OFFERINGS.filter((o) => o.stage === st.id);
              return (
                <div className={`offer-grid offer-grid--n${items.length}`}>
                  {items.map((o) => (
                    <OfferingCard key={o.id} o={o} />
                  ))}
                </div>
              );
            })()}
          </div>
        </section>
      ))}

      <section id={ENTERPRISE.id} className="enterprise-band on-dark" aria-labelledby="enterprise-title">
        <div className="container enterprise-band__inner">
          <div>
            <p className="eyebrow">Enterprise</p>
            <h2 id="enterprise-title">{ENTERPRISE.heading}</h2>
            <p>{ENTERPRISE.text}</p>
          </div>
          <Link to={ENTERPRISE.cta.to} className="btn btn-accent">{ENTERPRISE.cta.label}</Link>
        </div>
      </section>

      <section className="not-sure" aria-label="Help choosing">
        <div className="container">
          <p>
            {NOT_SURE.text} <Link to="/solutions">Start from your problem</Link> or{' '}
            <Link to={NOT_SURE.link.to}>{NOT_SURE.link.label.toLowerCase()}</Link>.
          </p>
        </div>
      </section>
    </div>
  );
}

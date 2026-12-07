import * as React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useDocumentTitle } from '../lib/useDocumentTitle';
import { ENGAGEMENTS_INTRO, STAGES, OFFERINGS, ENTERPRISE, NOT_SURE, TIMELINE } from '../content/engagements';
import type { Offering, TimelineSpan } from '../content/engagements';
import { THEME } from '../theme/tokens';
import { getServiceLine } from '../content/portfolio';
import { CheckIcon, ClockIcon, IconTile } from '../components/Icons';
import { DataGridMotif } from '../components/Motifs';
import { HeroArt, useReveal } from '../components/Illustrations';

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

/** Each offering's indicative duration as a bar on a week scale, grouped by stage. SVG geometry, no style attributes (CSP). */
const STAGE_FILL: Record<string, string> = { start: THEME.indigo, build: THEME.amber, run: THEME.navy };

function TimelineTrack({ id, span, stage }: { id: string; span: TimelineSpan | undefined; stage: string }) {
  const max = TIMELINE.maxWeeks;
  // 0 to maxWeeks fill the first 80 units of the 100-unit track; 80 to 100 is the "ongoing" zone.
  const x = (w: number) => (Math.min(w, max) / max) * 80;
  const fill = STAGE_FILL[stage];
  const gradId = `tl-fade-${id}`;
  return (
    <svg className="timeline__track" viewBox="0 0 100 14" preserveAspectRatio="none" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={gradId} x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor={fill} stopOpacity="0.85" />
          <stop offset="1" stopColor={fill} stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect x="80" y="0" width="20" height="14" fill={THEME.indigoTint} />
      {[0, 20, 40, 60, 80].map((t) => (
        <line key={t} x1={t} x2={t} y1="0" y2="14" stroke={THEME.border} strokeWidth="1" vectorEffect="non-scaling-stroke" />
      ))}
      {span?.kind === 'weeks' && (
        <>
          <rect className="ha-grow-x tl-late" x={x(span.weeks[0])} y="0" width={Math.max(0.01, x(span.weeks[1]) - x(span.weeks[0]))} height="14" fill={fill} opacity="0.35" />
          <rect className="ha-grow-x" x="0" y="0" width={Math.max(1.2, x(span.weeks[0]))} height="14" rx="1.2" ry="7" fill={fill} />
        </>
      )}
      {span?.kind === 'monthly' &&
        // One block per month (about 4.3 weeks), running on past the scale and fading out.
        [0, 1, 2].map((m) => {
          const month = (4.33 / max) * 80;
          const x0 = m * month;
          return (
            <rect key={m} className={`ha-grow-x${m > 0 ? ' tl-late' : ''}`} x={x0} y="0" width={Math.min(month - 0.8, 100 - x0)} height="14" rx="1.2" ry="7" fill={m === 2 ? `url(#${gradId})` : fill} opacity={m === 0 ? 1 : 0.85} />
          );
        })}
      {span?.kind === 'scoped' && (
        <rect className="ha-fade" x="0.5" y="1" width="79" height="12" rx="1.2" ry="6" fill="none" stroke={fill} strokeWidth="2" strokeDasharray="6 5" vectorEffect="non-scaling-stroke" />
      )}
    </svg>
  );
}

function EngagementTimeline() {
  const [ref, revealClass] = useReveal<HTMLDivElement>();
  return (
    <section className="section section-alt timeline-section" aria-labelledby="timeline-title">
      <div className="container">
        <div className="section-head">
          <p className="eyebrow">{TIMELINE.eyebrow}</p>
          <h2 id="timeline-title">{TIMELINE.heading}</h2>
          <p className="section-head__intro">{TIMELINE.intro}</p>
        </div>
        <div ref={ref} className={`timeline reveal${revealClass}`}>
          <div className="timeline__scale" aria-hidden="true">
            <span className="timeline__scale-track">
              {['0', '2 wk', '4 wk', '6 wk', '8 wk', 'Ongoing'].map((t, i) => (
                <span key={t} className={`timeline__tick timeline__tick--${i}`}>
                  {t}
                </span>
              ))}
            </span>
          </div>
          {STAGES.map((st) => (
            <div key={st.id} className={`timeline__group timeline__group--${st.id}`}>
              <h3 className="timeline__stage">{st.title}</h3>
              <ul className="timeline__rows">
                {OFFERINGS.filter((o) => o.stage === st.id).map((o) => (
                  <li key={o.id} className="timeline__row">
                    <a className="timeline__name" href={`#${o.id}`}>
                      {o.name}
                    </a>
                    <TimelineTrack id={o.id} span={TIMELINE.spans[o.id]} stage={st.id} />
                    <span className="timeline__dur">{o.duration}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function EngagementsPage() {
  const { pathname } = useLocation();
  useDocumentTitle(pathname);

  return (
    <div className="engagements-page">
      <section className="page-hero hero band-navy" aria-labelledby="engagements-hero">
        <DataGridMotif className="band-motif" />
        <div className="container band-content page-hero__grid">
          <div className="page-hero__text">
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
          <HeroArt name="stages" />
        </div>
      </section>

      <EngagementTimeline />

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

import * as React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useDocumentTitle } from '../lib/useDocumentTitle';
import {
  HERO,
  OUTCOMES,
  CAPABILITIES,
  POSTERRA,
  PAST_WORK,
  METHOD,
  COLLABORATION,
  FOUNDER,
  CLOSING,
} from '../content/home';
import { POSTERRA_DEMO_URL } from '../content/posterra';
import { ArrowIcon, CheckIcon, IconTile } from '../components/Icons';
import type { IconName } from '../components/Icons';
import ArticleCard from '../components/ArticleCard';
import { ARTICLES } from '../content/insights';
import { FREE_TOOLS, HOME_TOOLS } from '../content/tools';
import { BellCurveMotif, CollaborationLoop, DataGridMotif, EvidenceUpdateChart } from '../components/Motifs';
import { HeroArt } from '../components/Illustrations';

const CAPABILITY_ICONS: Record<string, IconName> = {
  'ai-operations': 'gauge',
  'custom-development': 'agent',
  enablement: 'compass',
  training: 'graduation',
};

function NewTab() {
  return <span className="visually-hidden"> (opens in a new tab)</span>;
}

export default function HomePage() {
  const { pathname } = useLocation();
  useDocumentTitle(pathname);

  return (
    <div className="home-page">
      {/* A. Hero */}
      <section className="home-hero on-dark" aria-labelledby="hero-title">
        <DataGridMotif className="band-motif" />
        <div className="container home-hero__grid">
          <div className="home-hero__text">
            <p className="eyebrow">{HERO.eyebrow}</p>
            <h1 id="hero-title">{HERO.title}</h1>
            <p className="lead">{HERO.valueProp}</p>
            <div className="button-row">
              <Link to={HERO.primary.to} className="btn btn-accent">{HERO.primary.label}</Link>
              <Link to={HERO.secondary.to} className="btn btn-ghost-dark">{HERO.secondary.label}</Link>
            </div>
          </div>
          <figure className="home-hero__figure">
            <div className="instrument">
              <div className="instrument__bar" aria-hidden="true">
                <span>p(&#952; | evidence)</span>
                <span>n = 12</span>
              </div>
              <EvidenceUpdateChart />
              <ul className="chart-legend">
                {HERO.legend.map((l) => (
                  <li key={l.key} className={`legend-${l.key}`}>
                    <span className="legend-swatch" aria-hidden="true" />
                    {l.label}
                  </li>
                ))}
              </ul>
            </div>
            <figcaption>{HERO.chartCaption}</figcaption>
          </figure>
        </div>
      </section>

      {/* C. Outcomes */}
      <section className="section" aria-labelledby="outcomes-title">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">{OUTCOMES.eyebrow}</p>
            <h2 id="outcomes-title">{OUTCOMES.heading}</h2>
          </div>
          <ul className="outcome-list">
            {OUTCOMES.items.map((o) => (
              <li key={o.title}>
                <Link to={o.to} className="outcome">
                  <span className="outcome__title">{o.title}</span>
                  <span className="outcome__text">{o.text}</span>
                  <span className="outcome__service">
                    {o.service} <ArrowIcon />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* D. Capabilities */}
      <section className="section section-alt" aria-labelledby="capabilities-title">
        <div className="container">
          <div className="section-head section-head--split">
            <div>
              <p className="eyebrow">{CAPABILITIES.eyebrow}</p>
              <h2 id="capabilities-title">{CAPABILITIES.heading}</h2>
            </div>
            <Link to={CAPABILITIES.link.to} className="text-link">
              {CAPABILITIES.link.label} <ArrowIcon />
            </Link>
          </div>
          <div className="bento">
            {CAPABILITIES.items.map((c) => (
              <article key={c.id} className={`bento__tile bento__tile--${c.id}${c.feature ? ' is-feature' : ''}`}>
                <div className="bento__body">
                  <IconTile name={CAPABILITY_ICONS[c.id]} />
                  <h3>{c.title}</h3>
                  <p>{c.text}</p>
                  <ul className="tag-list" aria-label={`${c.title} includes`}>
                    {c.tags.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                  <Link to={c.to} className="text-link">
                    Learn more<span className="visually-hidden"> about {c.title}</span> <ArrowIcon />
                  </Link>
                </div>
                {c.id === 'custom-development' && <HeroArt name="agentic" reveal className="bento__art" />}
                {c.image && (
                  <div className="bento__media">
                    <img
                      src={c.image.src}
                      width={c.image.width}
                      height={c.image.height}
                      loading="lazy"
                      decoding="async"
                      alt={c.image.alt}
                    />
                  </div>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* D2. Free tools */}
      <section className="section" aria-labelledby="home-tools-title">
        <div className="container">
          <div className="section-head section-head--split">
            <div>
              <p className="eyebrow">{HOME_TOOLS.eyebrow}</p>
              <h2 id="home-tools-title">{HOME_TOOLS.heading}</h2>
              <p className="section-head__intro">{HOME_TOOLS.intro}</p>
            </div>
            <Link to={HOME_TOOLS.link.to} className="text-link">
              {HOME_TOOLS.link.label} <ArrowIcon />
            </Link>
          </div>
          <ul className="tool-cards">
            {FREE_TOOLS.map((t) => (
              <li key={t.id} className="tool-card">
                <p className="tool-card__tag">{t.tag}</p>
                <h3>{t.title}</h3>
                <p>{t.text}</p>
                <Link to={t.link.to} className="text-link">
                  {t.link.label} <ArrowIcon />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* E. Posterra */}
      <section className="posterra-showcase on-dark" id="posterra" aria-labelledby="posterra-title">
        <div className="container">
          <div className="posterra-showcase__intro">
            <div>
              <p className="eyebrow">{POSTERRA.eyebrow}</p>
              <p className="tag tag-on-dark">{POSTERRA.tag}</p>
              <h2 id="posterra-title">{POSTERRA.name}</h2>
              <p className="posterra-showcase__subtitle">{POSTERRA.subtitle}</p>
              <p>{POSTERRA.description}</p>
              <div className="button-row">
                <a className="btn btn-accent" href={POSTERRA_DEMO_URL} target="_blank" rel="noopener noreferrer">
                  Try the live demo<NewTab />
                </a>
                <a className="btn btn-ghost-dark" href={POSTERRA.github.href} target="_blank" rel="noopener noreferrer">
                  {POSTERRA.github.label}<NewTab />
                </a>
              </div>
              <p className="posterra-showcase__links">
                <Link to={POSTERRA.more.to} className="text-link">{POSTERRA.more.label} <ArrowIcon /></Link>
                <Link to={POSTERRA.kits.to} className="text-link">{POSTERRA.kits.label} <ArrowIcon /></Link>
                <Link to={POSTERRA.operate.to} className="text-link">{POSTERRA.operate.label} <ArrowIcon /></Link>
                <Link to={POSTERRA.implement.to} className="text-link">{POSTERRA.implement.label} <ArrowIcon /></Link>
              </p>
            </div>
            <div className="screen-frame">
              <div className="screen-frame__bar" aria-hidden="true"><span /><span /><span /></div>
              <img
                src={POSTERRA.image.src}
                width={POSTERRA.image.width}
                height={POSTERRA.image.height}
                loading="lazy"
                decoding="async"
                alt={POSTERRA.image.alt}
              />
            </div>
          </div>

          <h3 className="visually-hidden">What Posterra does</h3>
          <ol className="pillar-row">
            {POSTERRA.pillars.map((p, i) => (
              <li key={p.name}>
                <span className="pillar-row__num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                <h4>{p.name}</h4>
                <p>{p.text}</p>
              </li>
            ))}
          </ol>

          <div className="flow-diagram" role="group" aria-labelledby="flow-title">
            <h3 id="flow-title" className="flow-diagram__title">Where Posterra sits</h3>
            <div className="flow-diagram__grid">
              <div className="flow-col flow-col--sources">
                <p className="flow-col__title">{POSTERRA.diagram.sources.title}</p>
                <ul>{POSTERRA.diagram.sources.items.map((i) => <li key={i}>{i}</li>)}</ul>
              </div>
              <div className="flow-col flow-col--core">
                <p className="flow-col__title">{POSTERRA.diagram.core.title}</p>
                <ul>{POSTERRA.diagram.core.items.map((i) => <li key={i}>{i}</li>)}</ul>
              </div>
              <div className="flow-col flow-col--models">
                <p className="flow-col__title">{POSTERRA.diagram.models.title}</p>
                <ul>{POSTERRA.diagram.models.items.map((i) => <li key={i}>{i}</li>)}</ul>
              </div>
              <div className="flow-row">
                <p className="flow-col__title">{POSTERRA.diagram.systems.title}</p>
                <p>{POSTERRA.diagram.systems.text}</p>
              </div>
            </div>
            <p className="flow-diagram__note">{POSTERRA.boundary}</p>
          </div>
        </div>
      </section>

      {/* F. Past work */}
      <section className="section" id="past-work" aria-labelledby="past-work-title">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">{PAST_WORK.eyebrow}</p>
            <h2 id="past-work-title">{PAST_WORK.heading}</h2>
            <p className="section-head__intro">{PAST_WORK.intro}</p>
          </div>
          <ol className="case-list">
            {PAST_WORK.items.map((ex, i) => (
              <li key={ex.name} className="case">
                <p className="case__meta">
                  <span aria-hidden="true">{String(i + 1).padStart(2, '0')}</span> {ex.industry}
                </p>
                <h3>{ex.name}</h3>
                <dl>
                  <dt>Challenge</dt><dd>{ex.challenge}</dd>
                  <dt>System</dt><dd>{ex.system}</dd>
                  <dt>Observed and sustained</dt><dd>{ex.sustained}</dd>
                </dl>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* G. Method */}
      <section className="section section-alt" aria-labelledby="method-title">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">{METHOD.eyebrow}</p>
            <h2 id="method-title">{METHOD.heading}</h2>
          </div>
          <ol className="method">
            {METHOD.steps.map((s, i) => (
              <li key={s.title} className="method__step">
                <span className="method__num" aria-hidden="true">{i + 1}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
          <p className="method__loop">
            <svg className="method__loop-icon" viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20 12a8 8 0 01-14 5.3M4 12a8 8 0 0114-5.3M18 3v4h-4M6 21v-4h4" />
            </svg>
            {METHOD.loopNote}
          </p>
          <div className="every-stage">
            <p className="every-stage__label">Built into every stage</p>
            <ul className="tag-list">
              {METHOD.everyStage.map((t) => <li key={t}>{t}</li>)}
            </ul>
          </div>
        </div>
      </section>

      {/* H. Human and AI */}
      <section className="section" aria-labelledby="collab-title">
        <div className="container collab">
          <div className="collab__text">
            <p className="eyebrow">{COLLABORATION.eyebrow}</p>
            <h2 id="collab-title">{COLLABORATION.heading}</h2>
            <p className="lead">{COLLABORATION.text}</p>
          </div>
          <div className="collab__visual">
            <div className="collab__col collab__col--people">
              <h3>{COLLABORATION.people.title}</h3>
              <ul className="check-list">
                {COLLABORATION.people.items.map((t) => (
                  <li key={t}><CheckIcon size={20} />{t}</li>
                ))}
              </ul>
            </div>
            <CollaborationLoop className="collab__loop" />
            <div className="collab__col collab__col--ai">
              <h3>{COLLABORATION.ai.title}</h3>
              <ul className="check-list">
                {COLLABORATION.ai.items.map((t) => (
                  <li key={t}><CheckIcon size={20} />{t}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* I. Founder */}
      <section className="section section-alt" aria-labelledby="founder-title">
        <div className="container founder-feature">
          <picture className="founder-feature__photo">
            <source srcSet={`${FOUNDER.image.srcSmall} 320w, ${FOUNDER.image.src} 600w`} sizes="(min-width: 768px) 260px, 160px" />
            <img src={FOUNDER.image.src} alt={FOUNDER.image.alt} width="320" height="320" loading="lazy" decoding="async" />
          </picture>
          <div>
            <p className="eyebrow">{FOUNDER.eyebrow}</p>
            <h2 id="founder-title">{FOUNDER.heading}</h2>
            <p className="founder-feature__role">{FOUNDER.name}, {FOUNDER.role}, The Bayes Group</p>
            {FOUNDER.text.map((t) => <p key={t}>{t}</p>)}
            <Link to={FOUNDER.link.to} className="text-link">{FOUNDER.link.label} <ArrowIcon /></Link>
          </div>
        </div>
      </section>

      {/* J. Insights */}
      <section className="section" aria-labelledby="insights-title">
        <div className="container">
          <div className="section-head section-head--split">
            <div>
              <p className="eyebrow">Insights</p>
              <h2 id="insights-title">Latest insights</h2>
            </div>
            <Link to="/insights" className="text-link">All insights <ArrowIcon /></Link>
          </div>
          <div className="article-grid">
            {[...ARTICLES]
              .sort((x, y) => y.date.localeCompare(x.date))
              .slice(0, 3)
              .map((a) => (
                <ArticleCard key={a.slug} article={a} level="h3" />
              ))}
          </div>
        </div>
      </section>

      {/* K. Conversion */}
      <section className="closing on-dark" aria-labelledby="closing-title">
        <BellCurveMotif className="band-motif" />
        <div className="container closing__inner">
          <h2 id="closing-title">{CLOSING.heading}</h2>
          <div className="button-row button-row--center">
            <Link to={CLOSING.primary.to} className="btn btn-accent">{CLOSING.primary.label}</Link>
          </div>
          <ul className="closing__paths">
            {CLOSING.paths.map((p) => (
              <li key={p.label}>
                {p.external ? (
                  <a href={p.href} target="_blank" rel="noopener noreferrer" className="text-link">
                    {p.label}<NewTab /> <ArrowIcon />
                  </a>
                ) : (
                  <Link to={p.to!} className="text-link">{p.label} <ArrowIcon /></Link>
                )}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}

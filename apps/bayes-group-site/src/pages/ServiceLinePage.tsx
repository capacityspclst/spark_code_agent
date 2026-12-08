import * as React from 'react';
import { Link, useLocation, useParams } from 'react-router-dom';
import { useDocumentTitle } from '../lib/useDocumentTitle';
import { getServiceLine, SUPPORTING } from '../content/portfolio';
import { getOffering } from '../content/engagements';
import { ArrowIcon, CheckIcon, ClockIcon, IconTile } from '../components/Icons';
import { DataGridMotif } from '../components/Motifs';
import ContactBand from '../components/ContactBand';
import NotFoundPage from './NotFoundPage';
import ResearchCitation from '../components/ResearchCitation';
import { HeroArt } from '../components/Illustrations';


export default function ServiceLinePage() {
  const { slug = '' } = useParams();
  const { pathname } = useLocation();
  useDocumentTitle(pathname);
  const line = getServiceLine(slug);
  if (!line) return <NotFoundPage />;

  const offerings = line.engagements.map(getOffering).filter((o): o is NonNullable<typeof o> => !!o);
  const related = line.related.map(getServiceLine).filter((s): s is NonNullable<typeof s> => !!s);

  return (
    <div className="service-line-page">
      <section className="page-hero hero band-navy service-hero" aria-labelledby="line-title">
        <DataGridMotif className="band-motif" />
        <div className="container band-content service-hero__grid">
          <div>
            <nav aria-label="Breadcrumb" className="breadcrumb breadcrumb--on-dark">
              <Link to="/services">Services</Link> <span aria-hidden="true">/</span> <span aria-current="page">{line.title}</span>
            </nav>
            <p className="eyebrow">{line.eyebrow}</p>
            <h1 id="line-title">{line.title}</h1>
            <p className="lead">{line.short}</p>
            <div className="button-row">
              <Link to="/contact" className="btn btn-accent">{line.cta}</Link>
              <a href="#ways-to-engage" className="btn btn-ghost-dark">Ways to engage</a>
            </div>
          </div>
          {line.slug === 'ai-finops-governance' || line.slug === 'posterra-implementation' ? (
            <div className="screen-frame service-hero__shot">
              <div className="screen-frame__bar" aria-hidden="true"><span /><span /><span /></div>
              <img
                src={line.slug === 'ai-finops-governance' ? '/images/posterra-ai-ledger-2026-12.png' : '/images/posterra-policies-2026-12.png'}
                width="1300"
                height="813"
                alt={
                  line.slug === 'ai-finops-governance'
                    ? 'An AI spend report with every AI cost charged to a team'
                    : 'Posterra policies: rules checked before every model call and connector action'
                }
              />
            </div>
          ) : (
            <HeroArt name={line.slug === 'agentic-ai-engineering' ? 'agentic' : 'leadership'} className="service-hero__art" />
          )}
        </div>
      </section>

      <section className="section" aria-labelledby="problem-title">
        <div className="container problem-grid">
          <div>
            <p className="eyebrow">The problem</p>
            <h2 id="problem-title">What we hear</h2>
            <p className="problem-grid__text">{line.problem}</p>
            <ResearchCitation page={line.slug} />
          </div>
          <div className="audience-panel">
            <h3>Who it is for</h3>
            <ul className="check-list">
              {line.audience.map((a) => (
                <li key={a}>
                  <CheckIcon size={20} /> <span>{a}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section section-alt" aria-labelledby="deliver-title">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">What we deliver</p>
            <h2 id="deliver-title">The work</h2>
          </div>
          <ul className="deliver-grid">
            {line.deliver.map((d) => (
              <li key={d.name} className="card deliver-item">
                <IconTile name={d.icon} />
                <h3>{d.name}</h3>
                <p>{d.text}</p>
              </li>
            ))}
          </ul>
          {line.slug === 'agentic-ai-engineering' && (
            <div className="supporting-inline" id="supporting">
              <h3>{SUPPORTING.heading}</h3>
              <ul>
                {SUPPORTING.items.map((c) => (
                  <li key={c.name}>
                    <strong>{c.name}.</strong> {c.text}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>

      <section className="section" aria-labelledby="results-title">
        <div className="container">
          <h2 id="results-title" className="visually-hidden">Deliverables and outcomes</h2>
          <div className="results-grid">
            <div>
              <p className="eyebrow">Typical deliverables</p>
              <h3 className="results-grid__h">What you receive</h3>
              <ul className="deliverable-chips">
                {line.deliverables.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
            </div>
            <div>
              <p className="eyebrow">Business outcomes</p>
              <h3 className="results-grid__h">What changes</h3>
              <ul className="check-list">
                {line.outcomes.map((o) => (
                  <li key={o}>
                    <CheckIcon size={20} /> <span>{o}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="eyebrow">Where it helps</p>
              <h3 className="results-grid__h">Typical situations</h3>
              <ul className="situation-list">
                {line.situations.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
              {line.pastWork && (
                <p className="situation-note">
                  {line.pastWork} <Link to="/#past-work">See past work</Link>
                </p>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="posterra-note on-dark" aria-labelledby="posterra-note-title">
        <div className="container posterra-note__inner">
          <p className="eyebrow">Posterra</p>
          <h2 id="posterra-note-title" className="posterra-note__title">
            {line.slug === 'posterra-implementation' ? 'About Posterra' : 'Where Posterra fits'}
          </h2>
          <p>{line.posterra.text}</p>
          {line.posterra.link && (
            <Link to={line.posterra.link.to} className="text-link">
              {line.posterra.link.label} <ArrowIcon />
            </Link>
          )}
        </div>
      </section>

      <section className="section" id="ways-to-engage" aria-labelledby="engage-title">
        <div className="container">
          <div className="section-head section-head--split">
            <div>
              <p className="eyebrow">Ways to engage</p>
              <h2 id="engage-title">How to start</h2>
            </div>
            <Link to="/engagements" className="text-link">
              All engagements <ArrowIcon />
            </Link>
          </div>
          <ul className="offer-mini-grid">
            {offerings.map((o) => (
              <li key={o.id} className="offer-mini">
                <IconTile name={o.icon} />
                <h3>
                  <Link to={`/engagements#${o.id}`} className="offer-mini__link">{o.name}</Link>
                </h3>
                <p className="offer-duration">
                  <ClockIcon size={16} /> <span>{o.duration}</span>
                </p>
                <p>{o.outcome}</p>
              </li>
            ))}
          </ul>
          {related.length > 0 && (
            <div className="related">
              <h3 className="related__title">Related services</h3>
              <ul>
                {related.map((r) => (
                  <li key={r.slug}>
                    <Link to={`/services/${r.slug}`} className="text-link">
                      {r.title} <ArrowIcon />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>

      {line.tryFree && (
        <section className="section try-free" aria-labelledby="try-free-title">
          <div className="container try-free__inner">
            <div>
              <p className="eyebrow">Free tools</p>
              <h2 id="try-free-title">Try it first, free</h2>
              <p>{line.tryFree.text}</p>
            </div>
            <ul className="try-free__links">
              {line.tryFree.links.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="text-link">
                    {l.label} <ArrowIcon />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <ContactBand
        heading={`${line.cta}.`}
        text="Tell us where you are today. The first conversation is about your problem, not our services."
        label="Book a consultation"
        secondary={{ label: 'See all services', to: '/services' }}
      />
    </div>
  );
}

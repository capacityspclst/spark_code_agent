import * as React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useDocumentTitle } from '../lib/useDocumentTitle';
import {
  ARCHITECTURE, BOUNDARIES, BOUNDARY_NOTE, DEPLOYMENT, DEPLOYMENT_NOTE, INTEGRATIONS, OPEN_SOURCE, RELEASE, LINKS,
} from '../content/posterra';
import { ArrowIcon, CheckIcon, IconTile } from '../components/Icons';
import { DataGridMotif } from '../components/Motifs';
import ContactBand from '../components/ContactBand';
import PosterraNav from '../components/PosterraNav';
import ExternalLink from '../components/ExternalLink';

function Tier({ title, items, className, note }: { title: string; items: string[]; className?: string; note?: string }) {
  return (
    <div className={`arch__box${className ? ` ${className}` : ''}`}>
      <h3 className="arch__title">{title}</h3>
      <ul>
        {items.map((i) => (
          <li key={i}>{i}</li>
        ))}
      </ul>
      {note && <p className="arch__note">{note}</p>}
    </div>
  );
}

function Connector({ label, dashed = false, className = '' }: { label: string; dashed?: boolean; className?: string }) {
  return (
    <p className={`arch__link${dashed ? ' arch__link--dashed' : ''} ${className}`}>
      <span className="arch__link-line" aria-hidden="true" />
      <span className="arch__link-label">{label}</span>
    </p>
  );
}

export default function PosterraArchitecturePage() {
  const { pathname } = useLocation();
  useDocumentTitle(pathname);
  const A = ARCHITECTURE;

  return (
    <div className="posterra-architecture-page">
      <section className="page-hero hero band-navy" aria-labelledby="architecture-title">
        <DataGridMotif className="band-motif" />
        <div className="container band-content">
          <PosterraNav />
          <nav aria-label="Breadcrumb" className="breadcrumb breadcrumb--on-dark">
            <Link to="/posterra">Posterra</Link> <span aria-hidden="true">/</span> <span aria-current="page">Architecture and deployment</span>
          </nav>
          <p className="eyebrow">Architecture</p>
          <h1 id="architecture-title">How Posterra fits into your estate</h1>
          <p className="lead">Where Posterra sits between your people, your models and your systems, what it needs to see each part, and where it runs.</p>
          <nav aria-label="Sections on this page" className="jump-links">
            <ul>
              <li><a href="#diagram">Architecture</a></li>
              <li><a href="#boundaries">What it needs</a></li>
              <li><a href="#deployment">Deployment</a></li>
              <li><a href="#integrations">Integrations</a></li>
              <li><a href="#open-source">Open source and releases</a></li>
            </ul>
          </nav>
        </div>
      </section>

      <section className="section" id="diagram" aria-labelledby="diagram-title">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">Architecture</p>
            <h2 id="diagram-title">One control plane between AI users and AI models</h2>
          </div>
          <figure className="arch" aria-labelledby="arch-caption">
            <div className="arch__grid">
              <Tier title={A.users.title} items={A.users.items} className="arch__users" />
              <Tier title={A.outside.title} items={A.outside.items} className="arch__outside arch__box--dashed" note={A.outside.note} />
              <Connector label="Sign in and call AI through Posterra" className="arch__link--users" />
              <Connector label="Connections and imports you set up" dashed className="arch__link--outside" />
              <div className="arch__core">
                <div className="arch__core-head">
                  <h3 className="arch__title">{A.core.title}</h3>
                  <p className="arch__core-note">{A.core.note}</p>
                </div>
                <ul className="arch__groups">
                  {A.core.groups.map((g) => (
                    <li key={g.name}>
                      <span className="arch__group-name">{g.name}</span>
                      <span className="arch__group-items">{g.items.join(' · ')}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <Connector label="The gateway calls models, the Connector Hub calls systems, telemetry and alerts go out" className="arch__link--down" />
              {A.models.map((m) => (
                <Tier key={m.title} title={m.title} items={m.items} className="arch__bottom" />
              ))}
              <Tier title={A.systems.title} items={A.systems.items} className="arch__bottom" />
              <Tier title={A.destinations.title} items={A.destinations.items} className="arch__bottom" />
            </div>
            <figcaption id="arch-caption" className="arch__caption">
              Posterra architecture. Solid lines: traffic that goes through Posterra. Dashed: AI that Posterra sees only through connections and imports you set up.
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="section section-alt" id="boundaries" aria-labelledby="boundaries-title">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">Boundaries</p>
            <h2 id="boundaries-title">What Posterra sees, and what it needs</h2>
          </div>
          <div className="table-wrap">
            <table className="boundary-table">
              <caption className="visually-hidden">What Posterra sees in each area, and the integration it needs</caption>
              <thead>
                <tr>
                  <th scope="col">Area</th>
                  <th scope="col">What Posterra sees</th>
                  <th scope="col">What it needs</th>
                </tr>
              </thead>
              <tbody>
                {BOUNDARIES.map((b) => (
                  <tr key={b.area}>
                    <th scope="row">{b.area}</th>
                    <td data-label="What Posterra sees">{b.sees}</td>
                    <td data-label="What it needs">{b.needs}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="boundary-note">{BOUNDARY_NOTE}</p>
        </div>
      </section>

      <section className="section" id="deployment" aria-labelledby="deployment-title">
        <div className="container">
          <div className="section-head section-head--split">
            <div>
              <p className="eyebrow">Deployment</p>
              <h2 id="deployment-title">Runs where you do</h2>
            </div>
            <ExternalLink href={LINKS.install.href} className="text-link">
              {LINKS.install.label} <ArrowIcon />
            </ExternalLink>
          </div>
          <ul className="deploy-grid">
            {DEPLOYMENT.map((d) => (
              <li key={d.id} className="deploy-card">
                <IconTile name={d.icon} />
                <h3>{d.name}</h3>
                <p>{d.text}</p>
                <p className="deploy-card__needs"><span>You need</span> {d.needs}</p>
              </li>
            ))}
          </ul>
          <p className="deploy-note">{DEPLOYMENT_NOTE} <ExternalLink href={LINKS.migration.href}>{LINKS.migration.label}</ExternalLink></p>
        </div>
      </section>

      <section className="section section-alt" id="integrations" aria-labelledby="integrations-title">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">Integrations</p>
            <h2 id="integrations-title">What Posterra connects to</h2>
            <p className="section-head__intro">Supported in Posterra {RELEASE.version}. Each connection is set up by an administrator; nothing is connected by default.</p>
          </div>
          <ul className="integration-grid">
            {INTEGRATIONS.map((g) => (
              <li key={g.id} className="integration-group">
                <h3>{g.title}</h3>
                <ul>
                  {g.items.map((i) => (
                    <li key={i}>{i}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section" id="open-source" aria-labelledby="open-source-title">
        <div className="container open-source-grid">
          <div>
            <p className="eyebrow">Open source</p>
            <h2 id="open-source-title">{OPEN_SOURCE.heading}</h2>
            <ul className="check-list open-source-list">
              {OPEN_SOURCE.points.map((p) => (
                <li key={p}>
                  <CheckIcon size={20} /> <span>{p}</span>
                </li>
              ))}
            </ul>
            <p className="built-on"><span>Built on</span> {OPEN_SOURCE.builtOn.join(' · ')}</p>
            <p className="open-source-links">
              <ExternalLink href={LINKS.license.href}>{LINKS.license.label}</ExternalLink>
              <ExternalLink href={LINKS.licensing.href}>{LINKS.licensing.label}</ExternalLink>
            </p>
          </div>
          <div className="release-panel">
            <h3>Releases</h3>
            <p className="release-panel__current">
              Current version <strong>{RELEASE.version}</strong>, {RELEASE.dateLabel}: {RELEASE.title}.
            </p>
            <ol className="release-list">
              {RELEASE.history.map((r) => (
                <li key={r.version}>
                  <span className="release-list__version">{r.version}</span>
                  <span>{r.text}</span>
                </li>
              ))}
            </ol>
            <p className="release-panel__note">{RELEASE.maturity}</p>
            <ExternalLink href={LINKS.changelog.href} className="text-link">
              {LINKS.changelog.label} <ArrowIcon />
            </ExternalLink>
          </div>
        </div>
      </section>

      <ContactBand
        heading="Plan a Posterra deployment with us."
        text="We deploy Posterra, connect it to your identity provider, models and systems, and train your team to run it."
        label="Discuss implementation"
        secondary={{ label: 'Posterra Implementation & Support', to: '/services/posterra-implementation' }}
      />
    </div>
  );
}

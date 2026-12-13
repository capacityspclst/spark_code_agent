import * as React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useDocumentTitle } from '../lib/useDocumentTitle';
import {
  POSTERRA_CODE, CODE_HERO, INSTALL_STEPS, INSTALL_NOTES, SHOTS, SIGN_IN, FEATURES, CODE_MATURITY,
} from '../content/posterraCode';
import { ArrowIcon, CheckIcon, DownloadIcon, IconTile } from '../components/Icons';
import { DataGridMotif } from '../components/Motifs';
import ContactBand from '../components/ContactBand';
import PosterraNav from '../components/PosterraNav';
import ExternalLink from '../components/ExternalLink';

/** The download button. A plain link to the release asset: GitHub serves it as a file download. */
function DownloadButton({ className = 'btn btn-accent' }: { className?: string }) {
  return (
    <a href={POSTERRA_CODE.vsix} className={`${className} code-download`}>
      <DownloadIcon /> Download for VS Code
      <span className="visually-hidden"> (Posterra Code {POSTERRA_CODE.version}, VSIX file from GitHub)</span>
    </a>
  );
}

export default function PosterraCodePage() {
  const { pathname } = useLocation();
  useDocumentTitle(pathname);
  const C = POSTERRA_CODE;

  return (
    <div className="posterra-code-page">
      <section className="page-hero hero band-navy posterra-hero" aria-labelledby="code-title">
        <DataGridMotif className="band-motif" />
        <div className="container band-content">
          <PosterraNav />
          <div className="posterra-hero__grid code-hero__grid">
            <div>
              <nav aria-label="Breadcrumb" className="breadcrumb breadcrumb--on-dark">
                <Link to="/posterra">Posterra</Link> <span aria-hidden="true">/</span> <span aria-current="page">Posterra Code</span>
              </nav>
              <p className="eyebrow">{CODE_HERO.eyebrow}</p>
              <h1 id="code-title">{CODE_HERO.title}</h1>
              <p className="lead posterra-hero__lead">{CODE_HERO.lead}</p>
              <p className="posterra-hero__text">{CODE_HERO.text}</p>
              <div className="button-row">
                <DownloadButton />
                <ExternalLink href={C.source} className="btn btn-ghost-dark">View source on GitHub</ExternalLink>
              </div>
              <p className="posterra-release">
                <span className="posterra-release__version">Version {C.version}</span>
                <span aria-hidden="true"> · </span>
                <span>VSIX file, {C.size}</span>
                <span aria-hidden="true"> · </span>
                <span>{C.requires}</span>
                <span aria-hidden="true"> · </span>
                <ExternalLink href={C.release}>Checksum and release notes</ExternalLink>
              </p>
            </div>
            <div className="screen-frame code-hero__shot">
              <div className="screen-frame__bar" aria-hidden="true"><span /><span /><span /></div>
              <img src={CODE_HERO.image.src} width={CODE_HERO.image.width} height={CODE_HERO.image.height} alt={CODE_HERO.image.alt} />
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="install" aria-labelledby="install-title">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">Install</p>
            <h2 id="install-title">Up and running in three steps</h2>
          </div>
          <ol className="kit-steps code-steps">
            {INSTALL_STEPS.map((s) => (
              <li key={s.title}>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                {s.command && (
                  <p className="code-steps__command">
                    <span className="code-steps__label">Or from a terminal:</span>
                    <code>
                      {/* Wrap only between the words, never at a hyphen. */}
                      {s.command.split(' ').map((w, i) => (
                        <React.Fragment key={i}>{i > 0 && ' '}<span className="nowrap">{w}</span></React.Fragment>
                      ))}
                    </code>
                  </p>
                )}
              </li>
            ))}
          </ol>
          <div className="code-install__after">
            <DownloadButton className="btn btn-primary" />
            <ul className="code-notes">
              {INSTALL_NOTES.map((n) => (
                <li key={n}>{n}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section section-alt" id="how" aria-labelledby="how-title">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">How it works</p>
            <h2 id="how-title">You stay in charge of every change</h2>
            <p className="section-head__intro">Real screens from Posterra Code {C.version}, with a sample project.</p>
          </div>
          <ol className="code-shots">
            {SHOTS.map((s) => (
              <li key={s.id}>
                <figure>
                  <div className="code-shots__frame">
                    <img src={s.src} width="720" height="1640" alt={s.alt} loading="lazy" decoding="async" />
                  </div>
                  <figcaption>
                    <h3>{s.title}</h3>
                    <p>{s.caption}</p>
                  </figcaption>
                </figure>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section" id="sign-in" aria-labelledby="sign-in-title">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">Two ways to sign in</p>
            <h2 id="sign-in-title">For your whole organization, or just for you</h2>
          </div>
          <ul className="deploy-grid code-modes">
            {SIGN_IN.map((m) => (
              <li key={m.id} className="deploy-card">
                <IconTile name={m.icon} />
                <h3>{m.title}</h3>
                <p>{m.intro}</p>
                <ul className="check-list">
                  {m.points.map((p) => (
                    <li key={p}>
                      <CheckIcon size={20} />
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
                <p className="deploy-card__needs">
                  <span>Availability</span>
                  {m.note}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section-alt" id="features" aria-labelledby="features-title">
        <div className="container">
          <div className="section-head section-head--split">
            <div>
              <p className="eyebrow">What it does</p>
              <h2 id="features-title">Made for people new to coding agents</h2>
            </div>
            <ExternalLink href={C.docs} className="text-link">
              Full documentation <ArrowIcon />
            </ExternalLink>
          </div>
          <ul className="capability-grid">
            {FEATURES.map((f) => (
              <li key={f.title} className="capability-card">
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="posterra-note on-dark" aria-labelledby="open-title">
        <div className="container posterra-note__inner">
          <p className="eyebrow">Open source</p>
          <h2 id="open-title" className="posterra-note__title">Read every line before you install it</h2>
          <p>{CODE_MATURITY}</p>
          <ul className="posterra-links">
            <li><ExternalLink href={C.source} className="text-link">Source code <ArrowIcon /></ExternalLink></li>
            <li><ExternalLink href={C.releases} className="text-link">All releases <ArrowIcon /></ExternalLink></li>
            <li><ExternalLink href={C.license} className="text-link">Apache License 2.0 <ArrowIcon /></ExternalLink></li>
          </ul>
        </div>
      </section>

      <ContactBand
        heading="Bringing coding agents to a whole team?"
        text="We set up Posterra so every developer’s agent works within one budget, your rules and your policies."
        label="Talk to us"
        secondary={{ label: 'Posterra Implementation & Support', to: '/services/posterra-implementation' }}
      />
    </div>
  );
}

import * as React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useDocumentTitle } from '../lib/useDocumentTitle';
import { DataGridMotif } from '../components/Motifs';
import ContactBand from '../components/ContactBand';
import { ArrowIcon } from '../components/Icons';
import { FREE_TOOLS } from '../content/tools';

export { FREE_TOOLS };


export default function ToolsPage() {
  const { pathname } = useLocation();
  useDocumentTitle(pathname);
  return (
    <div className="tools-page">
      <section className="page-hero hero band-navy" aria-labelledby="tools-title">
        <DataGridMotif className="band-motif" />
        <div className="container band-content">
          <p className="eyebrow">Free tools</p>
          <h1 id="tools-title">Free AI tools you can use today</h1>
          <p className="lead">Build something useful in your browser and download it, or install our open-source coding agent for VS Code. Free to use: the browser tools keep what you type on your device, and each tool has short, plain terms.</p>
        </div>
      </section>

      <section className="section" aria-labelledby="tools-list-title">
        <div className="container">
          <h2 id="tools-list-title" className="visually-hidden">The tools</h2>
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

      <ContactBand
        heading="Need more than a free tool?"
        text="We build AI agents and automation that reach production, and help teams run AI safely and within budget."
        label="Talk to us"
        secondary={{ label: 'Our services', to: '/services' }}
      />
    </div>
  );
}

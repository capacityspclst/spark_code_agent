import * as React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useDocumentTitle } from '../lib/useDocumentTitle';
import { DataGridMotif } from '../components/Motifs';
import ContactBand from '../components/ContactBand';
import { ArrowIcon } from '../components/Icons';

export const FREE_TOOLS = [
  {
    id: 'skill-builder',
    title: 'Skill builder',
    tag: 'Claude · Codex · Copilot · Cursor · Gemini CLI',
    text: 'Build a skill that teaches your AI tool one job, such as a release checklist, a report format or a code review. Checks for clarity, size and security run as you type.',
    link: { label: 'Build a skill', to: '/tools/skill-builder' },
  },
  {
    id: 'starter-kits',
    title: 'Agent starter kits',
    tag: 'Langflow · Posterra Studio',
    text: 'Choose one of five AI agents, from a customer FAQ assistant to an invoice extractor, make it yours and download it to run in Langflow.',
    link: { label: 'Build a starter kit', to: '/posterra/starter-kits' },
  },
];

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
          <p className="lead">Build something useful in your browser and download it. Free to use: what you type stays on your device, and each tool has short, plain terms.</p>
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

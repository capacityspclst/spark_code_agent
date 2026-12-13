import * as React from 'react';
import { Link } from 'react-router-dom';
import { Wordmark } from './Wordmark';
import { COPYRIGHT, FOOTER_LINE, CONTACT_EMAIL, LOCATION_LINE, LINKEDIN_URL } from '../content/site';
import { POSTERRA_DEMO_URL, POSTERRA_REPO } from '../content/posterra';

type FooterLink = { label: string; to?: string; href?: string };

const GROUPS: { title: string; links: FooterLink[] }[] = [
  {
    title: 'Solutions',
    links: [
      { label: 'By problem', to: '/solutions' },
      { label: 'Industries', to: '/industries' },
      { label: 'Training', to: '/training' },
    ],
  },
  {
    title: 'Services',
    links: [
      { label: 'Fractional AI Leadership', to: '/services/fractional-ai-leadership' },
      { label: 'AI FinOps & Governance', to: '/services/ai-finops-governance' },
      { label: 'Agentic AI Engineering', to: '/services/agentic-ai-engineering' },
      { label: 'Posterra Implementation', to: '/services/posterra-implementation' },
      { label: 'Engagements', to: '/engagements' },
      { label: 'How we build', to: '/systems' },
    ],
  },
  {
    title: 'Posterra',
    links: [
      { label: 'Overview', to: '/posterra' },
      { label: 'Capabilities', to: '/posterra/capabilities' },
      { label: 'Architecture', to: '/posterra/architecture' },
      { label: 'Posterra Code', to: '/posterra/code' },
      { label: 'Starter kits', to: '/posterra/starter-kits' },
      { label: 'Live demo', href: POSTERRA_DEMO_URL },
      { label: 'Source on GitHub', href: POSTERRA_REPO },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About', to: '/about' },
      { label: 'Insights', to: '/insights' },
      { label: 'Free tools', to: '/tools' },
      { label: 'Contact', to: '/contact' },
      { label: 'LinkedIn', href: LINKEDIN_URL },
      { label: 'Privacy', to: '/privacy' },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="site-footer on-dark">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Wordmark onDark />
            <p>{FOOTER_LINE}</p>
            <p>{LOCATION_LINE}</p>
            <a className="footer-email" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
          </div>
          <nav aria-label="Footer" className="footer-nav">
            {GROUPS.map((g) => (
              <div className="footer-col" key={g.title}>
                <h2 className="footer-heading">{g.title}</h2>
                <ul>
                  {g.links.map((l) => (
                    <li key={l.label}>
                      {l.to ? (
                        <Link to={l.to}>{l.label}</Link>
                      ) : (
                        <a href={l.href} target="_blank" rel="noopener noreferrer">
                          {l.label}
                          <span className="visually-hidden"> (opens in a new tab)</span>
                        </a>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>
        <div className="footer-bottom">
          <p className="footer-copy">{COPYRIGHT}</p>
          <p className="footer-copy">Evidence. Engineering. Impact.</p>
        </div>
      </div>
    </footer>
  );
}

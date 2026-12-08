import * as React from 'react';
import { useLocation } from 'react-router-dom';
import { useDocumentTitle } from '../lib/useDocumentTitle';
import { PRIVACY, PRIVACY_UPDATED } from '../content/privacy';

export default function PrivacyPage() {
  const { pathname } = useLocation();
  useDocumentTitle(pathname);
  return (
    <div className="privacy-page">
      <section className="section article-section">
        <div className="article-column">
          <h1 className="article-title">Privacy notice</h1>
          <p className="byline muted">
            Last updated <time dateTime={PRIVACY_UPDATED.iso}>{PRIVACY_UPDATED.label}</time>
          </p>
          <div className="article-body">
            {PRIVACY.map((s) => (
              <section key={s.heading} aria-labelledby={`privacy-${s.heading.toLowerCase().replace(/[^a-z]+/g, '-')}`}>
                <h2 id={`privacy-${s.heading.toLowerCase().replace(/[^a-z]+/g, '-')}`}>{s.heading}</h2>
                {s.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
                {s.points && (
                  <ul>
                    {s.points.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

import * as React from 'react';
import { Link } from 'react-router-dom';
import { BellCurveMotif } from './Motifs';
import { ArrowIcon } from './Icons';

/** Closing band for inner pages: one heading, one sentence, the consultation button and an optional second path. */
export default function ContactBand({
  heading,
  text,
  label = 'Book a consultation',
  secondary,
}: {
  heading: string;
  text?: string;
  label?: string;
  secondary?: { label: string; to: string };
}) {
  const id = React.useId().replace(/[^a-zA-Z0-9]/g, '');
  return (
    <section className="cta-band contact-band" aria-labelledby={`cb-${id}`}>
      <BellCurveMotif className="band-motif" />
      <div className="container band-content">
        <p className="eyebrow">Next step</p>
        <h2 id={`cb-${id}`}>{heading}</h2>
        {text && <p className="contact-band__text">{text}</p>}
        <div className="button-row contact-band__actions">
          <Link to="/contact" className="btn btn-accent">{label}</Link>
          {secondary && (
            <Link to={secondary.to} className="text-link">
              {secondary.label} <ArrowIcon />
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}

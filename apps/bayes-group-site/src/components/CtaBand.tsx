import * as React from 'react';
import { Link } from 'react-router-dom';
import { SYSTEMS_CTA } from '../content/systems';

export default function CtaBand() {
  return (
    <section className="cta-band cta-light">
      <div className="container">
        <p className="eyebrow">Next step</p>
        <h2>{SYSTEMS_CTA.heading}</h2>
        <Link to={SYSTEMS_CTA.button.to} className="btn btn-primary">
          {SYSTEMS_CTA.button.label}
        </Link>
      </div>
    </section>
  );
}

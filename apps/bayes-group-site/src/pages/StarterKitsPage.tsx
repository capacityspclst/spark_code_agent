import * as React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useDocumentTitle } from '../lib/useDocumentTitle';
import { DataGridMotif } from '../components/Motifs';
import PosterraNav from '../components/PosterraNav';
import ContactBand from '../components/ContactBand';
import {
  LANGFLOW_VERSION,
  STARTER_KITS,
  TERMS,
  TERMS_VERSION,
  cleanValues,
  defaultValues,
  type KitField,
  type KitValues,
  type StarterKit,
} from '../content/starterKits';
import { BASE_FLOW_URL, LICENSE_URLS, buildKitFiles, type Flow } from '../lib/starterKits';
import { zip } from '../lib/zip';
import { isValidEmail, CONTACT_EMAIL } from '../lib/contactForm';
import { AlertIcon } from '../components/Icons';

export const KIT_API = '/api/starter-kits/download';

const ERRORS: Record<string, string> = {
  email: 'Please enter a valid email address.',
  terms: 'Please confirm that you accept the terms of use.',
  'terms-version': 'The terms of use have changed since this page loaded. Please reload the page and read them again.',
  rate: 'Too many downloads from your connection in the last minute. Please wait a minute and try again.',
  default: `We couldn’t start the download. Please try again, or email us at ${CONTACT_EMAIL}.`,
};

function Field({ kit, field, value, onChange }: { kit: StarterKit; field: KitField; value: string; onChange: (v: string) => void }) {
  const id = `kit-${kit.id}-${field.id}`;
  const help = field.help ? `${id}-help` : undefined;
  const common = { id, value, className: 'form-control', 'aria-describedby': help, onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => onChange(e.target.value) };
  return (
    <div className="kit-field">
      <label htmlFor={id}>{field.label}</label>
      {field.help && (
        <p id={help} className="kit-field__help">
          {field.help}
        </p>
      )}
      {field.kind === 'select' ? (
        <select {...common}>
          {field.options!.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
      ) : field.kind === 'text' ? (
        <input type="text" maxLength={field.maxLength} autoComplete="off" {...common} />
      ) : (
        <textarea rows={field.rows ?? 4} maxLength={field.maxLength} {...common} />
      )}
    </div>
  );
}

type Status = { state: 'idle' } | { state: 'sending' } | { state: 'done' } | { state: 'error'; message: string };

export default function StarterKitsPage() {
  const { pathname } = useLocation();
  useDocumentTitle(pathname);

  const [kitId, setKitId] = React.useState<StarterKit['id']>(STARTER_KITS[0].id);
  const [values, setValues] = React.useState<Record<string, KitValues>>(() => Object.fromEntries(STARTER_KITS.map((k) => [k.id, defaultValues(k)])));
  const [email, setEmail] = React.useState('');
  const [accepted, setAccepted] = React.useState(false);
  const [updates, setUpdates] = React.useState(false);
  const [website, setWebsite] = React.useState('');
  const [errors, setErrors] = React.useState<{ email?: string; terms?: string }>({});
  const [status, setStatus] = React.useState<Status>({ state: 'idle' });
  const lastFile = React.useRef<{ url: string; name: string } | null>(null);

  const kit = STARTER_KITS.find((k) => k.id === kitId)!;
  const kitValues = values[kit.id];
  const preview = kit.instructions(cleanValues(kit, kitValues));

  const setField = (fieldId: string, v: string) => setValues((all) => ({ ...all, [kit.id]: { ...all[kit.id], [fieldId]: v } }));

  React.useEffect(
    () => () => {
      if (lastFile.current) URL.revokeObjectURL(lastFile.current.url);
    },
    [],
  );

  function save(url: string, name: string) {
    const a = document.createElement('a');
    a.href = url;
    a.download = name;
    document.body.appendChild(a);
    a.click();
    a.remove();
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const next: typeof errors = {};
    if (!isValidEmail(email)) next.email = ERRORS.email;
    if (!accepted) next.terms = ERRORS.terms;
    setErrors(next);
    if (next.email || next.terms) {
      document.getElementById(next.email ? 'kit-email' : 'kit-accept')?.focus();
      return;
    }
    setStatus({ state: 'sending' });
    try {
      const res = await fetch(KIT_API, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim(), kit: kit.id, accepted: true, termsVersion: TERMS_VERSION, updates, website }),
      });
      const body = await res.json().catch(() => ({}));
      if (!res.ok || !body.ok) {
        setStatus({ state: 'error', message: ERRORS[body.error] ?? ERRORS.default });
        return;
      }
      const [base, apache, langflow] = await Promise.all([
        fetch(BASE_FLOW_URL).then((r) => r.json() as Promise<Flow>),
        fetch(LICENSE_URLS.apache).then((r) => r.text()),
        fetch(LICENSE_URLS.langflow).then((r) => r.text()),
      ]);
      const today = new Date().toISOString().slice(0, 10);
      const bytes = zip(buildKitFiles(kit, kitValues, { base, apache, langflow }, today));
      if (lastFile.current) URL.revokeObjectURL(lastFile.current.url);
      lastFile.current = { url: URL.createObjectURL(new Blob([bytes], { type: 'application/zip' })), name: `${kit.id}-starter-kit.zip` };
      save(lastFile.current.url, lastFile.current.name);
      setStatus({ state: 'done' });
    } catch {
      setStatus({ state: 'error', message: ERRORS.default });
    }
  }

  return (
    <div className="starter-kits-page">
      <section className="page-hero hero band-navy" aria-labelledby="kits-title">
        <DataGridMotif className="band-motif" />
        <div className="container band-content">
          <PosterraNav />
          <nav aria-label="Breadcrumb" className="breadcrumb breadcrumb--on-dark">
            <Link to="/posterra">Posterra</Link> <span aria-hidden="true">/</span> <span aria-current="page">Starter kits</span>
          </nav>
          <p className="eyebrow">Posterra Studio · Free starter kits</p>
          <h1 id="kits-title">Build an AI agent you can download and run</h1>
          <p className="lead">
            Choose one of five agents, make it yours, and download it as a starter kit for Langflow, the open-source builder inside Posterra Studio. Free to use, for demonstration only.
          </p>
        </div>
      </section>

      <div className="section kit-builder-wrap">
        <div className="container">
          <form className="kit-builder" onSubmit={onSubmit} noValidate aria-labelledby="kits-title">
            <div className="kit-notice" role="note">
              <p>
                <strong>For demonstration only.</strong> The starter kits are free to use and share. They are provided as is, without warranty of any kind, and The Bayes Group LLC accepts no liability for their use. Review and test anything you build before using it with real data. <a href="#terms">Read the terms of use</a>.
              </p>
            </div>

            <section className="kit-step kit-step--choose" aria-labelledby="choose-title">
              <div className="kit-step__head">
                <span className="kit-step__num" aria-hidden="true">1</span>
                <h2 id="choose-title">Choose a starting point</h2>
              </div>
              <fieldset className="kit-choices">
                <legend className="visually-hidden">Starter kit</legend>
                {STARTER_KITS.map((k) => (
                  <label key={k.id} className={`kit-choice${k.id === kit.id ? ' is-selected' : ''}`}>
                    <input type="radio" name="kit" value={k.id} checked={k.id === kit.id} onChange={() => setKitId(k.id)} />
                    <span className="kit-choice__name">{k.name}</span>
                    <span className="kit-choice__summary">{k.summary}</span>
                  </label>
                ))}
              </fieldset>
            </section>

            <section className="kit-step kit-step--customize" aria-labelledby="customize-title">
              <div className="kit-step__head">
                <span className="kit-step__num" aria-hidden="true">2</span>
                <h2 id="customize-title">Make it yours</h2>
                <button type="button" className="text-button kit-reset" onClick={() => setValues((all) => ({ ...all, [kit.id]: defaultValues(kit) }))}>
                  Reset this kit
                </button>
              </div>
              <p className="kit-step__intro">{kit.does}</p>
              {kit.fields.map((f) => (
                <Field key={`${kit.id}-${f.id}`} kit={kit} field={f} value={kitValues[f.id]} onChange={(v) => setField(f.id, v)} />
              ))}
            </section>

            <aside className="kit-preview" aria-labelledby="preview-title">
              <h3 id="preview-title">What your agent will do</h3>
              <ol className="kit-flow">
                <li>
                  <span>Chat Input</span> takes the message or document
                </li>
                <li>
                  <span>Prompt Template</span> holds the instructions below
                </li>
                <li>
                  <span>Language Model</span> is the model you choose in Langflow
                </li>
                <li>
                  <span>Chat Output</span> returns the answer
                </li>
              </ol>
              <h4 className="kit-preview__label">Instructions</h4>
              <pre className="kit-preview__prompt" tabIndex={0} aria-label={`Instructions for the ${kit.name}`}>
                {preview}
              </pre>
              <p className="kit-preview__note">Everything you type here stays in your browser. Only your email and the kit you choose are sent to us.</p>
            </aside>

            <section className="kit-step kit-step--download kit-download" id="download" aria-labelledby="download-title">
              <div className="kit-step__head">
                <span className="kit-step__num" aria-hidden="true">3</span>
                <h2 id="download-title">Download your kit</h2>
              </div>
              <p className="kit-step__intro">
                A ZIP file with the agent as a Langflow {LANGFLOW_VERSION} flow, a README with how to run it, the terms of use and the licenses.
              </p>
              <div className="kit-field">
                <div className="field-head">
                  <label htmlFor="kit-email">Email address</label>
                  <span className="required-tag">Required</span>
                </div>
                <input
                  id="kit-email"
                  className="form-control"
                  type="email"
                  autoComplete="email"
                  maxLength={254}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  aria-invalid={errors.email ? 'true' : undefined}
                  aria-describedby={errors.email ? 'kit-email-error' : undefined}
                  required
                  aria-required="true"
                />
                {errors.email && (
                  <p id="kit-email-error" className="error-message">
                    <AlertIcon />
                    {errors.email}
                  </p>
                )}
              </div>
              <div className="kit-check">
                <input
                  id="kit-accept"
                  type="checkbox"
                  checked={accepted}
                  onChange={(e) => setAccepted(e.target.checked)}
                  aria-invalid={errors.terms ? 'true' : undefined}
                  aria-describedby={errors.terms ? 'kit-accept-error' : undefined}
                  required
                  aria-required="true"
                />
                <label htmlFor="kit-accept">
                  {TERMS.acknowledgement} <a href="#terms">Read the terms</a>
                </label>
              </div>
              {errors.terms && (
                <p id="kit-accept-error" className="error-message">
                  <AlertIcon />
                  {errors.terms}
                </p>
              )}
              <div className="kit-check">
                <input id="kit-updates" type="checkbox" checked={updates} onChange={(e) => setUpdates(e.target.checked)} />
                <label htmlFor="kit-updates">Optional: send me occasional news about Posterra and The Bayes Group.</label>
              </div>
              <div className="kit-trap" aria-hidden="true">
                <label htmlFor="kit-website">Leave this field empty</label>
                <input id="kit-website" type="text" tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} />
              </div>
              <p className="kit-download__privacy">
                We keep your email, the kit you chose, your acceptance of the terms and your choice about news. <Link to="/privacy">Privacy notice</Link>
              </p>
              <div className="button-row">
                <button type="submit" className="btn btn-primary" disabled={status.state === 'sending'}>
                  {status.state === 'sending' ? 'Preparing your kit…' : `Download the ${kit.name} kit`}
                </button>
              </div>
              <div className="kit-status" role="status" aria-live="polite">
                {status.state === 'done' && (
                  <p className="kit-status__ok">
                    Your download has started.{' '}
                    <button type="button" className="text-button" onClick={() => lastFile.current && save(lastFile.current.url, lastFile.current.name)}>
                      Download it again
                    </button>
                  </p>
                )}
                {status.state === 'error' && (
                  <p className="error-message">
                    <AlertIcon />
                    {status.message}
                  </p>
                )}
              </div>
            </section>
          </form>
        </div>
      </div>

      <section className="section section-alt" aria-labelledby="run-title">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">After you download</p>
            <h2 id="run-title">Run it in four steps</h2>
          </div>
          <ol className="kit-steps">
            <li>
              <h3>Install Langflow</h3>
              <p>Langflow is free and open source. Use version {LANGFLOW_VERSION} or later, on your own computer or a server.</p>
            </li>
            <li>
              <h3>Import the flow</h3>
              <p>Unzip the kit and upload the .json file on Langflow’s projects page.</p>
            </li>
            <li>
              <h3>Choose a model</h3>
              <p>Pick a cloud model with your own API key, or run one locally with Ollama so your data stays on your computer.</p>
            </li>
            <li>
              <h3>Try it</h3>
              <p>Open the Playground and send the sample message that comes with the kit, then your own.</p>
            </li>
          </ol>
        </div>
      </section>

      <section className="section" id="terms" aria-labelledby="terms-title">
        <div className="container kit-terms">
          <div className="kit-terms__head">
            <h2 id="terms-title">{TERMS.title}</h2>
            <p className="muted small">Version {TERMS_VERSION}</p>
            <p>{TERMS.intro}</p>
          </div>
          <ul className="kit-terms__list">
            {TERMS.points.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </div>
      </section>

      <ContactBand
        heading="Want your agents run safely, on your own data?"
        text="Posterra runs agents like these with approved models, budgets, policies and a record of every call. We can set it up with you."
        label="Talk to us"
        secondary={{ label: 'Posterra capabilities', to: '/posterra/capabilities#build' }}
      />
    </div>
  );
}

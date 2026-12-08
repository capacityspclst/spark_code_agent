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
import DownloadGate, { type DownloadGateHandle } from '../components/DownloadGate';

export const KIT_API = '/api/starter-kits/download';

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

export default function StarterKitsPage() {
  const { pathname } = useLocation();
  useDocumentTitle(pathname);

  const [kitId, setKitId] = React.useState<StarterKit['id']>(STARTER_KITS[0].id);
  const [values, setValues] = React.useState<Record<string, KitValues>>(() => Object.fromEntries(STARTER_KITS.map((k) => [k.id, defaultValues(k)])));
  const gate = React.useRef<DownloadGateHandle>(null);

  const kit = STARTER_KITS.find((k) => k.id === kitId)!;
  const kitValues = values[kit.id];
  const preview = kit.instructions(cleanValues(kit, kitValues));

  const setField = (fieldId: string, v: string) => setValues((all) => ({ ...all, [kit.id]: { ...all[kit.id], [fieldId]: v } }));

  async function buildZip() {
    const [base, apache, langflow] = await Promise.all([
      fetch(BASE_FLOW_URL).then((r) => r.json() as Promise<Flow>),
      fetch(LICENSE_URLS.apache).then((r) => r.text()),
      fetch(LICENSE_URLS.langflow).then((r) => r.text()),
    ]);
    const today = new Date().toISOString().slice(0, 10);
    return { bytes: zip(buildKitFiles(kit, kitValues, { base, apache, langflow }, today)), name: `${kit.id}-starter-kit.zip` };
  }

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    void gate.current?.submit();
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
              <DownloadGate
                ref={gate}
                idPrefix="kit"
                apiPath={KIT_API}
                choice={{ kit: kit.id }}
                termsVersion={TERMS_VERSION}
                acknowledgement={TERMS.acknowledgement}
                privacy="We keep your email, the kit you chose, your acceptance of the terms and your choice about news."
                buttonLabel={`Download the ${kit.name} kit`}
                busyLabel="Preparing your kit…"
                build={buildZip}
              />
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

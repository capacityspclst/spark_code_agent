import * as React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useDocumentTitle } from '../lib/useDocumentTitle';
import { DataGridMotif } from '../components/Motifs';
import ContactBand from '../components/ContactBand';
import DownloadGate, { type DownloadGateHandle } from '../components/DownloadGate';
import { AlertIcon, CheckIcon } from '../components/Icons';
import {
  ACCESS,
  COMMANDS_FIELD,
  FIELD_GROUPS,
  SKILL_FAQ,
  SKILL_PATTERNS,
  SKILL_TARGETS,
  SKILL_TERMS,
  SKILL_TERMS_VERSION,
  type Access,
  type SkillField,
  type SkillPattern,
  type SkillTarget,
  type SkillValues,
  type TextFieldId,
} from '../content/skillBuilder';
import { CHECK_GROUPS, buildSkill, checkSkill, slugify, stripHidden, summarize, type Check, type CheckAction } from '../lib/skillBuilder';
import { zip } from '../lib/zip';

export const SKILL_API = '/api/skill-builder/download';

const TEXT_IDS: TextFieldId[] = ['name', 'does', 'when', 'notWhen', 'inputs', 'steps', 'output', 'rules', 'checks', 'refTitle', 'refWhen', 'reference', 'commands'];
const LEVEL_LABEL = { fail: 'Fix', warn: 'Improve', pass: 'Passed' } as const;
const GROUP_LABEL = Object.fromEntries(CHECK_GROUPS.map((g) => [g.id, g.label]));

function Field({ field, value, onChange }: { field: SkillField; value: string; onChange: (v: string) => void }) {
  const id = `skill-${field.id}`;
  const help = field.help ? `${id}-help` : undefined;
  const common = {
    id,
    value,
    className: `form-control${field.mono ? ' form-control--mono' : ''}`,
    'aria-describedby': help,
    spellCheck: field.mono ? false : undefined,
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => onChange(e.target.value),
  };
  return (
    <div className="kit-field">
      <label htmlFor={id}>{field.label}</label>
      {field.help && (
        <p id={help} className="kit-field__help">
          {field.help}
        </p>
      )}
      {field.kind === 'text' ? <input type="text" maxLength={field.maxLength} autoComplete="off" {...common} /> : <textarea rows={field.rows ?? 4} maxLength={field.maxLength} {...common} />}
    </div>
  );
}

function CheckItem({ check, onAction }: { check: Check; onAction: (a: CheckAction) => void }) {
  return (
    <li className={`skill-check skill-check--${check.level}`}>
      <span className="skill-check__icon" aria-hidden="true">
        {check.level === 'pass' ? <CheckIcon size={16} /> : <AlertIcon size={16} />}
      </span>
      <span className="skill-check__body">
        <span className="skill-check__group">
          <span className="visually-hidden">{LEVEL_LABEL[check.level]}: </span>
          {GROUP_LABEL[check.group]}
        </span>
        <span className="skill-check__text">{check.text}</span>
        {check.action && (
          <button type="button" className="text-button skill-check__fix" onClick={() => onAction(check.action!)}>
            {check.action === 'fix-name' ? 'Fix the name' : 'Remove them'}
          </button>
        )}
      </span>
    </li>
  );
}

export default function SkillBuilderPage() {
  const { pathname } = useLocation();
  useDocumentTitle(pathname);

  const [targetId, setTargetId] = React.useState<SkillTarget['id']>(SKILL_TARGETS[0].id);
  const [patternId, setPatternId] = React.useState<SkillPattern['id']>(SKILL_PATTERNS[0].id);
  const [values, setValues] = React.useState<Record<string, SkillValues>>(() => Object.fromEntries(SKILL_PATTERNS.map((p) => [p.id, { ...p.values }])));
  const gate = React.useRef<DownloadGateHandle>(null);

  const target = SKILL_TARGETS.find((t) => t.id === targetId)!;
  const pattern = SKILL_PATTERNS.find((p) => p.id === patternId)!;
  const v = values[pattern.id];
  const built = buildSkill(v, target);
  const checks = checkSkill(v, target);
  const counts = summarize(checks);
  const open = checks.filter((c) => c.level !== 'pass').sort((a, b) => (a.level === b.level ? 0 : a.level === 'fail' ? -1 : 1));
  const passed = checks.filter((c) => c.level === 'pass');
  const folder = built.name || 'your-skill';

  const set = <K extends keyof SkillValues>(key: K, value: SkillValues[K]) => setValues((all) => ({ ...all, [pattern.id]: { ...all[pattern.id], [key]: value } }));

  function onAction(action: CheckAction) {
    if (action === 'fix-name') set('name', slugify(v.name));
    if (action === 'strip-hidden') {
      setValues((all) => {
        const next = { ...all[pattern.id] };
        for (const id of TEXT_IDS) next[id] = stripHidden(next[id]);
        return { ...all, [pattern.id]: next };
      });
    }
  }

  async function buildZip() {
    return { bytes: zip(built.files.map((f) => ({ name: f.path, content: f.content }))), name: `${built.name}.zip` };
  }

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    void gate.current?.submit();
  }

  const blocked = counts.fail
    ? `Fix the ${counts.fail === 1 ? 'problem' : `${counts.fail} problems`} marked Fix in the checks before downloading.`
    : undefined;
  const install = (text: string) => text.replace(/\{name\}/g, folder);

  return (
    <div className="skill-builder-page">
      <section className="page-hero hero band-navy" aria-labelledby="skills-title">
        <DataGridMotif className="band-motif" />
        <div className="container band-content">
          <nav aria-label="Breadcrumb" className="breadcrumb breadcrumb--on-dark">
            <Link to="/tools">Free tools</Link> <span aria-hidden="true">/</span> <span aria-current="page">Skill builder</span>
          </nav>
          <p className="eyebrow">Free tools · Skill builder</p>
          <h1 id="skills-title">Build an AI skill that does one job well</h1>
          <p className="lead">
            Answer a few questions and download a skill for Claude, OpenAI Codex, GitHub Copilot, Cursor or Gemini CLI. Checks run as you type, so it comes out specific, well structured,
            efficient and with safety rules built in.
          </p>
        </div>
      </section>

      <div className="section kit-builder-wrap">
        <div className="container">
          <form className="kit-builder skill-builder" onSubmit={onSubmit} noValidate aria-labelledby="skills-title">
            <div className="kit-notice" role="note">
              <p>
                <strong>Read every skill before you install it.</strong> A skill gives instructions to an AI tool that may be able to read files and run commands. The skill builder is free,
                its skills are provided as is, without warranty of any kind, and The Bayes Group LLC accepts no liability for their use. <a href="#terms">Read the terms of use</a>.
              </p>
            </div>

            <section className="kit-step skill-step--tool" aria-labelledby="tool-title">
              <div className="kit-step__head">
                <span className="kit-step__num" aria-hidden="true">1</span>
                <h2 id="tool-title">Choose your AI tool</h2>
              </div>
              <fieldset className="kit-choices skill-tools">
                <legend className="visually-hidden">AI tool</legend>
                {SKILL_TARGETS.map((t) => (
                  <label key={t.id} className={`kit-choice${t.id === target.id ? ' is-selected' : ''}`}>
                    <input type="radio" name="tool" value={t.id} checked={t.id === target.id} onChange={() => setTargetId(t.id)} />
                    <span className="kit-choice__name">{t.name}</span>
                    <span className="kit-choice__summary">{t.summary}</span>
                  </label>
                ))}
              </fieldset>
            </section>

            <section className="kit-step skill-step--start" aria-labelledby="start-title">
              <div className="kit-step__head">
                <span className="kit-step__num" aria-hidden="true">2</span>
                <h2 id="start-title">Choose a starting point</h2>
              </div>
              <fieldset className="kit-choices">
                <legend className="visually-hidden">Starting point</legend>
                {SKILL_PATTERNS.map((p) => (
                  <label key={p.id} className={`kit-choice${p.id === pattern.id ? ' is-selected' : ''}`}>
                    <input type="radio" name="pattern" value={p.id} checked={p.id === pattern.id} onChange={() => setPatternId(p.id)} />
                    <span className="kit-choice__name">{p.name}</span>
                    <span className="kit-choice__summary">{p.summary}</span>
                  </label>
                ))}
              </fieldset>
            </section>

            <section className="kit-step skill-step--describe" aria-labelledby="describe-title">
              <div className="kit-step__head">
                <span className="kit-step__num" aria-hidden="true">3</span>
                <h2 id="describe-title">Describe your skill</h2>
                <button type="button" className="text-button kit-reset" onClick={() => setValues((all) => ({ ...all, [pattern.id]: { ...pattern.values } }))}>
                  Reset
                </button>
              </div>
              {FIELD_GROUPS.map((g) => (
                <fieldset key={g.id} className="skill-group">
                  <legend>{g.title}</legend>
                  {g.intro && <p className="kit-step__intro">{g.intro}</p>}
                  {g.fields.map((f) => (
                    <Field key={`${pattern.id}-${f.id}`} field={f} value={v[f.id]} onChange={(val) => set(f.id, val)} />
                  ))}
                </fieldset>
              ))}
              <fieldset className="skill-group">
                <legend>Tools and safety</legend>
                <p className="kit-step__intro">Give it the least access the job needs. Your AI tool still asks before it acts, as it is set up to.</p>
                <fieldset className="skill-access">
                  <legend>What it may do</legend>
                  {ACCESS.map((a) => (
                    <div key={a.value} className="kit-check">
                      <input id={`skill-access-${a.value}`} type="radio" name="access" value={a.value} checked={v.access === a.value} onChange={() => set('access', a.value as Access)} />
                      <label htmlFor={`skill-access-${a.value}`}>{a.label}</label>
                    </div>
                  ))}
                </fieldset>
                {v.access === 'commands' && <Field field={COMMANDS_FIELD} value={v.commands} onChange={(val) => set('commands', val)} />}
                <div className="kit-check">
                  <input
                    id="skill-manual"
                    type="checkbox"
                    checked={v.manual && !!target.manual}
                    disabled={!target.manual}
                    onChange={(e) => set('manual', e.target.checked)}
                    aria-describedby="skill-manual-help"
                  />
                  <label htmlFor="skill-manual">Only run it when I ask for it by name</label>
                </div>
                <p id="skill-manual-help" className="kit-field__help skill-indent">
                  {target.manual === 'frontmatter' && 'Recommended for skills that change files or run commands. Adds disable-model-invocation to the skill.'}
                  {target.manual === 'codex-yaml' && 'Recommended for skills that change files or run commands. Adds agents/openai.yaml, which tells Codex not to choose the skill on its own.'}
                  {!target.manual && `${target.name} has no setting for this: it decides from the description, so keep “Use it when” narrow.`}
                </p>
                <div className="kit-check">
                  <input id="skill-sensitive" type="checkbox" checked={v.sensitive} onChange={(e) => set('sensitive', e.target.checked)} />
                  <label htmlFor="skill-sensitive">It may handle personal or confidential information</label>
                </div>
              </fieldset>
            </section>

            <aside className="kit-preview skill-panel" aria-labelledby="checks-title">
              <h3 id="checks-title">Checks</h3>
              <p className="skill-summary">
                <span className={`skill-count skill-count--fail${counts.fail ? '' : ' is-zero'}`}>{counts.fail} to fix</span>{' '}
                <span className={`skill-count skill-count--warn${counts.warn ? '' : ' is-zero'}`}>{counts.warn} to improve</span>{' '}
                <span className="skill-count skill-count--pass">{counts.pass} passed</span>
              </p>
              {open.length > 0 ? (
                <ul className="skill-checks">
                  {open.map((c) => (
                    <CheckItem key={c.id} check={c} onAction={onAction} />
                  ))}
                </ul>
              ) : (
                <p className="skill-allclear">Every check passed.</p>
              )}
              <details className="skill-passed">
                <summary>Show the {passed.length} checks that passed</summary>
                <ul className="skill-checks">
                  {passed.map((c) => (
                    <CheckItem key={c.id} check={c} onAction={onAction} />
                  ))}
                </ul>
              </details>
              <h4 className="kit-preview__label">{folder}/SKILL.md</h4>
              <pre className="kit-preview__prompt skill-preview" tabIndex={0} aria-label={`SKILL.md for ${folder}`}>
                {built.skillMd}
              </pre>
              {built.files.length > 1 && (
                <p className="kit-preview__note">
                  Also in the folder: {built.files.slice(1).map((f) => f.path.slice(folder.length + 1)).join(', ')}.
                </p>
              )}
              <p className="kit-preview__note">Everything you type stays in your browser. Only your email and the AI tool you choose are sent to us.</p>
            </aside>

            <section className="kit-step kit-download skill-step--download" id="download" aria-labelledby="download-title">
              <div className="kit-step__head">
                <span className="kit-step__num" aria-hidden="true">4</span>
                <h2 id="download-title">Download your skill</h2>
              </div>
              <p className="kit-step__intro">
                A ZIP file with the {folder} folder, ready for {target.name}. {target.id === 'claude-app' ? 'Upload it as it is.' : 'Unzip it into your skills folder.'}
              </p>
              <DownloadGate
                ref={gate}
                idPrefix="skill"
                apiPath={SKILL_API}
                choice={{ tool: target.id }}
                termsVersion={SKILL_TERMS_VERSION}
                acknowledgement={SKILL_TERMS.acknowledgement}
                privacy="We keep your email, the AI tool you chose, your acceptance of the terms and your choice about news."
                buttonLabel="Download your skill"
                busyLabel="Preparing your skill…"
                build={buildZip}
                blocked={blocked}
              />
            </section>
          </form>
        </div>
      </div>

      <section className="section section-alt" aria-labelledby="install-title">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">After you download</p>
            <h2 id="install-title">Install it in {target.name}</h2>
            <p className="section-head__intro">Read the skill first: open SKILL.md and check that it says what you expect.</p>
          </div>
          <ol className="kit-steps skill-install">
            {target.install.map((s) => (
              <li key={s.title}>
                <h3>{s.title}</h3>
                <p>{install(s.text)}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section" aria-labelledby="good-title">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">What the checks look for</p>
            <h2 id="good-title">What makes a good skill</h2>
            <p className="section-head__intro">
              Skills follow the open Agent Skills format: a folder with a SKILL.md file that your AI tool reads when a request matches it. The checks follow that format’s guidance and each tool’s
              documentation.
            </p>
          </div>
          <ul className="skill-principles">
            {CHECK_GROUPS.map((g) => (
              <li key={g.id}>
                <h3>{g.label}</h3>
                <p>{g.about}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section-alt" aria-labelledby="faq-title">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">Questions</p>
            <h2 id="faq-title">Questions about AI skills</h2>
          </div>
          <dl className="skill-faq">
            {SKILL_FAQ.map((f) => (
              <div key={f.q}>
                <dt>{f.q}</dt>
                <dd>{f.a}</dd>
              </div>
            ))}
          </dl>
          <p className="skill-faq__more">
            More detail in our guide, <Link to="/insights/how-to-write-an-ai-skill">How to write an AI skill your team can reuse in Claude, Codex and Copilot</Link>.
          </p>
        </div>
      </section>

      <section className="section" id="terms" aria-labelledby="terms-title">
        <div className="container kit-terms">
          <div className="kit-terms__head">
            <h2 id="terms-title">{SKILL_TERMS.title}</h2>
            <p className="muted small">Version {SKILL_TERMS_VERSION}</p>
            <p>{SKILL_TERMS.intro}</p>
          </div>
          <ul className="kit-terms__list">
            {SKILL_TERMS.points.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </div>
      </section>

      <ContactBand
        heading="Rolling out AI tools across a team?"
        text="We help teams adopt AI coding and agent tools with the right permissions, policies and spend controls, and build the skills and agents they need."
        label="Talk to us"
        secondary={{ label: 'Agentic AI Engineering', to: '/services/agentic-ai-engineering' }}
      />
    </div>
  );
}

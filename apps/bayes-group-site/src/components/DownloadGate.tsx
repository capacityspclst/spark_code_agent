import * as React from 'react';
import { Link } from 'react-router-dom';
import { isValidEmail, CONTACT_EMAIL } from '../lib/contactForm';
import { AlertIcon } from './Icons';

/*
 * The download step shared by the free tools (starter kits, skill builder): an email, the acknowledgement of the
 * terms, an optional news opt-in and a hidden field for bots. On submit it records the download with the site's
 * Worker, then builds the file in the browser and saves it. Nothing the visitor typed into the tool is sent.
 */

export const DOWNLOAD_ERRORS: Record<string, string> = {
  email: 'Please enter a valid email address.',
  terms: 'Please confirm that you accept the terms of use.',
  'terms-version': 'The terms of use have changed since this page loaded. Please reload the page and read them again.',
  rate: 'Too many downloads from your connection in the last minute. Please wait a minute and try again.',
  default: `We couldn’t start the download. Please try again, or email us at ${CONTACT_EMAIL}.`,
};

type Status = { state: 'idle' } | { state: 'sending' } | { state: 'done' } | { state: 'error'; message: string };

export type DownloadGateProps = {
  /** Prefix for the field ids: `${idPrefix}-email`, `${idPrefix}-accept` and so on. */
  idPrefix: string;
  apiPath: string;
  /** What the record names: { kit: 'faq-assistant' } or { tool: 'claude-code' }. */
  choice: Record<string, string>;
  termsVersion: string;
  acknowledgement: string;
  privacy: React.ReactNode;
  buttonLabel: string;
  busyLabel: string;
  /** Builds the file once the download is recorded. */
  build: () => Promise<{ bytes: Uint8Array<ArrayBuffer>; name: string }>;
  /** When set, the download is refused with this message (for example, problems the tool's checks found). */
  blocked?: string;
};

function save(url: string, name: string) {
  const a = document.createElement('a');
  a.href = url;
  a.download = name;
  document.body.appendChild(a);
  a.click();
  a.remove();
}

/** The page's <form> wraps the whole tool and the gate is its last step: the form's onSubmit calls `submit()`. */
export type DownloadGateHandle = { submit: () => Promise<void> };

const DownloadGate = React.forwardRef<DownloadGateHandle, DownloadGateProps>(function DownloadGate(
  { idPrefix, apiPath, choice, termsVersion, acknowledgement, privacy, buttonLabel, busyLabel, build, blocked },
  ref,
) {
  const [email, setEmail] = React.useState('');
  const [accepted, setAccepted] = React.useState(false);
  const [updates, setUpdates] = React.useState(false);
  const [website, setWebsite] = React.useState('');
  const [errors, setErrors] = React.useState<{ email?: string; terms?: string }>({});
  const [status, setStatus] = React.useState<Status>({ state: 'idle' });
  const lastFile = React.useRef<{ url: string; name: string } | null>(null);
  const id = (s: string) => `${idPrefix}-${s}`;

  React.useEffect(
    () => () => {
      if (lastFile.current) URL.revokeObjectURL(lastFile.current.url);
    },
    [],
  );

  // A new choice (another kit, another AI tool) makes the last result out of date.
  const choiceKey = JSON.stringify(choice);
  React.useEffect(() => setStatus((s) => (s.state === 'done' ? { state: 'idle' } : s)), [choiceKey]);

  React.useImperativeHandle(ref, () => ({ submit }));

  async function submit() {
    const next: typeof errors = {};
    if (!isValidEmail(email)) next.email = DOWNLOAD_ERRORS.email;
    if (!accepted) next.terms = DOWNLOAD_ERRORS.terms;
    setErrors(next);
    if (next.email || next.terms) {
      document.getElementById(next.email ? id('email') : id('accept'))?.focus();
      return;
    }
    if (blocked) {
      setStatus({ state: 'error', message: blocked });
      return;
    }
    setStatus({ state: 'sending' });
    try {
      const res = await fetch(apiPath, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim(), ...choice, accepted: true, termsVersion, updates, website }),
      });
      const body = await res.json().catch(() => ({}));
      if (!res.ok || !body.ok) {
        setStatus({ state: 'error', message: DOWNLOAD_ERRORS[body.error] ?? DOWNLOAD_ERRORS.default });
        return;
      }
      const file = await build();
      if (lastFile.current) URL.revokeObjectURL(lastFile.current.url);
      lastFile.current = { url: URL.createObjectURL(new Blob([file.bytes], { type: 'application/zip' })), name: file.name };
      save(lastFile.current.url, lastFile.current.name);
      setStatus({ state: 'done' });
    } catch {
      setStatus({ state: 'error', message: DOWNLOAD_ERRORS.default });
    }
  }

  return (
    <>
      <div className="kit-field">
        <div className="field-head">
          <label htmlFor={id('email')}>Email address</label>
          <span className="required-tag">Required</span>
        </div>
        <input
          id={id('email')}
          className="form-control"
          type="email"
          autoComplete="email"
          maxLength={254}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          aria-invalid={errors.email ? 'true' : undefined}
          aria-describedby={errors.email ? id('email-error') : undefined}
          required
          aria-required="true"
        />
        {errors.email && (
          <p id={id('email-error')} className="error-message">
            <AlertIcon />
            {errors.email}
          </p>
        )}
      </div>
      <div className="kit-check">
        <input
          id={id('accept')}
          type="checkbox"
          checked={accepted}
          onChange={(e) => setAccepted(e.target.checked)}
          aria-invalid={errors.terms ? 'true' : undefined}
          aria-describedby={errors.terms ? id('accept-error') : undefined}
          required
          aria-required="true"
        />
        <label htmlFor={id('accept')}>
          {acknowledgement} <a href="#terms">Read the terms</a>
        </label>
      </div>
      {errors.terms && (
        <p id={id('accept-error')} className="error-message">
          <AlertIcon />
          {errors.terms}
        </p>
      )}
      <div className="kit-check">
        <input id={id('updates')} type="checkbox" checked={updates} onChange={(e) => setUpdates(e.target.checked)} />
        <label htmlFor={id('updates')}>Optional: send me occasional news about Posterra and The Bayes Group.</label>
      </div>
      <div className="kit-trap" aria-hidden="true">
        <label htmlFor={id('website')}>Leave this field empty</label>
        <input id={id('website')} type="text" tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} />
      </div>
      <p className="kit-download__privacy">
        {privacy} <Link to="/privacy">Privacy notice</Link>
      </p>
      <div className="button-row">
        <button type="submit" className="btn btn-primary" disabled={status.state === 'sending'}>
          {status.state === 'sending' ? busyLabel : buttonLabel}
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
    </>
  );
});

export default DownloadGate;

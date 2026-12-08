/**
 * @jest-environment jsdom
 */
// /posterra/starter-kits: choose a kit, make it yours, then download behind an email and the acknowledgement.
// Also /privacy, which the download form links to.
import * as React from 'react';
import * as fs from 'fs';
import * as path from 'path';
import { render, screen, cleanup, within, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { STARTER_KITS, TERMS, TERMS_VERSION } from '../../src/content/starterKits';
import { PRIVACY } from '../../src/content/privacy';

const nodeUtil = require('util');
const g: any = globalThis as any;
if (typeof g.TextEncoder === 'undefined') g.TextEncoder = nodeUtil.TextEncoder;
if (typeof g.TextDecoder === 'undefined') g.TextDecoder = nodeUtil.TextDecoder;
g.scrollTo = jest.fn();
(window as any).scrollTo = jest.fn();
(Element.prototype as any).scrollIntoView = jest.fn();

const { MemoryRouter } = require('react-router-dom');
const { AppRoutes } = require('../../src/App');

const PUB = path.join(__dirname, '../../public');
const norm = (s: string | null | undefined) => (s || '').replace(/\s+/g, ' ').trim();

function renderAt(p: string) {
  render(React.createElement(MemoryRouter, { initialEntries: [p] }, React.createElement(AppRoutes)));
  return screen.getByRole('main');
}

type Call = { url: string; init?: RequestInit };
let calls: Call[];
let apiReply: { status: number; body: Record<string, unknown> };
let clicked: { href: string; download: string }[];

beforeEach(() => {
  calls = [];
  clicked = [];
  apiReply = { status: 200, body: { ok: true } };
  g.fetch = jest.fn(async (url: string, init?: RequestInit) => {
    calls.push({ url, init });
    if (url === '/api/starter-kits/download') {
      return { ok: apiReply.status < 400, status: apiReply.status, json: async () => apiReply.body } as any;
    }
    const file = fs.readFileSync(path.join(PUB, url));
    return { ok: true, status: 200, json: async () => JSON.parse(file.toString('utf8')), text: async () => file.toString('utf8') } as any;
  });
  g.URL.createObjectURL = jest.fn(() => 'blob:kit');
  g.URL.revokeObjectURL = jest.fn();
  jest.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(function (this: HTMLAnchorElement) {
    clicked.push({ href: this.getAttribute('href') || '', download: this.download });
  });
});
afterEach(() => {
  cleanup();
  jest.restoreAllMocks();
});

describe('/posterra/starter-kits', () => {
  test('says demonstration only before anything else, and lists the five kits with the first chosen', () => {
    const m = renderAt('/posterra/starter-kits');
    expect(norm(within(m).getByRole('heading', { level: 1 }).textContent)).toBe('Build an AI agent you can download and run');
    const notice = m.querySelector('.kit-notice')!;
    expect(norm(notice.textContent)).toMatch(/^For demonstration only\./);
    expect(norm(notice.textContent)).toContain('accepts no liability');
    // The notice comes before step 1.
    expect(notice.compareDocumentPosition(within(m).getByRole('heading', { name: 'Choose a starting point' })) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    const radios = within(m).getAllByRole('radio') as HTMLInputElement[];
    expect(radios.map((r) => r.value)).toEqual(STARTER_KITS.map((k) => k.id));
    expect(radios[0].checked).toBe(true);
    const tabs = within(m).getByRole('navigation', { name: 'Posterra pages' });
    expect(within(tabs).getByRole('link', { name: 'Starter kits' }).getAttribute('aria-current')).toBe('page');
  });

  test('the preview shows the instructions as you type, and follows the kit you choose', async () => {
    const user = userEvent.setup();
    const m = renderAt('/posterra/starter-kits');
    const prompt = () => norm(m.querySelector('.kit-preview__prompt')!.textContent);
    expect(prompt()).toContain('You are the customer FAQ assistant for Our company.');
    const org = within(m).getByLabelText('Your organization’s name');
    await user.clear(org);
    await user.type(org, 'Lakeside Bikes');
    expect(prompt()).toContain('You are the customer FAQ assistant for Lakeside Bikes.');
    await user.click(within(m).getByRole('radio', { name: /Invoice and form extractor/ }));
    expect(prompt()).toContain('"vendor_name": ...');
    expect(within(m).getByRole('button', { name: 'Download the Invoice and form extractor kit' })).not.toBeNull();
    // Edits are kept per kit.
    await user.click(within(m).getByRole('radio', { name: /Customer FAQ assistant/ }));
    expect(prompt()).toContain('Lakeside Bikes');
  });

  test('no download, and nothing sent, without an email and the acknowledgement', async () => {
    const user = userEvent.setup();
    const m = renderAt('/posterra/starter-kits');
    await user.click(within(m).getByRole('button', { name: /^Download the / }));
    expect(norm(m.querySelector('#kit-email-error')!.textContent)).toBe('Please enter a valid email address.');
    expect(norm(m.querySelector('#kit-accept-error')!.textContent)).toBe('Please confirm that you accept the terms of use.');
    expect(within(m).getByLabelText('Email address').getAttribute('aria-invalid')).toBe('true');
    await user.type(within(m).getByLabelText('Email address'), 'dana@lakeside.test');
    await user.click(within(m).getByRole('button', { name: /^Download the / }));
    expect(m.querySelector('#kit-email-error')).toBeNull();
    expect(m.querySelector('#kit-accept-error')).not.toBeNull();
    expect(calls).toHaveLength(0);
    expect(clicked).toHaveLength(0);
  });

  test('with both, it records the download, then builds and saves the ZIP in the browser', async () => {
    const user = userEvent.setup();
    const m = renderAt('/posterra/starter-kits');
    await user.click(within(m).getByRole('radio', { name: /Support ticket triager/ }));
    await user.type(within(m).getByLabelText('Email address'), ' Dana@Lakeside.test ');
    await user.click(within(m).getByLabelText(new RegExp(TERMS.acknowledgement.slice(0, 40))));
    await user.click(within(m).getByRole('button', { name: 'Download the Support ticket triager kit' }));
    await waitFor(() => expect(clicked).toHaveLength(1));
    const api = calls[0];
    expect(api.url).toBe('/api/starter-kits/download');
    expect(api.init!.method).toBe('POST');
    expect(JSON.parse(api.init!.body as string)).toEqual({
      email: 'Dana@Lakeside.test',
      kit: 'ticket-triage',
      accepted: true,
      termsVersion: TERMS_VERSION,
      updates: false,
      website: '',
    });
    // Only the email, the kit and the choices go to the server: none of the kit's settings.
    expect(api.init!.body as string).not.toContain('Billing');
    expect(calls.slice(1).map((c) => c.url).sort()).toEqual(['/starter-kits/LICENSE-Apache-2.0.txt', '/starter-kits/LICENSE-Langflow-MIT.txt', '/starter-kits/langflow-base.json']);
    expect(clicked[0]).toEqual({ href: 'blob:kit', download: 'ticket-triage-starter-kit.zip' });
    expect(norm(m.querySelector('.kit-status')!.textContent)).toContain('Your download has started.');
  });

  test.each([
    ['rate', 'Too many downloads'],
    ['terms-version', 'The terms of use have changed'],
    ['unavailable', 'We couldn’t start the download'],
  ])('a server refusal (%s) shows a message and downloads nothing', async (error, message) => {
    apiReply = { status: error === 'rate' ? 429 : error === 'terms-version' ? 409 : 503, body: { ok: false, error } };
    const user = userEvent.setup();
    const m = renderAt('/posterra/starter-kits');
    await user.type(within(m).getByLabelText('Email address'), 'dana@lakeside.test');
    await user.click(within(m).getByLabelText(new RegExp(TERMS.acknowledgement.slice(0, 40))));
    await user.click(within(m).getByRole('button', { name: /^Download the / }));
    await waitFor(() => expect(norm(m.querySelector('.kit-status')!.textContent)).toContain(message));
    expect(calls).toHaveLength(1);
    expect(clicked).toHaveLength(0);
  });

  test('the hidden bot field is out of reach for people, and the terms are on the page in full', () => {
    const m = renderAt('/posterra/starter-kits');
    const trap = m.querySelector('.kit-trap')!;
    expect(trap.getAttribute('aria-hidden')).toBe('true');
    expect(trap.querySelector('input')!.getAttribute('tabindex')).toBe('-1');
    const terms = m.querySelector('#terms')!;
    TERMS.points.forEach((p) => expect(norm(terms.textContent)).toContain(p));
    expect(norm(terms.textContent)).toContain(`Version ${TERMS_VERSION}`);
    expect(m.querySelector('#download a[href="/privacy"]')).not.toBeNull();
    const optIn = within(m).getByLabelText(/send me occasional news/) as HTMLInputElement;
    expect(optIn.checked).toBe(false);
  });
});

describe('/privacy', () => {
  test('says what the site keeps and why, including the kit downloads, analytics and how to ask for deletion', () => {
    const m = renderAt('/privacy');
    expect(norm(within(m).getByRole('heading', { level: 1 }).textContent)).toBe('Privacy notice');
    const text = norm(m.textContent);
    PRIVACY.forEach((s) => expect(within(m).getByRole('heading', { level: 2, name: s.heading })).not.toBeNull());
    expect(text).toContain('your email address, the kit you chose');
    expect(text).toContain('stays in your browser');
    expect(text).toContain('Cloudflare Web Analytics');
    expect(text).toContain('sets no cookies');
    expect(text).toContain('delete');
    expect(text).toContain('info@thebayesgroup.com');
  });

  test('the footer links to it on every page', () => {
    renderAt('/');
    expect(within(screen.getByRole('contentinfo')).getByRole('link', { name: 'Privacy' }).getAttribute('href')).toBe('/privacy');
  });
});

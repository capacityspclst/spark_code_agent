/**
 * @jest-environment jsdom
 */
// /tools/skill-builder and /tools: build a skill for your AI tool, see the checks, download it behind an email and
// the acknowledgement. The skill is built in the browser; only the email and the AI tool chosen are sent.
import * as React from 'react';
import { render, screen, cleanup, within, waitFor, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { SKILL_TARGETS, SKILL_TERMS, SKILL_TERMS_VERSION } from '../../src/content/skillBuilder';

const nodeUtil = require('util');
const g: any = globalThis as any;
if (typeof g.TextEncoder === 'undefined') g.TextEncoder = nodeUtil.TextEncoder;
if (typeof g.TextDecoder === 'undefined') g.TextDecoder = nodeUtil.TextDecoder;
g.scrollTo = jest.fn();
(window as any).scrollTo = jest.fn();
(Element.prototype as any).scrollIntoView = jest.fn();

const { MemoryRouter } = require('react-router-dom');
const { AppRoutes } = require('../../src/App');

const norm = (s: string | null | undefined) => (s || '').replace(/\s+/g, ' ').trim();

function renderAt(p: string) {
  render(React.createElement(MemoryRouter, { initialEntries: [p] }, React.createElement(AppRoutes)));
  return screen.getByRole('main');
}

type Call = { url: string; init?: RequestInit };
let calls: Call[];
let clicked: { href: string; download: string }[];
let blobs: Blob[];

beforeEach(() => {
  calls = [];
  clicked = [];
  blobs = [];
  g.fetch = jest.fn(async (url: string, init?: RequestInit) => {
    calls.push({ url, init });
    return { ok: true, status: 200, json: async () => ({ ok: true }) } as any;
  });
  g.URL.createObjectURL = jest.fn((b: Blob) => (blobs.push(b), 'blob:skill'));
  g.URL.revokeObjectURL = jest.fn();
  jest.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(function (this: HTMLAnchorElement) {
    clicked.push({ href: this.getAttribute('href') || '', download: this.download });
  });
});
afterEach(() => {
  cleanup();
  jest.restoreAllMocks();
});

const preview = (m: HTMLElement) => m.querySelector('.skill-preview')!.textContent || '';
const counts = (m: HTMLElement) => norm(m.querySelector('.skill-summary')!.textContent);

async function acceptAndDownload(user: ReturnType<typeof userEvent.setup>, m: HTMLElement) {
  await user.type(within(m).getByLabelText('Email address'), 'dana@lakeside.test');
  await user.click(within(m).getByLabelText(new RegExp(SKILL_TERMS.acknowledgement.slice(0, 40))));
  await user.click(within(m).getByRole('button', { name: 'Download your skill' }));
}

describe('/tools/skill-builder', () => {
  test('the warning comes first; seven AI tools and five starting points, Claude Code and a procedure chosen', () => {
    const m = renderAt('/tools/skill-builder');
    expect(norm(within(m).getByRole('heading', { level: 1 }).textContent)).toBe('Build an AI skill that does one job well');
    const notice = m.querySelector('.kit-notice')!;
    expect(norm(notice.textContent)).toMatch(/^Read every skill before you install it\./);
    expect(norm(notice.textContent)).toContain('accepts no liability');
    const tools = within(m.querySelector('.skill-tools') as HTMLElement).getAllByRole('radio') as HTMLInputElement[];
    expect(tools.map((r) => r.value)).toEqual(SKILL_TARGETS.map((t) => t.id));
    expect(tools[0].checked).toBe(true);
    const start = within(within(m).getByRole('group', { name: 'Starting point' })).getAllByRole('radio') as HTMLInputElement[];
    expect(start.map((r) => r.value)).toEqual(['procedure', 'format', 'review', 'extract', 'blank']);
    expect(preview(m)).toMatch(/^---\nname: preparing-releases\ndescription: "Prepares a software release/);
    expect(preview(m)).toContain('disable-model-invocation: true');
    expect(counts(m)).toMatch(/^0 to fix \d+ to improve \d+ passed$/);
  });

  test('the preview and the checks follow what you type', async () => {
    const user = userEvent.setup();
    const m = renderAt('/tools/skill-builder');
    await user.click(within(m).getByRole('radio', { name: /Write in a set format/ }));
    const name = within(m).getByLabelText('Skill name');
    await user.clear(name);
    await user.type(name, 'Weekly Reports');
    expect(counts(m)).toMatch(/^1 to fix/);
    const fix = within(m.querySelector('.skill-checks') as HTMLElement).getByRole('button', { name: 'Fix the name' });
    await user.click(fix);
    expect((name as HTMLInputElement).value).toBe('weekly-reports');
    expect(preview(m)).toContain('name: weekly-reports');
    expect(counts(m)).toMatch(/^0 to fix/);
  });

  test('a secret in the skill blocks the download, and nothing is sent', async () => {
    const user = userEvent.setup();
    const m = renderAt('/tools/skill-builder');
    // fireEvent: typing a long token key by key is slow and adds nothing here.
    fireEvent.change(within(m).getByLabelText('Rules'), { target: { value: 'Use the key ' + ['sk', 'ant', 'api03', 'x'.repeat(24)].join('-') } });
    expect(counts(m)).toMatch(/^1 to fix/);
    expect(norm(m.querySelector('.skill-check--fail')!.textContent)).toContain('Remove what looks like a password, key or token from: Rules');
    await acceptAndDownload(user, m);
    expect(norm(m.querySelector('.kit-status')!.textContent)).toContain('Fix the problem marked Fix in the checks before downloading.');
    expect(calls).toHaveLength(0);
    expect(clicked).toHaveLength(0);
  });

  test('no download, and nothing sent, without an email and the acknowledgement', async () => {
    const user = userEvent.setup();
    const m = renderAt('/tools/skill-builder');
    await user.click(within(m).getByRole('button', { name: 'Download your skill' }));
    expect(norm(m.querySelector('#skill-email-error')!.textContent)).toBe('Please enter a valid email address.');
    expect(norm(m.querySelector('#skill-accept-error')!.textContent)).toBe('Please confirm that you accept the terms of use.');
    expect(calls).toHaveLength(0);
  });

  test('records the download with the AI tool only, then saves the skill folder as a ZIP', async () => {
    const user = userEvent.setup();
    const m = renderAt('/tools/skill-builder');
    await user.click(within(m).getByRole('radio', { name: /OpenAI Codex/ }));
    expect(norm(within(m).getByRole('heading', { name: /^Install it in/ }).textContent)).toBe('Install it in OpenAI Codex');
    expect(norm(m.querySelector('.skill-install')!.textContent)).toContain('.agents/skills/');
    expect(norm(m.querySelector('.skill-install')!.textContent)).toContain('$preparing-releases');
    expect(norm(m.querySelector('.skill-panel')!.textContent)).toContain('Also in the folder: agents/openai.yaml.');
    await acceptAndDownload(user, m);
    await waitFor(() => expect(clicked).toHaveLength(1));
    expect(calls).toHaveLength(1);
    expect(calls[0].url).toBe('/api/skill-builder/download');
    expect(JSON.parse(calls[0].init!.body as string)).toEqual({
      email: 'dana@lakeside.test',
      tool: 'codex',
      accepted: true,
      termsVersion: SKILL_TERMS_VERSION,
      updates: false,
      website: '',
    });
    // Nothing from the skill itself goes to the server.
    expect(calls[0].init!.body as string).not.toMatch(/CHANGELOG|preparing-releases/);
    expect(clicked[0]).toEqual({ href: 'blob:skill', download: 'preparing-releases.zip' });
    const bytes = await new Promise<Uint8Array>((ok) => {
      const r = new FileReader();
      r.onload = () => ok(new Uint8Array(r.result as ArrayBuffer));
      r.readAsArrayBuffer(blobs[0]);
    });
    const text = new TextDecoder().decode(bytes);
    expect(text).toContain('preparing-releases/SKILL.md');
    expect(text).toContain('preparing-releases/agents/openai.yaml');
    expect(norm(m.querySelector('.kit-status')!.textContent)).toContain('Your download has started.');
  });

  test('“only when I ask” is offered where the tool supports it, and explained where it does not', async () => {
    const user = userEvent.setup();
    const m = renderAt('/tools/skill-builder');
    const box = within(m).getByLabelText('Only run it when I ask for it by name') as HTMLInputElement;
    expect(box.disabled).toBe(false);
    await user.click(within(m).getByRole('radio', { name: /Claude apps/ }));
    expect(box.disabled).toBe(true);
    expect(box.checked).toBe(false);
    expect(norm(m.querySelector('#skill-manual-help')!.textContent)).toContain('Claude apps has no setting for this');
    expect(preview(m)).not.toContain('disable-model-invocation');
    expect(norm(m.querySelector('#download .kit-step__intro')!.textContent)).toContain('Upload it as it is.');
  });

  test('the commands field appears only for command access', async () => {
    const user = userEvent.setup();
    const m = renderAt('/tools/skill-builder');
    expect(within(m).queryByLabelText('Commands it may run')).not.toBeNull();
    await user.click(within(m).getByLabelText('Read files only'));
    expect(within(m).queryByLabelText('Commands it may run')).toBeNull();
    expect(preview(m)).toContain('Read files only. Do not create, change or delete files, and do not run commands.');
  });

  test('the terms are on the page in full, the bot field is hidden, news is opt-in', () => {
    const m = renderAt('/tools/skill-builder');
    const terms = m.querySelector('#terms')!;
    SKILL_TERMS.points.forEach((p) => expect(norm(terms.textContent)).toContain(p));
    expect(norm(terms.textContent)).toContain(`Version ${SKILL_TERMS_VERSION}`);
    expect(m.querySelector('.kit-trap')!.getAttribute('aria-hidden')).toBe('true');
    expect((within(m).getByLabelText(/send me occasional news/) as HTMLInputElement).checked).toBe(false);
    expect(m.querySelector('#download a[href="/privacy"]')).not.toBeNull();
  });
});

describe('/tools', () => {
  test('lists the skill builder and the starter kits', () => {
    const m = renderAt('/tools');
    expect(norm(within(m).getByRole('heading', { level: 1 }).textContent)).toBe('Free AI tools you can use today');
    expect(within(m).getByRole('link', { name: 'Build a skill' }).getAttribute('href')).toBe('/tools/skill-builder');
    expect(within(m).getByRole('link', { name: 'Build a starter kit' }).getAttribute('href')).toBe('/posterra/starter-kits');
  });

  test('the header has a Free tools menu, marked active on the tool pages', () => {
    renderAt('/tools/skill-builder');
    const nav = screen.getByRole('navigation', { name: 'Main' });
    expect(Array.from(nav.querySelectorAll('a.nav-link[data-active="true"]')).map((a) => norm(a.textContent))).toEqual(['Free tools']);
  });
});

describe('/privacy', () => {
  test('covers the skill builder downloads', () => {
    const m = renderAt('/privacy');
    expect(norm(m.textContent)).toContain('When you download a skill we keep your email address, the AI tool you chose');
    expect(norm(m.textContent)).toContain('What you type into a starter kit or the skill builder stays in your browser.');
  });
});

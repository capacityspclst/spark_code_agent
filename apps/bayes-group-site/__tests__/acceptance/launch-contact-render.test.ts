/**
 * @jest-environment jsdom
 */
import * as React from 'react';
import { render, screen, within, cleanup, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

const nodeUtil = require('util');
const g: any = globalThis as any;
if (typeof g.TextEncoder === 'undefined') g.TextEncoder = nodeUtil.TextEncoder;
if (typeof g.TextDecoder === 'undefined') g.TextDecoder = nodeUtil.TextDecoder;
g.scrollTo = jest.fn();
(window as any).scrollTo = jest.fn();
(Element.prototype as any).scrollIntoView = jest.fn();

const { MemoryRouter } = require('react-router-dom');
const { AppRoutes } = require('../../src/App');
const { buildContactMailto, SUCCESS_MESSAGE } = require('../../src/lib/contactForm');

const norm = (s: string | null | undefined) =>
  (s || '').replace(/[\u2018\u2019]/g, "'").replace(/\s+/g, ' ').trim();

function renderContact() {
  render(React.createElement(MemoryRouter, { initialEntries: ['/contact'] }, React.createElement(AppRoutes)));
  const main = screen.getByRole('main');
  const form = main.querySelector('form') as HTMLElement;
  if (!form) throw new Error('No form on /contact');
  return { main, form };
}

// Navigation capture: window.location (href/assign/replace), window.open and anchor.click().
let navigated: string[] = [];
const realLocation: any = window.location;
let locationStubbed = false;
let openSpy: jest.SpyInstance | null = null;
let clickSpy: jest.SpyInstance | null = null;

function makeLocationStub(): any {
  let current = 'http://localhost/contact';
  const stub: any = {
    origin: 'http://localhost',
    protocol: 'http:',
    host: 'localhost',
    hostname: 'localhost',
    port: '',
    pathname: '/contact',
    search: '',
    hash: '',
    assign: jest.fn((u: any) => {
      navigated.push(String(u));
    }),
    replace: jest.fn((u: any) => {
      navigated.push(String(u));
    }),
    reload: jest.fn(),
    toString: () => current,
  };
  Object.defineProperty(stub, 'href', {
    configurable: true,
    enumerable: true,
    get: () => current,
    set: (v: any) => {
      navigated.push(String(v));
      if (!String(v).toLowerCase().startsWith('mailto:')) current = String(v);
    },
  });
  return stub;
}

beforeEach(() => {
  navigated = [];
  locationStubbed = false;
  const stub = makeLocationStub();
  try {
    delete (window as any).location;
    (window as any).location = stub;
    locationStubbed = (window as any).location === stub;
  } catch (e) {
    /* try defineProperty */
  }
  if (!locationStubbed) {
    try {
      Object.defineProperty(window, 'location', { configurable: true, writable: true, value: stub });
      locationStubbed = (window as any).location === stub;
    } catch (e) {
      /* cannot stub location in this environment */
    }
  }
  openSpy = jest.spyOn(window, 'open').mockImplementation(((u?: any) => {
    navigated.push(String(u));
    return null;
  }) as any);
  clickSpy = jest.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(function (this: HTMLAnchorElement) {
    navigated.push(this.getAttribute('href') || this.href || '');
  });
});

afterEach(() => {
  cleanup();
  if (openSpy) openSpy.mockRestore();
  if (clickSpy) clickSpy.mockRestore();
  if (locationStubbed) {
    try {
      Object.defineProperty(window, 'location', { configurable: true, writable: true, value: realLocation });
    } catch (e) {
      try {
        (window as any).location = realLocation;
      } catch (e2) {
        /* ignore */
      }
    }
  }
});

const mailtos = () => navigated.filter((u) => u.toLowerCase().startsWith('mailto:'));

describe('contact form opens the email app', () => {
  test('valid submit calls openMailto once with the built link and shows the new message', async () => {
    const user = userEvent.setup();
    const { main, form } = renderContact();
    const f = within(form);
    await user.type(f.getByLabelText(/^Name\b/), 'Test User');
    await user.type(f.getByLabelText(/^Email\b/), 'test.user@example.com');
    await user.selectOptions(f.getByLabelText(/^What can we help with\?/), 'Training');
    await user.type(f.getByLabelText(/^Message\b/), 'We would like a workshop for our analytics team.');
    await user.click(f.getByRole('button', { name: 'Send message' }));

    const expected = buildContactMailto({
      name: 'Test User',
      email: 'test.user@example.com',
      company: '',
      companySize: '',
      topic: 'Training',
      message: 'We would like a workshop for our analytics team.',
    });
    await waitFor(() => expect(mailtos().length).toBeGreaterThan(0));
    expect(mailtos()).toEqual([expected]);

    await waitFor(() => expect(norm(main.textContent)).toContain(SUCCESS_MESSAGE));
    const status = within(main)
      .getAllByRole('status')
      .find((s) => norm(s.textContent).includes(SUCCESS_MESSAGE));
    if (!status) throw new Error(`No role=status element with the success message. Main text: ${norm(main.textContent)}`);
    const link = Array.from(status.querySelectorAll('a')).find(
      (a) => a.getAttribute('href') === 'mailto:info@thebayesgroup.com',
    );
    expect(link).toBeTruthy();
    expect(norm(link!.textContent)).toBe('info@thebayesgroup.com');
    expect(norm(main.textContent)).not.toContain("Thanks, we'll be in touch within one business day.");
    expect((f.getByLabelText(/^Name\b/) as HTMLInputElement).value).toBe('');
  });

  test('invalid submit does not open anything and shows the existing errors', async () => {
    const user = userEvent.setup();
    const { main, form } = renderContact();
    await user.click(within(form).getByRole('button', { name: 'Send message' }));
    const text = norm(main.textContent);
    expect(text).toContain('Please enter your name.');
    expect(text).toContain('Please enter a valid email address.');
    expect(text).toContain('Please enter a message.');
    expect(mailtos()).toEqual([]);
    expect(text).not.toContain(SUCCESS_MESSAGE);
  });

  test('Prefer email? line links to info@thebayesgroup.com', () => {
    const { main } = renderContact();
    const text = norm(main.textContent);
    expect(text).toContain('Prefer email? info@thebayesgroup.com');
    const hrefs = Array.from(main.querySelectorAll('a')).map((a) => a.getAttribute('href'));
    expect(hrefs).toContain('mailto:info@thebayesgroup.com');
    expect(hrefs).not.toContain('mailto:hello@thebayesgroup.com');
  });
});

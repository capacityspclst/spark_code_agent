/**
 * @jest-environment jsdom
 */
import * as React from 'react';
import { render, within, cleanup } from '@testing-library/react';

const nodeUtil = require('util');
const g: any = globalThis as any;
if (typeof g.TextEncoder === 'undefined') g.TextEncoder = nodeUtil.TextEncoder;
if (typeof g.TextDecoder === 'undefined') g.TextDecoder = nodeUtil.TextDecoder;
g.scrollTo = jest.fn();
(window as any).scrollTo = jest.fn();
(Element.prototype as any).scrollIntoView = jest.fn();

const { MemoryRouter } = require('react-router-dom');
const { AppRoutes } = require('../../src/App');

afterEach(() => cleanup());

const ROUTES = ['/', '/services', '/systems', '/training', '/engagements', '/about', '/contact', '/no-such-page'];
const ROLES = [
  'region',
  'link',
  'button',
  'heading',
  'img',
  'navigation',
  'banner',
  'contentinfo',
  'main',
  'textbox',
  'combobox',
  'listbox',
  'option',
  'checkbox',
  'radio',
  'form',
  'list',
  'listitem',
  'article',
  'group',
  'status',
  'figure',
  'complementary',
];
const BAD = /example|illustrative/i;

describe.each(ROUTES)('accessible names on %s', (p) => {
  test('no computed accessible name contains example/examples/illustrative', () => {
    const { container } = render(
      React.createElement(MemoryRouter, { initialEntries: [p] }, React.createElement(AppRoutes)),
    );
    const scope = within(container as HTMLElement);
    // Sanity: the name matcher works on this page (links have names).
    expect(scope.queryAllByRole('link', { hidden: true, name: /\S/ }).length).toBeGreaterThan(0);
    for (const role of ROLES) {
      const bad = scope.queryAllByRole(role as any, { hidden: true, name: BAD });
      if (bad.length) {
        throw new Error(
          `${p}: ${bad.length} element(s) with role ${role} have an accessible name with forbidden wording: ${bad
            .map((e) => e.outerHTML.slice(0, 160))
            .join(' | ')}`,
        );
      }
    }
  });
});

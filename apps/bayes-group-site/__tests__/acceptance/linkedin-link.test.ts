/**
 * @jest-environment jsdom
 */
// The LinkedIn company page (2026-12-08): linked from the footer (every page), the Contact page and the
// Organization structured data (sameAs), all from one constant.
import * as React from 'react';
import { render, screen, cleanup } from '@testing-library/react';
import { LINKEDIN_URL } from '../../src/content/site';

(window as any).scrollTo = jest.fn();
(Element.prototype as any).scrollIntoView = jest.fn();

const { MemoryRouter } = require('react-router-dom');
const { AppRoutes } = require('../../src/App');
const { buildJsonLd } = require('../../src/seo');

afterEach(cleanup);

function renderAt(p: string) {
  render(React.createElement(MemoryRouter, { initialEntries: [p] }, React.createElement(AppRoutes)));
}

describe('LinkedIn company page link', () => {
  test('the URL is the company page', () => {
    expect(LINKEDIN_URL).toBe('https://www.linkedin.com/company/the-bayes-group/');
  });

  test('the Contact page links to it in a new tab', () => {
    renderAt('/contact');
    const main = screen.getByRole('main');
    const links = Array.from(main.querySelectorAll(`a[href="${LINKEDIN_URL}"]`));
    expect(links).toHaveLength(1);
    expect(links[0].getAttribute('target')).toBe('_blank');
    expect((links[0].getAttribute('rel') || '').split(/\s+/)).toEqual(expect.arrayContaining(['noopener', 'noreferrer']));
    expect((links[0].textContent || '').replace(/\s+/g, ' ').trim()).toBe('LinkedIn (opens in a new tab)');
  });

  test.each(['/', '/about', '/services'])('the Organization on %s names it in sameAs', (p) => {
    const graph = JSON.parse(buildJsonLd(p))['@graph'];
    const org = graph.find((n: any) => Array.isArray(n['@type']) && n['@type'].includes('Organization'));
    expect(org.sameAs).toEqual([LINKEDIN_URL]);
  });
});

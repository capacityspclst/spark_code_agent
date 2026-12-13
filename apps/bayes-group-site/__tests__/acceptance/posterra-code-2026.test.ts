/**
 * @jest-environment jsdom
 */
// /posterra/code (founder 2026-12-13): download Posterra Code, the VS Code extension, from its GitHub release.
import * as React from 'react';
import * as fs from 'fs';
import * as path from 'path';
import { render, screen, within, cleanup } from '@testing-library/react';
import { POSTERRA_CODE, CODE_HERO, SHOTS, SIGN_IN, INSTALL_STEPS } from '../../src/content/posterraCode';
import { POSTERRA_REPO } from '../../src/content/posterra';
import { FREE_TOOLS } from '../../src/content/tools';

const nodeUtil = require('util');
const g: any = globalThis as any;
if (typeof g.TextEncoder === 'undefined') g.TextEncoder = nodeUtil.TextEncoder;
if (typeof g.TextDecoder === 'undefined') g.TextDecoder = nodeUtil.TextDecoder;
g.scrollTo = jest.fn();
(window as any).scrollTo = jest.fn();
(Element.prototype as any).scrollIntoView = jest.fn();

const { MemoryRouter } = require('react-router-dom');
const { AppRoutes } = require('../../src/App');
const { buildJsonLd } = require('../../src/seo');

const ROOT = path.resolve(__dirname, '..', '..');
const norm = (s: string | null | undefined) => (s || '').replace(/[‘’]/g, "'").replace(/\s+/g, ' ').trim();
const renderAt = (p: string) =>
  render(React.createElement(MemoryRouter, { initialEntries: [p] }, React.createElement(AppRoutes)));
afterEach(() => cleanup());

function pngSize(file: string): [number, number] {
  const b = fs.readFileSync(file);
  expect(b.subarray(1, 4).toString()).toBe('PNG');
  return [b.readUInt32BE(16), b.readUInt32BE(20)];
}

describe('download address', () => {
  test('is the VSIX on the GitHub release that release-vscode.yml creates for this version', () => {
    expect(POSTERRA_CODE.version).toMatch(/^\d+\.\d+\.\d+$/);
    const tag = `posterra-code-v${POSTERRA_CODE.version}`;
    expect(POSTERRA_CODE.vsix).toBe(`${POSTERRA_REPO}/releases/download/${tag}/posterra-code-${POSTERRA_CODE.version}.vsix`);
    expect(POSTERRA_CODE.release).toBe(`${POSTERRA_REPO}/releases/tag/${tag}`);
    expect(INSTALL_STEPS.map((s) => s.command).filter(Boolean)).toEqual([`code --install-extension posterra-code-${POSTERRA_CODE.version}.vsix`]);
  });
});

describe('/posterra/code', () => {
  test('hero: tab current, h1, download link (same tab, file from GitHub), source link in a new tab, version line', () => {
    renderAt('/posterra/code');
    const main = screen.getByRole('main');
    const tabs = within(main).getByRole('navigation', { name: 'Posterra pages' });
    expect(within(tabs).getByRole('link', { name: 'Posterra Code' }).getAttribute('aria-current')).toBe('page');
    expect(norm(within(main).getByRole('heading', { level: 1 }).textContent)).toBe(CODE_HERO.title);
    const downloads = within(main).getAllByRole('link', { name: /^Download for VS Code/ });
    expect(downloads.length).toBe(2);
    for (const a of downloads) {
      expect(a.getAttribute('href')).toBe(POSTERRA_CODE.vsix);
      expect(a.getAttribute('target')).toBeNull();
      expect(norm(a.textContent)).toContain(`Posterra Code ${POSTERRA_CODE.version}, VSIX file from GitHub`);
    }
    const source = within(main).getAllByRole('link', { name: 'View source on GitHub (opens in a new tab)' })[0];
    expect(source.getAttribute('href')).toBe(POSTERRA_CODE.source);
    expect(norm(main.querySelector('.posterra-release')?.textContent)).toContain(`Version ${POSTERRA_CODE.version}`);
    expect(within(main).getByRole('link', { name: 'Checksum and release notes (opens in a new tab)' }).getAttribute('href')).toBe(POSTERRA_CODE.release);
  });

  test('sections: install steps, three real screens, two ways to sign in with honest availability, features', () => {
    renderAt('/posterra/code');
    const main = screen.getByRole('main');
    const h2s = within(main).getAllByRole('heading', { level: 2 }).map((h) => norm(h.textContent));
    expect(h2s).toEqual(expect.arrayContaining([
      'Up and running in three steps', 'You stay in charge of every change', 'For your whole organization, or just for you',
      'Made for people new to coding agents', 'Read every line before you install it',
    ]));
    const steps = main.querySelectorAll('.code-steps > li');
    expect(steps.length).toBe(3);
    expect(norm(main.textContent)).toContain('Install from VSIX');
    const figures = main.querySelectorAll('.code-shots figure img');
    expect(Array.from(figures).map((i) => i.getAttribute('src'))).toEqual(SHOTS.map((s) => s.src));
    for (const img of Array.from(figures)) expect((img.getAttribute('alt') || '').length).toBeGreaterThan(30);
    const org = SIGN_IN.find((m) => m.id === 'organization')!;
    expect(org.note).toMatch(/next release/);
    expect(norm(main.textContent)).toContain(norm(org.note));
  });

  test('screenshots exist at their stated size and stay small', () => {
    const files = [CODE_HERO.image.src, ...SHOTS.map((s) => s.src)];
    for (const src of files) {
      const file = path.join(ROOT, 'public', src);
      expect(pngSize(file)).toEqual([720, 1640]);
      expect(fs.statSync(file).size).toBeLessThan(120_000);
    }
  });

  test('structured data describes a free, downloadable SoftwareApplication', () => {
    const graph = JSON.parse(buildJsonLd('/posterra/code'))['@graph'];
    const app = graph.find((n: any) => n['@type'] === 'SoftwareApplication');
    expect(app).toMatchObject({
      name: 'Posterra Code',
      softwareVersion: POSTERRA_CODE.version,
      downloadUrl: POSTERRA_CODE.vsix,
      isAccessibleForFree: true,
      offers: { price: '0' },
    });
  });

  test('listed with the free tools and reachable from the home page', () => {
    expect(FREE_TOOLS.map((t) => t.link.to)).toContain('/posterra/code');
    renderAt('/');
    expect(screen.getByRole('main').querySelector('a[href="/posterra/code"]')).not.toBeNull();
  });
});

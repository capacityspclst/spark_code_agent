import { LINKS, PILLARS, POSTERRA_REPO, RELEASE } from '../../src/content/posterra';

test('installation instructions track the published tag', () => {
  expect(LINKS.install.href).toBe(`${POSTERRA_REPO}/blob/v${RELEASE.version}/docs/install/README.md`);
});

test('the 0.7.2 site distinguishes upcoming setup and sign-in from shipped capabilities', () => {
  if (RELEASE.version !== '0.7.2') return;
  const upcoming = PILLARS.flatMap(p => p.capabilities.filter(c => c.next));
  expect(upcoming.map(c => c.name)).toEqual(expect.arrayContaining([
    'Open in VS Code', 'Essentials and add-ons', 'Guided installation', 'Recommended setup',
  ]));
  expect(upcoming.find(c => c.name === 'Open in VS Code')?.text).toContain('0.6.0');
});

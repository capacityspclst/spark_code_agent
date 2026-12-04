import { MISSION, WHY_BAYES, FOUNDERS, VALUES } from '../../src/content/about';

describe('about content', () => {
  test('mission and why bayes', () => {
    expect(MISSION.trim().length).toBeGreaterThan(0);
    expect(WHY_BAYES).toMatch(/bayes/i);
    expect(WHY_BAYES).toMatch(/evidence/i);
    expect(WHY_BAYES).toMatch(/believe/i);
  });

  test('exactly one founder: John Platais', () => {
    const fs: any[] = FOUNDERS as any[];
    expect(fs).toHaveLength(1);
    const f = fs[0];
    expect(f.name).toBe('John Platais');
    expect(f.role).toBe('Founder & Principal');
    expect(f.credentials).toEqual([
      'MS in Data Science, University of Wisconsin-Oshkosh',
      'Certified Agentic AI System Architect (ADaSci)',
      'Listed inventor on 35 US patents',
      'Microsoft Certified Solutions Expert: Data Management and Analytics',
      'Lean Six Sigma Green Belt',
    ]);
    expect(f.placeholder).toBeFalsy();
  });

  test('four values', () => {
    expect(VALUES.map((v) => v.title)).toEqual([
      'Evidence over hype',
      'Build to transfer',
      'Vendor-neutral',
      'Responsible by design',
    ]);
  });
});

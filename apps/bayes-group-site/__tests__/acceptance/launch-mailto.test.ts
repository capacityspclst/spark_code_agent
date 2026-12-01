import {
  buildContactMailto,
  submitContact,
  SUCCESS_MESSAGE,
  CONTACT_EMAIL,
  EMPTY_CONTACT_FORM,
} from '../../src/lib/contactForm';

const full = {
  name: 'Test User',
  email: 'test.user@example.com',
  company: 'Example Corp',
  companySize: '50-249 employees',
  topic: 'Training',
  message: 'We would like a workshop for our analytics team.',
};

function parseMailto(href: string): { to: string; params: Record<string, string> } {
  const q = href.indexOf('?');
  if (!href.startsWith('mailto:') || q === -1) throw new Error(`Not a mailto link with a query: ${href}`);
  const to = href.slice('mailto:'.length, q);
  const params: Record<string, string> = {};
  for (const part of href.slice(q + 1).split('&')) {
    const eq = part.indexOf('=');
    params[part.slice(0, eq).toLowerCase()] = decodeURIComponent(part.slice(eq + 1));
  }
  return { to, params };
}

describe('buildContactMailto', () => {
  test('CONTACT_EMAIL is info@thebayesgroup.com', () => {
    expect(CONTACT_EMAIL).toBe('info@thebayesgroup.com');
  });

  test('full values: address, subject with topic, six body lines', () => {
    const href = buildContactMailto({ ...full } as any);
    expect(typeof href).toBe('string');
    expect(href.startsWith('mailto:info@thebayesgroup.com?')).toBe(true);
    expect(href).not.toMatch(/[\s]/);
    const { to, params } = parseMailto(href);
    expect(to).toBe('info@thebayesgroup.com');
    expect(params.subject).toBe('Consultation request: Training');
    const lines = params.body.split(/\r?\n/);
    expect(lines).toEqual([
      'Name: Test User',
      'Email: test.user@example.com',
      'Company: Example Corp',
      'Company size: 50-249 employees',
      'Topic: Training',
      'Message: We would like a workshop for our analytics team.',
    ]);
  });

  test('subject is URL-encoded exactly with encodeURIComponent', () => {
    const href = buildContactMailto({ ...full } as any);
    expect(href).toContain('subject=' + encodeURIComponent('Consultation request: Training'));
  });

  test('no topic: subject is "Consultation request"', () => {
    const href = buildContactMailto({ ...full, topic: '', company: '', companySize: '' } as any);
    const { params } = parseMailto(href);
    expect(params.subject).toBe('Consultation request');
    const lines = params.body.split(/\r?\n/);
    expect(lines).toHaveLength(6);
    expect(lines[0]).toBe('Name: Test User');
    expect(lines[2]).toMatch(/^Company:\s*$/);
    expect(lines[3]).toMatch(/^Company size:\s*$/);
    expect(lines[4]).toMatch(/^Topic:\s*$/);
    expect(lines[5]).toBe('Message: We would like a workshop for our analytics team.');
  });

  test('special characters are encoded and do not break the query', () => {
    const href = buildContactMailto({
      ...full,
      company: 'Smith & Sons',
      message: 'Budget? 50% & more #1 = yes',
    } as any);
    expect(href.split('&')).toHaveLength(2);
    expect(href).not.toContain('#');
    const { params } = parseMailto(href);
    const lines = params.body.split(/\r?\n/);
    expect(lines[2]).toBe('Company: Smith & Sons');
    expect(lines[5]).toBe('Message: Budget? 50% & more #1 = yes');
  });

  test('is pure: same input gives same output and input is not mutated', () => {
    const input = { ...full };
    const a = buildContactMailto(input as any);
    const b = buildContactMailto(input as any);
    expect(a).toBe(b);
    expect(input).toEqual(full);
  });
});

describe('submitContact returns the mailto link', () => {
  test('valid submit: message, cleared values and mailto from the submitted values', async () => {
    const result: any = await submitContact({ ...full } as any);
    expect(result.ok).toBe(true);
    expect(result.message).toBe(SUCCESS_MESSAGE);
    expect(SUCCESS_MESSAGE).toBe(
      "Your email app should open with your message ready to send. If it didn't, email us at info@thebayesgroup.com.",
    );
    expect(result.values).toEqual(EMPTY_CONTACT_FORM);
    expect(result.mailto).toBe(buildContactMailto({ ...full } as any));
  });

  test('invalid submit has no mailto', async () => {
    const result: any = await submitContact({ ...full, email: 'bad' } as any);
    expect(result.ok).toBe(false);
    expect(result.mailto).toBeFalsy();
  });
});

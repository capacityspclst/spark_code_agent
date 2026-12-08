/**
 * @jest-environment node
 */
// Studio starter kits (2026-12-08): the kits, the flow each one builds, the files in the download and the ZIP.
import * as fs from 'fs';
import * as path from 'path';
import * as zlib from 'zlib';
import {
  STARTER_KITS,
  LANGFLOW_VERSION,
  TERMS,
  TERMS_VERSION,
  cleanValues,
  defaultValues,
  toKeys,
} from '../../src/content/starterKits';
import { buildFlow, buildKitFiles, escapeTemplate, type Flow } from '../../src/lib/starterKits';
import { crc32, zip } from '../../src/lib/zip';

const PUB = path.join(__dirname, '../../public/starter-kits');
const base: Flow = JSON.parse(fs.readFileSync(path.join(PUB, 'langflow-base.json'), 'utf8'));
const apache = fs.readFileSync(path.join(PUB, 'LICENSE-Apache-2.0.txt'), 'utf8');
const langflow = fs.readFileSync(path.join(PUB, 'LICENSE-Langflow-MIT.txt'), 'utf8');
const BANNED = /\b(example|examples|illustrative|placeholder)\b/i;

/** Reads a stored-only ZIP back: name -> bytes, checking every CRC and the central directory. */
function unzip(buf: Uint8Array): Record<string, Buffer> {
  const b = Buffer.from(buf);
  const endAt = b.length - 22;
  expect(b.readUInt32LE(endAt)).toBe(0x06054b50);
  const count = b.readUInt16LE(endAt + 10);
  let cd = b.readUInt32LE(endAt + 16);
  const out: Record<string, Buffer> = {};
  for (let i = 0; i < count; i++) {
    expect(b.readUInt32LE(cd)).toBe(0x02014b50);
    const crc = b.readUInt32LE(cd + 16);
    const size = b.readUInt32LE(cd + 20);
    const nameLen = b.readUInt16LE(cd + 28);
    const at = b.readUInt32LE(cd + 42);
    const name = b.subarray(cd + 46, cd + 46 + nameLen).toString('utf8');
    expect(b.readUInt32LE(at)).toBe(0x04034b50);
    const lnameLen = b.readUInt16LE(at + 26);
    const data = b.subarray(at + 30 + lnameLen, at + 30 + lnameLen + size);
    expect(crc32(data)).toBe(crc);
    out[name] = data;
    cd += 46 + nameLen;
  }
  return out;
}

describe('base flow', () => {
  test('is Langflow’s chat flow at the pinned version, with only built-in components', () => {
    expect(base.last_tested_version).toBe(LANGFLOW_VERSION);
    const generic = base.data.nodes.filter((n) => n.type === 'genericNode');
    expect(generic.map((n) => n.data.type).sort()).toEqual(['ChatInput', 'ChatOutput', 'LanguageModelComponent', 'Prompt']);
    generic.forEach((n) => expect(n.data.node.lf_version).toBe(LANGFLOW_VERSION));
    expect(base.data.nodes.filter((n) => n.type === 'noteNode')).toHaveLength(2);
    const edges = base.data.edges as any[];
    const ids = Object.fromEntries(generic.map((n) => [n.data.type, n.id]));
    expect(edges.map((e) => `${e.source}>${e.target}.${e.data.targetHandle.fieldName}`).sort()).toEqual(
      [
        `${ids.ChatInput}>${ids.LanguageModelComponent}.input_value`,
        `${ids.Prompt}>${ids.LanguageModelComponent}.system_message`,
        `${ids.LanguageModelComponent}>${ids.ChatOutput}.input_value`,
      ].sort(),
    );
    const prompt = generic.find((n) => n.data.type === 'Prompt')!;
    expect(prompt.data.node.template.use_double_brackets.value).toBe(true);
    // No model and no key ship with a kit: the visitor chooses their own.
    const model = generic.find((n) => n.data.type === 'LanguageModelComponent')!.data.node.template;
    expect(model.model.value).toBe('');
    expect(model.api_key.value).toBe('');
  });
});

describe('the five kits', () => {
  test('are the five the founder chose, with unique ids and complete fields', () => {
    expect(STARTER_KITS.map((k) => k.id)).toEqual(['faq-assistant', 'document-summarizer', 'invoice-extractor', 'meeting-actions', 'ticket-triage']);
    for (const k of STARTER_KITS) {
      expect(new Set(k.fields.map((f) => f.id)).size).toBe(k.fields.length);
      for (const f of k.fields) {
        expect(f.default.length).toBeLessThanOrEqual(f.maxLength);
        if (f.kind === 'select') expect(f.options!.map((o) => o.value)).toContain(f.default);
      }
      for (const text of [k.name, k.summary, k.does, ...k.fields.map((f) => `${f.label} ${f.help ?? ''}`)]) expect(text).not.toMatch(BANNED);
    }
  });

  test.each(STARTER_KITS.map((k) => [k.id, k] as const))('%s builds a flow with its instructions, sample and notes', (_id, kit) => {
    const flow = buildFlow(base, kit, defaultValues(kit));
    expect(flow.name).toBe(kit.name);
    const node = (t: string) => flow.data.nodes.find((n) => n.data.type === t)!.data.node.template;
    expect(node('ChatInput').input_value.value).toBe(kit.sample);
    const instructions = node('Prompt').template.value as string;
    expect(instructions).toBe(escapeTemplate(kit.instructions(cleanValues(kit, defaultValues(kit)))));
    expect(instructions).not.toMatch(/\{\{|\}\}/);
    const notes = flow.data.nodes.filter((n) => n.type === 'noteNode').map((n) => n.data.node.description as string);
    expect(notes.join('\n')).toContain('For demonstration only');
    // The base is untouched, so the next kit starts clean.
    expect(base.name).toBe('');
  });

  test('visitor text cannot create template variables, and empty fields fall back to defaults', () => {
    const kit = STARTER_KITS[0];
    const flow = buildFlow(base, kit, { org: 'Shop {{secret}}', faq: '', handoff: '  ', tone: 'shouting' });
    const text = flow.data.nodes.find((n) => n.data.type === 'Prompt')!.data.node.template.template.value as string;
    expect(text).toContain('Shop { {secret} }');
    expect(text).toContain(kit.fields.find((f) => f.id === 'faq')!.default);
    expect(text).toContain('email support@yourcompany.com');
    expect(text).toContain('warm and friendly');
  });

  test('extractor keys come from the field list', () => {
    expect(toKeys('Vendor name\n\nInvoice #\nvendor NAME\n  Total (USD) ')).toEqual(['vendor_name', 'invoice', 'total_usd']);
    const kit = STARTER_KITS.find((k) => k.id === 'invoice-extractor')!;
    expect(kit.instructions(cleanValues(kit, defaultValues(kit)))).toContain('{"vendor_name": ..., "invoice_number": ...');
  });
});

describe('the download', () => {
  test.each(STARTER_KITS.map((k) => [k.id, k] as const))('%s: a valid ZIP with the flow, README, terms and licenses', (_id, kit) => {
    const files = buildKitFiles(kit, defaultValues(kit), { base, apache, langflow }, '2026-12-08');
    const bytes = zip(files, new Date(2026, 11, 8, 9, 30));
    const got = unzip(bytes);
    expect(Object.keys(got).sort()).toEqual(
      [`${kit.id}/${kit.id}.json`, `${kit.id}/README.md`, `${kit.id}/DISCLAIMER.md`, `${kit.id}/LICENSE`, `${kit.id}/NOTICE`].sort(),
    );
    const flow = JSON.parse(got[`${kit.id}/${kit.id}.json`].toString('utf8'));
    expect(flow.name).toBe(kit.name);
    const readme = got[`${kit.id}/README.md`].toString('utf8');
    expect(readme).toContain('For demonstration only');
    expect(readme).toContain(`Langflow ${LANGFLOW_VERSION}`);
    const terms = got[`${kit.id}/DISCLAIMER.md`].toString('utf8');
    expect(terms).toContain(TERMS_VERSION);
    TERMS.points.forEach((p) => expect(terms).toContain(p));
    expect(terms).toContain(TERMS.acknowledgement);
    expect(got[`${kit.id}/LICENSE`].toString('utf8')).toContain('Apache License');
    expect(got[`${kit.id}/NOTICE`].toString('utf8')).toContain('Copyright (c) 2024 Langflow');
    // Optional: write the kits out for the end-to-end run in real Langflow (scripts/check-starter-kits.py).
    const out = process.env.KITS_EXPORT_DIR;
    if (out) fs.writeFileSync(path.join(out, `${kit.id}.zip`), bytes);
  });

  test('CRC-32 matches zlib', () => {
    const data = Buffer.from('The Bayes Group starter kit ✓');
    if (typeof (zlib as any).crc32 === 'function') expect(crc32(data)).toBe((zlib as any).crc32(data));
    expect(crc32(Buffer.from('123456789'))).toBe(0xcbf43926);
  });

  test('the terms say demonstration only, no warranty and no liability', () => {
    const all = [TERMS.intro, ...TERMS.points, TERMS.acknowledgement].join(' ');
    expect(all).toMatch(/demonstration only/i);
    expect(all).toMatch(/as is/i);
    expect(all).toMatch(/no warranty|without warranty/i);
    expect(all).toMatch(/not liable|no liability/i);
    expect(all).toContain('The Bayes Group LLC');
  });
});

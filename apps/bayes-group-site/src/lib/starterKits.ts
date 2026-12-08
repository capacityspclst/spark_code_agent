import { LANGFLOW_VERSION, TERMS, TERMS_VERSION, cleanValues, type KitValues, type StarterKit } from '../content/starterKits';

/*
 * Builds a starter kit in the browser: the Langflow flow, a README, the terms and the licenses.
 * Nothing here talks to a server; the page fetches the base flow and the license texts from /starter-kits/.
 */

export const BASE_FLOW_URL = '/starter-kits/langflow-base.json';
export const LICENSE_URLS = { apache: '/starter-kits/LICENSE-Apache-2.0.txt', langflow: '/starter-kits/LICENSE-Langflow-MIT.txt' };

type FlowNode = { id: string; type?: string; position: { x: number; y: number }; data: { type?: string; node: any } };
export type Flow = { name: string; description: string; data: { nodes: FlowNode[]; edges: unknown[] }; [k: string]: unknown };

/**
 * The Prompt Template runs in double-bracket mode: {{name}} would become a variable. Visitor text never should,
 * so any {{ or }} is broken apart. Single braces (JSON shapes) stay as written.
 */
export function escapeTemplate(text: string): string {
  return text.replace(/\{\{/g, '{ {').replace(/\}\}/g, '} }');
}

function nodeOfType(flow: Flow, type: string): FlowNode {
  const n = flow.data.nodes.find((x) => x.type === 'genericNode' && x.data.type === type);
  if (!n) throw new Error(`Base flow has no ${type} node`);
  return n;
}

function readmeNote(kit: StarterKit): string {
  return [
    `# ${kit.name}`,
    kit.does,
    '',
    '## Quick start',
    '1. Choose a model in the **Language Model** component (see the note beside it).',
    '2. Open the **Playground** and send the sample message, or your own.',
    '3. Change the **Prompt Template** to adjust the instructions.',
    '',
    '**For demonstration only.** Provided as is, without warranty. The Bayes Group LLC accepts no liability for its use. See DISCLAIMER.md in the kit.',
  ].join('\n');
}

const MODEL_NOTE = [
  '### Choose a model',
  'Pick a model in the **Language Model** component.',
  '',
  'Cloud models (OpenAI, Anthropic, Google and others) need your API key: add it under **Settings → Model Providers**. What you send goes to that provider.',
  '',
  'To keep everything on your own computer, run a model with **Ollama** and choose it here.',
].join('\n');

/** The kit's flow: the base with this kit's name, instructions, sample message and notes. */
export function buildFlow(base: Flow, kit: StarterKit, values: KitValues): Flow {
  const v = cleanValues(kit, values);
  const flow: Flow = JSON.parse(JSON.stringify(base));
  flow.name = kit.name;
  flow.description = kit.does;
  nodeOfType(flow, 'ChatInput').data.node.template.input_value.value = kit.sample;
  nodeOfType(flow, 'Prompt').data.node.template.template.value = escapeTemplate(kit.instructions(v));
  // Two notes: the one left of the flow is the README, the other sits beside the model.
  const notes = flow.data.nodes.filter((n) => n.type === 'noteNode').sort((a, b) => a.position.x - b.position.x);
  if (notes.length !== 2) throw new Error('Base flow should have two notes');
  notes[0].data.node.description = readmeNote(kit);
  notes[1].data.node.description = MODEL_NOTE;
  return flow;
}

export function kitFileName(kit: StarterKit): string {
  return `${kit.id}.json`;
}

/** The README in the download: what the kit does, how to run it, what was chosen, and the short disclaimer. */
export function buildReadme(kit: StarterKit, values: KitValues, generatedOn: string): string {
  const v = cleanValues(kit, values);
  const settings = kit.fields.map((f) => {
    const raw = f.kind === 'select' ? f.options!.find((o) => o.value === v[f.id])?.label ?? v[f.id] : v[f.id];
    const shown = raw.includes('\n') ? `\n\n${raw.split('\n').map((l) => `    ${l}`).join('\n')}\n` : ` ${raw}`;
    return `- **${f.label}:**${shown}`;
  });
  return [
    `# ${kit.name}: a Langflow starter kit`,
    '',
    '> **For demonstration only.** This kit is provided as is, without warranty of any kind. The Bayes Group LLC accepts no liability for its use. Read DISCLAIMER.md before using it.',
    '',
    kit.does,
    '',
    '## What is in this kit',
    '',
    `- \`${kitFileName(kit)}\`: the agent, as a Langflow flow (Chat Input, Prompt Template, Language Model, Chat Output).`,
    '- `README.md`: this file.',
    '- `DISCLAIMER.md`: the terms you accepted when you downloaded it.',
    '- `LICENSE`: the Apache License 2.0, which covers this kit.',
    '- `NOTICE`: copyright notices, including the MIT License for the Langflow component code in the flow file.',
    '',
    '## Run it',
    '',
    `1. **Install Langflow** ${LANGFLOW_VERSION} or later, the free, open-source visual builder (langflow.org). It is the same builder inside Posterra Studio.`,
    `2. **Import the flow.** On Langflow’s projects page, upload \`${kitFileName(kit)}\` (or drag the file onto the page).`,
    '3. **Choose a model** in the Language Model component. A cloud model (OpenAI, Anthropic, Google and others) needs your API key, under Settings → Model Providers. To keep your data on your own computer, run a model locally with Ollama and choose it instead.',
    '4. **Try it** in the Playground. A sample message is already in the Chat Input:',
    '',
    kit.sample
      .split('\n')
      .map((l) => `    ${l}`)
      .join('\n'),
    '',
    '5. **Adjust it.** The instructions are in the Prompt Template component. Change them, then test again.',
    '6. **Use it from your own software** through Langflow’s API. The API button on the flow shows the exact request for your installation.',
    '',
    '## Before you rely on it',
    '',
    '- Test it with your own documents and questions, including awkward ones, and check every answer.',
    '- Keep a person in the loop wherever a wrong answer matters.',
    '- A cloud model sends what you type to that provider. Check their terms and your own data rules first.',
    '- Do not put passwords, payment card numbers or other sensitive data into it.',
    '',
    '## Settings you chose',
    '',
    ...settings,
    '',
    `Built on ${generatedOn} for Langflow ${LANGFLOW_VERSION} at thebayesgroup.com/posterra/starter-kits.`,
    '',
    '## Want it governed?',
    '',
    'Posterra runs agents like this one with approved models, budgets, policies and a record of every call. Talk to us at thebayesgroup.com/contact.',
    '',
  ].join('\n');
}

export function buildDisclaimer(): string {
  return [
    `# ${TERMS.title}`,
    '',
    `Version ${TERMS_VERSION}. The Bayes Group LLC, Milwaukee, Wisconsin.`,
    '',
    TERMS.intro,
    '',
    ...TERMS.points.map((p) => `- ${p}`),
    '',
    'When you downloaded this kit you confirmed:',
    '',
    `> ${TERMS.acknowledgement}`,
    '',
  ].join('\n');
}

export function buildNotice(langflowLicense: string): string {
  return [
    'Starter kit',
    'Copyright 2026 The Bayes Group LLC',
    '',
    'Licensed under the Apache License, Version 2.0 (see LICENSE).',
    'Provided for demonstration only, as is, without warranty. See DISCLAIMER.md.',
    '',
    'The flow file contains component code from Langflow (https://github.com/langflow-ai/langflow),',
    'used under the MIT License:',
    '',
    langflowLicense.trim(),
    '',
  ].join('\n');
}

export type KitFile = { name: string; content: string };

/** Every file in the download, under one folder named after the kit. */
export function buildKitFiles(
  kit: StarterKit,
  values: KitValues,
  texts: { base: Flow; apache: string; langflow: string },
  generatedOn: string,
): KitFile[] {
  const dir = kit.id;
  return [
    { name: `${dir}/${kitFileName(kit)}`, content: JSON.stringify(buildFlow(texts.base, kit, values), null, 2) + '\n' },
    { name: `${dir}/README.md`, content: buildReadme(kit, values, generatedOn) },
    { name: `${dir}/DISCLAIMER.md`, content: buildDisclaimer() },
    { name: `${dir}/LICENSE`, content: texts.apache },
    { name: `${dir}/NOTICE`, content: buildNotice(texts.langflow) },
  ];
}

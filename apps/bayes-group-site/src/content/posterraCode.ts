// /posterra/code: Posterra Code, the VS Code extension (founder 2026-12-13: a download on the site, from a GitHub
// release built by Posterra's CI; first public version 0.4.0).
// Every statement here was checked against the Posterra repository (main @ cd6b148): clients/vscode/README.md,
// docs/posterra-code.md and .github/workflows/release-vscode.yml.
// The download address is fixed per version. When Posterra Code ships a new version: bump VERSION (and SIZE), check
// the copy against docs/posterra-code.md, retake the screenshots if the panel changed. ~/site-watch flags the bump.
import { POSTERRA_REPO } from './posterra';

const VERSION = '0.5.0';
const TAG = `posterra-code-v${VERSION}`;
const DOCS = `${POSTERRA_REPO}/blob/main/docs/posterra-code.md`;

export const POSTERRA_CODE = {
  version: VERSION,
  /** The VSIX attached to the GitHub release (release-vscode.yml names it posterra-code-<version>.vsix). */
  vsix: `${POSTERRA_REPO}/releases/download/${TAG}/posterra-code-${VERSION}.vsix`,
  release: `${POSTERRA_REPO}/releases/tag/${TAG}`,
  releases: `${POSTERRA_REPO}/releases`,
  source: `${POSTERRA_REPO}/tree/main/clients/vscode`,
  docs: DOCS,
  license: `${POSTERRA_REPO}/blob/main/LICENSE`,
  size: 'about 300 KB',
  requires: 'VS Code 1.90 or later',
};

export const CODE_HERO = {
  eyebrow: 'Posterra Code · VS Code extension · Open source',
  title: 'A coding agent that shows you its plan first.',
  lead: 'Pick a task, see what the agent will do, and approve each change before it is saved.',
  text: 'Posterra Code works through your organization’s Posterra, or on its own with your Anthropic, OpenAI or Google Gemini key.',
  image: {
    src: '/images/posterra-code-skills-2026-12.png',
    width: 720,
    height: 1640,
    alt: 'The Posterra Code panel in VS Code: skill cards such as Fix a failing test and Write tests, a spend badge at the top showing $4.25 of $40, and the message box set to Guided',
  },
};

export const INSTALL_STEPS = [
  {
    title: 'Download the extension',
    text: `One file, posterra-code-${VERSION}.vsix, from the Posterra repository’s releases on GitHub. Its SHA-256 checksum is published beside it.`,
  },
  {
    title: 'Install it in VS Code',
    text: 'Open Extensions, choose the … menu, then Install from VSIX…, and pick the file.',
    command: `code --install-extension posterra-code-${VERSION}.vsix`,
  },
  {
    title: 'Open Posterra Code and sign in',
    text: 'Choose Posterra Code in the activity bar, then Sign in. Use your organization’s Posterra, or your own key.',
  },
];

export const INSTALL_NOTES = [
  `Needs ${POSTERRA_CODE.requires}. It also works in editors built on VS Code that install VSIX files.`,
  'It runs only in folders you trust, because it edits files and runs commands.',
  'It is not on the VS Code Marketplace yet. To update, install the newer file over the old one.',
];

export const SHOTS = [
  {
    id: 'skills',
    src: '/images/posterra-code-skills-2026-12.png',
    alt: 'Skill cards in the Posterra Code panel, with the ones that fit the open project marked',
    title: 'Pick a skill',
    caption: 'Eight everyday tasks are built in. The ones that fit your project come first, and typing a request suggests the closest one.',
  },
  {
    id: 'form',
    src: '/images/posterra-code-skill-form-2026-12.png',
    alt: 'The Fix a failing test form: which test fails, anything else to know, and what the agent will do at the Guided level, with a usual cost of $0.10 to $0.40',
    title: 'See what it will do',
    caption: 'A skill asks a question or two, then says in plain words what the agent may do and what the task usually costs.',
  },
  {
    id: 'task',
    src: '/images/posterra-code-task-2026-12.png',
    alt: 'A running task: the agent’s plan, an edit to shop/calc.py with a link to the diff, and a command waiting for approval with Run command and Don’t allow buttons',
    title: 'Approve each step',
    caption: 'You see the plan, each change opens as a diff, and commands wait for your OK with the reason the agent needs them.',
  },
];

export const SIGN_IN = [
  {
    id: 'organization',
    title: 'With your organization’s Posterra',
    icon: 'shield' as const,
    intro: 'One Posterra key from Access & requests in My workspace, approved by an admin. The agent never holds a model provider’s key.',
    points: [
      'Uses the models your organization runs behind the Posterra gateway, local or in the cloud.',
      'Your budget in the spend badge, and your organization’s rules in every task.',
      'Posterra’s policies check every command and file change before it runs.',
      'Your organization’s skills, approved in Posterra for your groups, come first in the list.',
      'Your organization can set the guidance level for your groups, and Posterra checks it at every action.',
      'Connector Hub tools let the agent look things up in your other systems.',
      'An admin can switch the key off, and the agent stops.',
    ],
    note: 'Needs the coding agents API and the Skills library, which are in Posterra’s source today and part of its next release.',
  },
  {
    id: 'personal',
    title: 'With your own key',
    icon: 'lock' as const,
    intro: 'No Posterra needed. Sign in with Anthropic, OpenAI or Google Gemini, or any OpenAI-compatible service such as OpenRouter, Ollama or LM Studio.',
    points: [
      'Your key stays in VS Code’s secret storage and goes only to that service.',
      'It picks a stronger model for planning and an everyday one for changes.',
      'Spend is worked out on your computer and pauses at the monthly budget you set.',
      'Risky commands and files that may hold secrets always ask first.',
      'Add your own MCP servers for more tools. A project’s servers start only after you allow them.',
      'This is guidance on your computer, not an organization’s policy. Organizations can turn personal keys off.',
    ],
    note: 'Works today with the download above.',
  },
];

export const FEATURES = [
  { title: 'Skills', text: 'Explain code, find where something happens, fix a failing test, write tests, add a small feature, clean up a file, review your changes, write a commit message. Add your own in the open Agent Skills format. It also reads skills written for Claude Code.' },
  { title: 'Guidance levels', text: 'Guided, the default, plans first, reviews every change and asks before every command. Standard lets tests and safe commands run. Expert follows your own settings. With Posterra, your organization can set the most your groups may choose.' },
  { title: 'Plan, then act', text: 'In Plan the agent explores and proposes a numbered plan without changing anything. Switch to Act to carry it out.' },
  { title: 'Diffs before saving', text: 'Each change opens in VS Code’s diff view, and nothing is saved until you allow it. Undo puts back every file a task changed.' },
  { title: 'A spend badge', text: 'What you have spent against your budget, at the top of the panel. It turns from green through yellow and orange to red as the budget fills.' },
  { title: 'No telemetry', text: 'It talks only to your organization’s Posterra, or to the service you signed in to and any MCP servers you add. It sends nothing to anyone else.' },
];

export const CODE_MATURITY =
  `Version ${VERSION} is an early release. It is free and open source under the Apache License 2.0; with your own key, your provider bills you for the models you use.`;

// The free tools (/tools), listed on /tools and on the home page.
export const FREE_TOOLS = [
  {
    id: 'skill-builder',
    title: 'Skill builder',
    tag: 'Claude · Codex · Copilot · Cursor · Gemini CLI',
    text: 'Build a skill that teaches your AI tool one job, such as a release checklist, a report format or a code review. Checks for clarity, size and security run as you type.',
    link: { label: 'Build a skill', to: '/tools/skill-builder' },
  },
  {
    id: 'starter-kits',
    title: 'Agent starter kits',
    tag: 'Langflow · Posterra Studio',
    text: 'Choose one of five AI agents, from a customer FAQ assistant to an invoice extractor, make it yours and download it to run in Langflow.',
    link: { label: 'Build a starter kit', to: '/posterra/starter-kits' },
  },
  {
    id: 'posterra-code',
    title: 'Posterra Code',
    tag: 'VS Code · Anthropic · OpenAI · Gemini · Posterra',
    text: 'A coding agent for VS Code that shows its plan first and asks before each change. Use it with your own model key, or through your organization’s Posterra.',
    link: { label: 'Download Posterra Code', to: '/posterra/code' },
  },
];

export const HOME_TOOLS = {
  eyebrow: 'Free tools',
  heading: 'Try it yourself, free',
  intro: 'Build something useful in your browser and download it, or install our coding agent for VS Code. The browser tools keep what you type on your device.',
  link: { label: 'All free tools', to: '/tools' },
};

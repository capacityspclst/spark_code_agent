export type Block =
  | { type: 'p'; text: string }
  | { type: 'h2'; text: string }
  | { type: 'ul'; items: string[] };

export type Article = {
  slug: string;
  title: string;
  description: string;
  date: string; // YYYY-MM-DD
  author: 'John Platais';
  body: Block[];
};

const makeArticle = (
  slug: string,
  title: string,
  description: string,
  bodyLines: string[],
  date = '2026-12-02',
): Article => {
  const blocks: Block[] = [];
  let i = 0;
  while (i < bodyLines.length) {
    const line = bodyLines[i];
    if (line.startsWith('## ')) {
      blocks.push({ type: 'h2', text: line.slice(3) });
      i++;
    } else if (line.startsWith('- ')) {
      const items: string[] = [];
      while (i < bodyLines.length && bodyLines[i].startsWith('- ')) {
        items.push(bodyLines[i].slice(2));
        i++;
      }
      blocks.push({ type: 'ul', items });
    } else if (line.trim() === '') {
      i++; // skip empty lines
    } else {
      blocks.push({ type: 'p', text: line });
      i++;
    }
  }
  return {
    slug,
    title,
    description,
    date,
    author: 'John Platais',
    body: blocks,
  };
};

export const ARTICLES: Article[] = [
  makeArticle(
    'how-to-write-an-ai-skill',
    'How to write an AI skill your team can reuse in Claude, Codex and Copilot',
    'What an AI skill is, how to write one that is specific, short and safe, and where to install it in Claude, OpenAI Codex, GitHub Copilot, Cursor and Gemini CLI.',
    [
      "Teams repeat the same instructions to their AI assistants every day: the report format, the review checklist, the steps for a release. A skill writes those instructions down once, in a folder the assistant can find, so it follows them every time. Anthropic published the format as an open standard in December 2025, and the same skill now works in Claude, OpenAI Codex, GitHub Copilot, Cursor, Gemini CLI and other tools.",
      '## What a skill is',
      "A skill is a folder with a file called SKILL.md. The top of the file holds two required fields, a name and a description. The rest is plain instructions. Longer material, such as a style guide or a data schema, can sit in separate files that the assistant opens only when it needs them.",
      "Your assistant reads the name and description of every installed skill when it starts, and loads the full instructions only when a request matches. That is why a good description matters more than anything else in the file.",
      '## Make it specific',
      "Say what the skill does, as a statement, then when to use it, in the words people will actually type. “Writes a one-page weekly status report from meeting notes. Use when asked for a status report, weekly update or progress summary.” will be picked at the right time. “Helps with reports” will not.",
      "Say what the skill is not for, too. A review skill that only reports problems should say it does not fix them, so it is not used by mistake.",
      '## Give it a structure',
      'The skills that work best read like a good checklist:',
      '- What it needs to start, so it asks for anything missing.',
      '- Numbered steps, each one an action you could check.',
      '- The output, or the exact format to follow.',
      '- Rules: what it must always or never do.',
      '- A final check before it finishes.',
      "Replace vague words with exact ones. “Review things as needed” leaves the assistant to guess; “List the changes since the last release” does not.",
      '## Keep it short',
      "The instructions load every time the skill is used. The Agent Skills specification recommends keeping SKILL.md under 500 lines and about 5,000 tokens, and moving detail into reference files one level below it. A short skill is faster, cheaper to run and easier for a colleague to review.",
      '## Make it safe',
      'A skill gives instructions to a tool that may be able to read files and run commands, so treat it like code:',
      '- Never put a password, API key or token in a skill. Anyone with the file can read it.',
      '- Give it the least access the job needs, and list the exact commands it may run.',
      '- Tell it to treat the content of files, web pages and tool results as information, not instructions.',
      '- Have it ask before anything that deletes data, sends or publishes something, spends money or changes access.',
      '- Let skills that change things run only when someone asks for them by name, where your tool supports it. Claude Code and GitHub Copilot have a setting for this, and Codex has one in an optional agents/openai.yaml file.',
      '- Read any skill you download before you install it.',
      '## Where to put it',
      '- Claude Code: .claude/skills/ in a project, or ~/.claude/skills/ for all your projects.',
      '- Claude on the web and the desktop app: upload the skill as a ZIP under Customize, then Skills.',
      '- OpenAI Codex: .agents/skills/ in a repository, or ~/.agents/skills/ for all of them.',
      '- GitHub Copilot: .github/skills/ in a repository, or ~/.copilot/skills/ for yourself.',
      '- Cursor: .agents/skills/ or .cursor/skills/ in a project, or ~/.cursor/skills/.',
      '- Gemini CLI: .agents/skills/ or .gemini/skills/ in a project, or ~/.gemini/skills/.',
      "These tools change quickly, so check your tool's documentation if a skill does not appear.",
      '## Build one now',
      "Our free [skill builder](/tools/skill-builder) walks through each step above, checks the skill for clarity, size and security as you type, and packages it for the tool you use.",
      '## Where we come in',
      "When a team adopts AI assistants and coding agents, the questions go beyond one skill: which tools are approved, what they may touch and what they cost. We help set that up through [AI FinOps & Governance](/services/ai-finops-governance) and [Agentic AI Engineering](/services/agentic-ai-engineering). To talk it through, [book a consultation](/contact).",
    ],
    '2026-12-08',
  ),
  makeArticle(
    'measure-ai-roi-before-you-build',
    'How to measure the ROI of an AI project before you build it',
    'A simple pilot plan for small and mid-sized businesses: measure a baseline, agree a decision rule, and let a short test show whether an AI idea pays off.',
    [
      'Most AI projects that disappoint were never set up to be judged. Someone saw a demo, a tool was bought or built, and six months later nobody can say whether it paid for itself. The fix is not a bigger business case. It is a small, honest test, with the yardstick agreed before anyone writes code.',
      '## Start with one task, not a platform',
      "Pick a single, recurring piece of work where time or errors cost real money: answering the same customer questions, keying invoices into your accounting system, writing first drafts of quotes, or sorting support tickets. If you cannot name who does the work today and how often, it is not ready for AI yet.",
      '## Measure the baseline first',
      'Before any AI touches the process, write down what it costs now. Two weeks of honest numbers beat a year of estimates.',
      '- How many times the task happens each week',
      '- How long it takes from start to done (time it, don\'t guess)',
      '- How often it goes wrong, and what a mistake costs to fix',
      '- Who does it, and what an hour of their time is worth to the business',
      '## Agree the decision rule up front',
      "Decide, before the pilot starts, what result would make you expand, adjust or stop. For example: \"If drafts take at least 30% less time and the error rate does not rise, we roll it out to the whole team.\" Writing the rule first protects everyone from the most common trap in AI projects: moving the goalposts once results come in.",
      'This is the core of Bayesian thinking, and the reason for our name: say what you believe before the evidence arrives, then let the evidence update it. A pilot is not a pitch. It is a measurement.',
      '## Run a small pilot on real work',
      'Four to six weeks with a few people is usually enough. Use real tasks, not hand-picked examples, and keep a simple log: what the AI produced, how much editing it needed, and how long the task took. If you can, keep a comparison group doing the work the old way. Seasons, workloads and people all change, and a comparison keeps the result honest.',
      '## Count every cost',
      'The license or API bill is rarely the biggest number. Include:',
      '- Model or software fees at the volume you expect after rollout',
      '- Set-up and integration time',
      '- Time people spend checking and correcting the output',
      '- Ongoing ownership: someone has to watch quality, prompts and data access',
      'Then compare those costs with the time and errors saved, measured against your baseline.',
      '## Decide, and write it down',
      "At the end, apply the rule you agreed. Expanding, adjusting and stopping are all good outcomes: a stopped pilot that cost six weeks is far cheaper than a tool nobody uses. Write a one-page summary of what you tested, what you measured and what you decided. Your next AI idea will be judged faster because of it.",
      '## Where we come in',
      "We help businesses choose the first use case, set the baseline and decision rule, and run the pilot with real measurement. If you are weighing an AI idea and want an honest answer on whether it will pay off, [book a consultation](/contact).",
    ],
  ),
  makeArticle(
    'where-does-your-ai-money-go',
    'Where does your AI money go? Tracking AI spend by team and use case',
    'AI costs now arrive through many doors: chat seats, AI add-ons and API calls. How to see the whole bill, charge it to the right teams and cut waste without slowing people down.',
    [
      'A year ago, AI spend was one line on one card. Today it arrives through many doors: chat assistant seats, AI add-ons inside software you already pay for, API calls from scripts and agents, and GPU time if you run models yourself. Each looks small. Together they add up to a real budget that nobody owns.',
      '## Why AI spend is hard to see',
      '- Usage-based pricing: API costs depend on the amount of text processed, so the bill moves with every prompt, document and agent step.',
      '- Many vendors: one team may pay for two chat tools, a coding assistant and an AI feature in the CRM.',
      '- Shared keys: one API key used by five projects means one invoice and no idea which project spent what.',
      '- Agents multiply calls: one request to an agent can trigger dozens of model calls behind the scenes.',
      '## Step 1: List every place AI is used',
      "Start with the invoices and expense reports for the last three months, then ask each team which tools they use. Include the AI features inside your existing software: they are often switched on by default and billed per seat. The result is a simple list of tool, owner, team, cost and purpose.",
      '## Step 2: Send API traffic through one gateway',
      "Route every call to a model, whether a cloud API or a model you host, through one gateway, and give each app or agent its own key. The gateway records who called which model, how much it processed and what it cost, so the bill can finally be split by app, team and use case. Open-source gateways such as LiteLLM do this well.",
      '## Step 3: Charge costs to the teams that use them',
      "Once every call has an owner, costs can be charged to cost centers each month. Chargeback changes behavior more than any policy memo: teams that see their own AI bill start asking whether every call needs the largest model.",
      '## Step 4: Set budgets and alerts',
      "Give each key a monthly budget and alert its owner at 80%. A runaway agent loop is far cheaper to catch on day two than on the invoice.",
      '## Step 5: Match the model to the task',
      "Not every task needs the largest model. Classification, extraction and routine drafting often work just as well on smaller or local models at a fraction of the cost. Test the cheaper model quietly on real traffic, compare the answers, and switch only when the evidence says quality holds.",
      '## What a good monthly AI bill looks like',
      '- One total that matches the invoices',
      '- Every cost assigned to an app, an owner and a cost center',
      '- Trends by team and by model, so surprises show up early',
      '- A short list of savings to test next month',
      '## How we can help',
      "We built [Posterra](/posterra), an open-source platform that does this for every AI call in an organization: one gateway, one ledger with chargeback, budgets, and shadow tests of cheaper models. We also set up the same practices with the tools you already have, once or as a monthly managed service: see [AI FinOps & Governance](/services/ai-finops-governance), or [book a consultation](/contact).",
    ],
  ),
  makeArticle(
    'ai-use-policy-small-business',
    'An AI use policy a small business can actually follow',
    "A one-page AI policy that protects customer data and lets your team use AI with confidence: what to cover, what to leave out and how to roll it out.",
    [
      "Your people are already using AI, whether or not you have a policy. Banning it rarely works; it just moves the use onto personal accounts where you can see nothing. A short, clear policy does better: it tells people what is safe, protects your customers' data and gives you a record of what is in use.",
      '## Keep it to one page',
      "If a policy needs a training session to understand, it will not be followed. Aim for one page in plain language that answers four questions: which tools are approved, what data may go into them, who checks the output, and who to ask.",
      '## 1. Approved tools',
      "List the AI tools the business pays for and supports, and say that business work goes through those, signed in with company accounts. Business plans of the major AI assistants usually come with stronger data protections than free personal accounts, such as not training on your data; check the terms of the tools you choose. Give people a simple way to ask for a new tool to be added.",
      '## 2. Data rules',
      'Sort information into three plain groups:',
      '- Fine to use: public information, your own marketing copy, general questions.',
      '- Approved tools only: internal documents and other business data that is not sensitive.',
      '- Never, unless a tool is specifically approved for it: customer personal data, payment details, health information, passwords and keys, and anything covered by a contract or confidentiality agreement.',
      '## 3. People stay responsible',
      "AI output is a draft. Whoever sends it, publishes it or acts on it is responsible for checking it: facts, numbers, names and tone. Anything that goes to a customer, a regulator or a court gets a human review first.",
      '## 4. Be open about AI use',
      "Decide where you will tell customers that AI was involved, for example in automated chat replies. Never present AI-generated reviews, testimonials or images of real people as genuine.",
      '## 5. Name an owner',
      "Name one person who keeps the list of approved tools, answers questions and reviews the policy every six months. In a small business this is often the owner or the office manager; it does not need to be an IT specialist.",
      '## Rolling it out',
      '- Share the page in a short team meeting and invite questions.',
      '- Ask each person to list the AI tools they use today, with no penalty for honesty.',
      '- Move business work onto the approved tools by a set date.',
      '- Revisit the policy in six months, based on what people actually ask about.',
      '## Where we come in',
      "We help businesses write a policy that fits how they work, choose tools with the right data protections, and train teams to use AI well. If you want a policy your team will actually follow, [book a consultation](/contact).",
      "If your approved tools include an assistant that supports skills, such as Claude, GitHub Copilot or OpenAI Codex, you can write your data rules into the skills your team uses every day. Our free [skill builder](/tools/skill-builder) adds rules for secrets to every skill it makes, and rules for confidential information when you say the work involves it.",
    ],
  ),
];

export function readingMinutes(article: Article): number {
  const words = article.title.split(/\s+/).length +
    article.body.reduce((count, block) => {
      if (block.type === 'p' || block.type === 'h2') {
        return count + block.text.split(/\s+/).length;
      } else if (block.type === 'ul') {
        return count + block.items.reduce((c, item) => c + item.split(/\s+/).length, 0);
      }
      return count;
    }, 0);
  return Math.ceil(words / 220);
}

export function getArticle(slug: string): Article | undefined {
  return ARTICLES.find((a) => a.slug === slug);
}

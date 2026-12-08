/**
 * @jest-environment jsdom
 */
import * as React from 'react';
import { render, screen, within, cleanup } from '@testing-library/react';
import { ARTICLES, readingMinutes } from '../../src/content/insights';

const nodeUtil = require('util');
const g: any = globalThis as any;
if (typeof g.TextEncoder === 'undefined') g.TextEncoder = nodeUtil.TextEncoder;
if (typeof g.TextDecoder === 'undefined') g.TextDecoder = nodeUtil.TextDecoder;
g.scrollTo = jest.fn();
(window as any).scrollTo = jest.fn();
(Element.prototype as any).scrollIntoView = jest.fn();

const { MemoryRouter } = require('react-router-dom');
const { AppRoutes } = require('../../src/App');

function renderAt(p: string) {
  return render(
    React.createElement(MemoryRouter, { initialEntries: [p] }, React.createElement(AppRoutes)),
  );
}

const norm = (s: string | null | undefined) => (s || '').replace(/\s+/g, ' ').trim();

afterEach(() => cleanup());

const ARTICLE_1 = `
Most AI projects that disappoint were never set up to be judged. Someone saw a demo, a tool was bought or built, and six months later nobody can say whether it paid for itself. The fix is not a bigger business case. It is a small, honest test, with the yardstick agreed before anyone writes code.
## Start with one task, not a platform
Pick a single, recurring piece of work where time or errors cost real money: answering the same customer questions, keying invoices into your accounting system, writing first drafts of quotes, or sorting support tickets. If you cannot name who does the work today and how often, it is not ready for AI yet.
## Measure the baseline first
Before any AI touches the process, write down what it costs now. Two weeks of honest numbers beat a year of estimates.
- How many times the task happens each week
- How long it takes from start to done (time it, don't guess)
- How often it goes wrong, and what a mistake costs to fix
- Who does it, and what an hour of their time is worth to the business
## Agree the decision rule up front
Decide, before the pilot starts, what result would make you expand, adjust or stop. For example: "If drafts take at least 30% less time and the error rate does not rise, we roll it out to the whole team." Writing the rule first protects everyone from the most common trap in AI projects: moving the goalposts once results come in.
This is the core of Bayesian thinking, and the reason for our name: say what you believe before the evidence arrives, then let the evidence update it. A pilot is not a pitch. It is a measurement.
## Run a small pilot on real work
Four to six weeks with a few people is usually enough. Use real tasks, not hand-picked examples, and keep a simple log: what the AI produced, how much editing it needed, and how long the task took. If you can, keep a comparison group doing the work the old way. Seasons, workloads and people all change, and a comparison keeps the result honest.
## Count every cost
The license or API bill is rarely the biggest number. Include:
- Model or software fees at the volume you expect after rollout
- Set-up and integration time
- Time people spend checking and correcting the output
- Ongoing ownership: someone has to watch quality, prompts and data access
Then compare those costs with the time and errors saved, measured against your baseline.
## Decide, and write it down
At the end, apply the rule you agreed. Expanding, adjusting and stopping are all good outcomes: a stopped pilot that cost six weeks is far cheaper than a tool nobody uses. Write a one-page summary of what you tested, what you measured and what you decided. Your next AI idea will be judged faster because of it.
## Where we come in
We help businesses choose the first use case, set the baseline and decision rule, and run the pilot with real measurement. If you are weighing an AI idea and want an honest answer on whether it will pay off, [book a consultation](/contact).
`;

const ARTICLE_2 = `
A year ago, AI spend was one line on one card. Today it arrives through many doors: chat assistant seats, AI add-ons inside software you already pay for, API calls from scripts and agents, and GPU time if you run models yourself. Each looks small. Together they add up to a real budget that nobody owns.
## Why AI spend is hard to see
- Usage-based pricing: API costs depend on the amount of text processed, so the bill moves with every prompt, document and agent step.
- Many vendors: one team may pay for two chat tools, a coding assistant and an AI feature in the CRM.
- Shared keys: one API key used by five projects means one invoice and no idea which project spent what.
- Agents multiply calls: one request to an agent can trigger dozens of model calls behind the scenes.
## Step 1: List every place AI is used
Start with the invoices and expense reports for the last three months, then ask each team which tools they use. Include the AI features inside your existing software: they are often switched on by default and billed per seat. The result is a simple list of tool, owner, team, cost and purpose.
## Step 2: Send API traffic through one gateway
Route every call to a model, whether a cloud API or a model you host, through one gateway, and give each app or agent its own key. The gateway records who called which model, how much it processed and what it cost, so the bill can finally be split by app, team and use case. Open-source gateways such as LiteLLM do this well.
## Step 3: Charge costs to the teams that use them
Once every call has an owner, costs can be charged to cost centers each month. Chargeback changes behavior more than any policy memo: teams that see their own AI bill start asking whether every call needs the largest model.
## Step 4: Set budgets and alerts
Give each key a monthly budget and alert its owner at 80%. A runaway agent loop is far cheaper to catch on day two than on the invoice.
## Step 5: Match the model to the task
Not every task needs the largest model. Classification, extraction and routine drafting often work just as well on smaller or local models at a fraction of the cost. Test the cheaper model quietly on real traffic, compare the answers, and switch only when the evidence says quality holds.
## What a good monthly AI bill looks like
- One total that matches the invoices
- Every cost assigned to an app, an owner and a cost center
- Trends by team and by model, so surprises show up early
- A short list of savings to test next month
## How we can help
We built [Posterra](/posterra), an open-source platform that does this for every AI call in an organization: one gateway, one ledger with chargeback, budgets, and shadow tests of cheaper models. We also set up the same practices with the tools you already have, once or as a monthly managed service: see [AI FinOps & Governance](/services/ai-finops-governance), or [book a consultation](/contact).
`;

const ARTICLE_3 = `
Your people are already using AI, whether or not you have a policy. Banning it rarely works; it just moves the use onto personal accounts where you can see nothing. A short, clear policy does better: it tells people what is safe, protects your customers' data and gives you a record of what is in use.
## Keep it to one page
If a policy needs a training session to understand, it will not be followed. Aim for one page in plain language that answers four questions: which tools are approved, what data may go into them, who checks the output, and who to ask.
## 1. Approved tools
List the AI tools the business pays for and supports, and say that business work goes through those, signed in with company accounts. Business plans of the major AI assistants usually come with stronger data protections than free personal accounts, such as not training on your data; check the terms of the tools you choose. Give people a simple way to ask for a new tool to be added.
## 2. Data rules
Sort information into three plain groups:
- Fine to use: public information, your own marketing copy, general questions.
- Approved tools only: internal documents and other business data that is not sensitive.
- Never, unless a tool is specifically approved for it: customer personal data, payment details, health information, passwords and keys, and anything covered by a contract or confidentiality agreement.
## 3. People stay responsible
AI output is a draft. Whoever sends it, publishes it or acts on it is responsible for checking it: facts, numbers, names and tone. Anything that goes to a customer, a regulator or a court gets a human review first.
## 4. Be open about AI use
Decide where you will tell customers that AI was involved, for example in automated chat replies. Never present AI-generated reviews, testimonials or images of real people as genuine.
## 5. Name an owner
Name one person who keeps the list of approved tools, answers questions and reviews the policy every six months. In a small business this is often the owner or the office manager; it does not need to be an IT specialist.
## Rolling it out
- Share the page in a short team meeting and invite questions.
- Ask each person to list the AI tools they use today, with no penalty for honesty.
- Move business work onto the approved tools by a set date.
- Revisit the policy in six months, based on what people actually ask about.
## Where we come in
We help businesses write a policy that fits how they work, choose tools with the right data protections, and train teams to use AI well. If you want a policy your team will actually follow, [book a consultation](/contact).
If your approved tools include an assistant that supports skills, such as Claude, GitHub Copilot or OpenAI Codex, you can write your data rules into the skills your team uses every day. Our free [skill builder](/tools/skill-builder) adds rules for secrets to every skill it makes, and rules for confidential information when you say the work involves it.
`;

function parseBody(raw: string): any[] {
  const out: any[] = [];
  for (const line of raw.split('\n')) {
    if (!line.length) continue;
    if (line.startsWith('## ')) out.push({ type: 'h2', text: line.slice(3) });
    else if (line.startsWith('- ')) {
      const last = out[out.length - 1];
      if (last && last.type === 'ul') last.items.push(line.slice(2));
      else out.push({ type: 'ul', items: [line.slice(2)] });
    } else out.push({ type: 'p', text: line });
  }
  return out;
}

const EXPECTED = [
  {
    slug: 'measure-ai-roi-before-you-build',
    title: 'How to measure the ROI of an AI project before you build it',
    description:
      'A simple pilot plan for small and mid-sized businesses: measure a baseline, agree a decision rule, and let a short test show whether an AI idea pays off.',
    body: parseBody(ARTICLE_1),
  },
  {
    slug: 'where-does-your-ai-money-go',
    title: 'Where does your AI money go? Tracking AI spend by team and use case',
    description:
      'AI costs now arrive through many doors: chat seats, AI add-ons and API calls. How to see the whole bill, charge it to the right teams and cut waste without slowing people down.',
    body: parseBody(ARTICLE_2),
  },
  {
    slug: 'ai-use-policy-small-business',
    title: 'An AI use policy a small business can actually follow',
    description:
      'A one-page AI policy that protects customer data and lets your team use AI with confidence: what to cover, what to leave out and how to roll it out.',
    body: parseBody(ARTICLE_3),
  },
];

function expectedMinutes(a: any): number {
  const parts: string[] = [a.title];
  for (const b of a.body) {
    if (b.type === 'ul') parts.push(...b.items);
    else parts.push(b.text);
  }
  const words = parts.join(' ').split(/\s+/).filter(Boolean).length;
  return Math.ceil(words / 220);
}

describe('src/content/insights.ts', () => {
  // Since 2026-12-08 the skill article leads the list (newest first); the original three follow in order.
  const ORIGINAL = () => (ARTICLES as any[]).filter((a) => EXPECTED.some((e) => e.slug === a.slug));
  test('three articles in order with slugs, titles, descriptions, date and author', () => {
    expect((ARTICLES as any[])[0].slug).toBe('how-to-write-an-ai-skill');
    expect((ARTICLES as any[])[0].date).toBe('2026-12-08');
    const arts: any[] = ORIGINAL();
    expect(arts.map((a) => a.slug)).toEqual(EXPECTED.map((e) => e.slug));
    arts.forEach((a, i) => {
      expect(a.title).toBe(EXPECTED[i].title);
      expect(a.description).toBe(EXPECTED[i].description);
      expect(a.date).toBe('2026-12-02');
      expect(a.author).toBe('John Platais');
    });
  });

  test.each(EXPECTED.map((e, i) => [e.slug, i] as [string, number]))('%s body blocks are copied exactly', (_slug, i) => {
    const a: any = ORIGINAL()[i];
    const blocks = a.body.map((b: any) => (b.type === 'ul' ? { type: 'ul', items: b.items } : { type: b.type, text: b.text }));
    expect(blocks).toEqual(EXPECTED[i].body);
  });

  test.each(EXPECTED.map((e, i) => [e.slug, i] as [string, number]))('readingMinutes(%s) = ceil(words / 220)', (_slug, i) => {
    const a: any = ORIGINAL()[i];
    const n = expectedMinutes(EXPECTED[i]);
    expect(n).toBeGreaterThan(0);
    expect(readingMinutes(a)).toBe(n);
  });

  test('readingMinutes on a small article', () => {
    const words = Array.from({ length: 219 }, () => 'word').join(' ');
    const a: any = { slug: 's', title: 'One', description: 'd', date: '2026-12-02', author: 'John Platais', body: [{ type: 'p', text: words }] };
    expect(readingMinutes(a)).toBe(1);
    const b: any = { ...a, body: [{ type: 'p', text: words + ' more' }] };
    expect(readingMinutes(b)).toBe(2);
  });
});

describe('formatted article dates', () => {
  test('/insights cards show the date as "December 2, 2026" and the reading time', () => {
    renderAt('/insights');
    const main = screen.getByRole('main');
    for (const e of EXPECTED) {
      const others = EXPECTED.filter((o) => o !== e).map((o) => o.title);
      // Since 2026-12-07 the articles sit under an "Our articles" h2, so their titles are h3.
      const heading = within(main)
        .getAllByRole('heading', { level: 3 })
        .find((h) => norm(h.textContent) === e.title);
      if (!heading) throw new Error(`No h3 "${e.title}" on /insights`);
      let card: Element = heading;
      while (
        card.parentElement &&
        card.parentElement !== main &&
        !others.some((t) => norm(card.parentElement!.textContent).includes(t))
      ) {
        card = card.parentElement;
      }
      const text = norm(card.textContent);
      expect(text).toContain(e.description);
      expect(text).toContain('December 2, 2026');
      expect(text).toContain(`${expectedMinutes(e)} min read`);
      expect(text).not.toContain('2026-12-02');
    }
  });

  test.each(EXPECTED.map((e, i) => [e.slug, i] as [string, number]))('article %s byline shows the formatted date', (slug, i) => {
    renderAt(`/insights/${slug}`);
    const main = screen.getByRole('main');
    expect(norm(within(main).getByRole('heading', { level: 1 }).textContent)).toBe(EXPECTED[i].title);
    const text = norm(main.textContent);
    expect(text).toContain(`By John Platais \u00b7 December 2, 2026 \u00b7 ${expectedMinutes(EXPECTED[i])} min read`);
  });
});

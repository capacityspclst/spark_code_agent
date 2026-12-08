// Studio starter kits (/posterra/starter-kits), approved by the founder 2026-12-08: browser-only, five kits, an email
// and an acknowledgement before download. Each kit is a Langflow flow built in the visitor's browser from
// public/starter-kits/langflow-base.json (scripts/build-starter-kit-base.py) and the values below. What a visitor
// types stays in their browser; only the email, the kit chosen and the acknowledgement are sent to us.

/** The Langflow version the base flow was built from (the version Posterra Studio pins). */
export const LANGFLOW_VERSION = '1.13.4';

/** Version of the terms a visitor accepts. Change it whenever TERMS changes, so records show which text was accepted. */
export const TERMS_VERSION = '2026-12-08';

export type KitField = {
  id: string;
  label: string;
  /** Shown under the label. */
  help?: string;
  kind: 'text' | 'textarea' | 'select' | 'lines';
  default: string;
  options?: { value: string; label: string }[];
  maxLength: number;
  rows?: number;
};

export type KitValues = Record<string, string>;

export type StarterKit = {
  id: 'faq-assistant' | 'document-summarizer' | 'invoice-extractor' | 'meeting-actions' | 'ticket-triage';
  name: string;
  /** One line on the card. */
  summary: string;
  /** What it does and what it gives back, for the README and the page. */
  does: string;
  /** What to paste into the Playground to try it. */
  sample: string;
  fields: KitField[];
  /** The instructions the model receives (the Prompt Template in the flow). */
  instructions: (v: KitValues) => string;
};

const TONES = [
  { value: 'friendly', label: 'Friendly' },
  { value: 'professional', label: 'Professional' },
  { value: 'concise', label: 'Brief and direct' },
];
const TONE_TEXT: Record<string, string> = {
  friendly: 'warm and friendly, in plain English',
  professional: 'polite and professional, in plain English',
  concise: 'brief and direct, in plain English',
};

/** "Vendor name" -> "vendor_name"; empty and repeated lines dropped, at most 30. */
export function toKeys(lines: string): string[] {
  const keys = lines
    .split('\n')
    .map((l) =>
      l
        .trim()
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '_')
        .replace(/^_+|_+$/g, ''),
    )
    .filter(Boolean);
  return Array.from(new Set(keys)).slice(0, 30);
}

/** Non-empty trimmed lines, at most 20. */
export function toList(lines: string): string[] {
  return Array.from(new Set(lines.split('\n').map((l) => l.trim()).filter(Boolean))).slice(0, 20);
}

const ORG: KitField = { id: 'org', label: 'Your organization’s name', kind: 'text', default: 'Our company', maxLength: 80 };

export const STARTER_KITS: StarterKit[] = [
  {
    id: 'faq-assistant',
    name: 'Customer FAQ assistant',
    summary: 'Answers customer questions from your own FAQ, and says so when it doesn’t know.',
    does: 'Answers a customer’s question using only the FAQ you give it. When the FAQ has no answer, it says so and tells the customer how to reach a person, instead of guessing.',
    sample: 'Can I return something I bought three weeks ago?',
    fields: [
      ORG,
      {
        id: 'faq',
        label: 'Your FAQ',
        help: 'Paste your questions and answers. The assistant answers from this text only.',
        kind: 'textarea',
        rows: 8,
        maxLength: 12000,
        default:
          'Q: What are your opening hours?\nA: Monday to Friday, 8am to 6pm Central Time. Closed on public holidays.\n\nQ: Can I return an item?\nA: Yes, within 30 days of delivery, unused and in its original packaging. Refunds go back to the original payment method within 5 business days of the return arriving.\n\nQ: How long does shipping take?\nA: Standard shipping takes 3 to 5 business days within the continental US.',
      },
      { id: 'handoff', label: 'How customers reach a person', help: 'Used when the FAQ has no answer.', kind: 'text', default: 'email support@yourcompany.com', maxLength: 160 },
      { id: 'tone', label: 'Tone', kind: 'select', default: 'friendly', options: TONES, maxLength: 20 },
    ],
    instructions: (v) =>
      [
        `You are the customer FAQ assistant for ${v.org}.`,
        'Answer the customer’s question using only the FAQ between the lines below.',
        '',
        'Rules:',
        `- If the FAQ does not answer the question, say you don't know and tell the customer how to reach a person: ${v.handoff}.`,
        '- Never invent prices, policies, dates or promises that are not in the FAQ.',
        '- Never ask for passwords, payment card numbers or other sensitive personal information.',
        '- Keep each answer to two to four sentences.',
        `- Write in a tone that is ${TONE_TEXT[v.tone] ?? TONE_TEXT.friendly}.`,
        '',
        'FAQ:',
        '---',
        v.faq,
        '---',
      ].join('\n'),
  },
  {
    id: 'document-summarizer',
    name: 'Document summarizer',
    summary: 'Turns a long document into a short summary for the reader you choose.',
    does: 'Summarizes the document you paste in for the reader you choose, at the length you choose, and points out anything important that is unclear or missing.',
    sample:
      'Memo: Warehouse move. The lease on our Elm Street warehouse ends on March 31. Two sites have been reviewed. Site A costs $14,200 a month and is ready on March 1. Site B costs $12,900 a month but needs a new loading dock, which the landlord says will be finished "in the spring". Moving costs are quoted at $38,000 for either site. The operations team prefers Site A because of the timing. Finance has not yet confirmed the budget. A decision is needed by February 10 to give notice to the movers.',
    fields: [
      { id: 'audience', label: 'Who reads the summary', kind: 'text', default: 'a busy manager', maxLength: 120 },
      {
        id: 'length',
        label: 'Length',
        kind: 'select',
        default: 'bullets',
        maxLength: 20,
        options: [
          { value: 'paragraph', label: 'One short paragraph' },
          { value: 'bullets', label: 'Five bullet points' },
          { value: 'page', label: 'One page with headings' },
        ],
      },
      { id: 'focus', label: 'What to look for', help: 'The things your reader cares about most.', kind: 'textarea', rows: 3, default: 'Decisions needed, deadlines, costs and risks.', maxLength: 600 },
    ],
    instructions: (v) =>
      [
        `You summarize documents for ${v.audience}.`,
        'The user’s message is the document to summarize.',
        '',
        `Write ${{ paragraph: 'one short paragraph', bullets: 'five bullet points', page: 'about one page, under short headings' }[v.length] ?? 'five bullet points'}.`,
        `Pay particular attention to: ${v.focus}`,
        '',
        'Rules:',
        '- Use only what the document says. Do not add facts, numbers or opinions.',
        '- Keep the document’s own figures and dates exactly as written.',
        '- If something important is unclear or missing, say so in one line at the end.',
        '- Use plain English.',
      ].join('\n'),
  },
  {
    id: 'invoice-extractor',
    name: 'Invoice and form extractor',
    summary: 'Pulls the fields you name out of an invoice or form, as clean JSON.',
    does: 'Reads the text of an invoice or form and returns the fields you name as one JSON object, ready for a spreadsheet or another system. Missing values come back empty instead of guessed.',
    sample:
      'INVOICE\nAcme Office Supply\n120 Main Street, Springfield\nInvoice number: INV-2041\nInvoice date: November 28, 2026\nPayment due: December 28, 2026\n\n10 x Printer paper (case)   $42.00 each   $420.00\n4 x Toner cartridge         $96.50 each   $386.00\n\nSubtotal: $806.00\nSales tax (5%): $40.30\nTotal due: $846.30 USD',
    fields: [
      { id: 'docType', label: 'Kind of document', kind: 'text', default: 'invoice', maxLength: 60 },
      {
        id: 'fields',
        label: 'Fields to extract',
        help: 'One per line. They become the JSON keys.',
        kind: 'lines',
        rows: 8,
        maxLength: 1200,
        default: 'Vendor name\nInvoice number\nInvoice date\nDue date\nCurrency\nSubtotal\nTax\nTotal',
      },
      {
        id: 'dateFormat',
        label: 'Date format',
        kind: 'select',
        default: 'YYYY-MM-DD',
        maxLength: 20,
        options: [
          { value: 'YYYY-MM-DD', label: 'YYYY-MM-DD' },
          { value: 'MM/DD/YYYY', label: 'MM/DD/YYYY' },
          { value: 'DD/MM/YYYY', label: 'DD/MM/YYYY' },
        ],
      },
    ],
    instructions: (v) => {
      const keys = toKeys(v.fields);
      const shape = `{${keys.map((k) => `"${k}": ...`).join(', ')}}`;
      return [
        `You extract data from a document of this kind: ${v.docType}.`,
        'The user’s message is the text of the document.',
        '',
        'Reply with one JSON object and nothing else: no explanation and no code fences.',
        `Use exactly these keys, in this order: ${shape}`,
        '',
        'Rules:',
        '- Copy each value as it appears in the document. Never guess, and never calculate a value that is not written.',
        '- Use null for anything that is missing or unreadable.',
        `- Write dates as ${v.dateFormat}.`,
        '- Write amounts as plain numbers, without currency symbols or thousands separators.',
      ].join('\n');
    },
  },
  {
    id: 'meeting-actions',
    name: 'Meeting notes to actions',
    summary: 'Turns notes or a transcript into decisions, owners and due dates.',
    does: 'Turns meeting notes or a transcript into a short summary, the decisions made, the action items with owners and due dates, and the questions still open.',
    sample:
      'Weekly ops call. Present: Dana, Luis, Priya.\nDana: the new courier starts Monday, we agreed to switch all local deliveries to them.\nLuis will update the shipping rates on the website by Friday.\nPriya asked whether the old courier contract has a cancellation fee. Nobody knew. Dana will check the contract.\nWe still need to decide whether to offer same-day delivery. Revisit next week.',
    fields: [
      { id: 'team', label: 'Whose meetings', kind: 'text', default: 'our team', maxLength: 80 },
      {
        id: 'format',
        label: 'Action items as',
        kind: 'select',
        default: 'list',
        maxLength: 20,
        options: [
          { value: 'list', label: 'A list' },
          { value: 'table', label: 'A table' },
        ],
      },
      { id: 'noOwner', label: 'When no owner is named, write', kind: 'text', default: 'Unassigned', maxLength: 40 },
    ],
    instructions: (v) =>
      [
        `You turn meeting notes or a transcript into a clear follow-up for ${v.team}.`,
        'The user’s message is the notes or transcript.',
        '',
        'Write these sections, in this order:',
        '1. Summary: three sentences at most.',
        '2. Decisions: each decision made, one per line. Write "None recorded" if there were none.',
        v.format === 'table'
          ? '3. Action items: a table with the columns Task, Owner and Due date.'
          : '3. Action items: one per line, as "Task - Owner - Due date".',
        '4. Open questions: anything raised but not settled.',
        '',
        'Rules:',
        `- Use only what the notes say. If no owner is named, write "${v.noOwner}". If no date is given, write "Not set".`,
        '- Do not invent names, dates or commitments.',
      ].join('\n'),
  },
  {
    id: 'ticket-triage',
    name: 'Support ticket triager',
    summary: 'Sorts each ticket by category and priority, and flags the ones a person must see.',
    does: 'Reads one support ticket and returns its category, priority, a one-line summary and whether a person must handle it, as JSON a help desk can act on. It can also draft a reply for a person to check.',
    sample:
      'Subject: Charged twice!!\nHi, I was charged twice for my December subscription, $49 each time, and now I can’t log in to my account either. I need this fixed today please. - Sam',
    fields: [
      ORG,
      {
        id: 'categories',
        label: 'Categories',
        help: 'One per line.',
        kind: 'lines',
        rows: 6,
        maxLength: 800,
        default: 'Billing\nTechnical problem\nAccount access\nFeature request\nOther',
      },
      {
        id: 'urgent',
        label: 'Treat a ticket as urgent when',
        kind: 'textarea',
        rows: 3,
        maxLength: 600,
        default: 'the customer cannot use the service at all, there is a security or privacy concern, or money was taken in error.',
      },
      {
        id: 'reply',
        label: 'Draft a reply',
        kind: 'select',
        default: 'yes',
        maxLength: 5,
        options: [
          { value: 'yes', label: 'Yes, for a person to check' },
          { value: 'no', label: 'No' },
        ],
      },
    ],
    instructions: (v) => {
      const cats = toList(v.categories);
      const reply = v.reply === 'yes';
      return [
        `You triage customer support tickets for ${v.org}. The user’s message is one ticket.`,
        '',
        'Reply with one JSON object and nothing else: no explanation and no code fences. Use these keys:',
        `- "category": one of ${cats.map((c) => `"${c}"`).join(', ')}`,
        '- "priority": "urgent", "high", "normal" or "low"',
        '- "summary": the problem in one sentence',
        '- "needs_human": true or false',
        ...(reply ? ['- "draft_reply": a short, polite reply for a person to check before sending'] : []),
        '',
        'Rules:',
        `- Priority is "urgent" when ${v.urgent}`,
        '- Choose the closest category.',
        '- Set "needs_human" to true for urgent tickets, complaints, legal or security issues, and anything you are unsure about.',
        ...(reply ? ['- The draft reply never promises refunds, dates or fixes.'] : []),
      ].join('\n');
    },
  },
];

export function getKit(id: string): StarterKit | undefined {
  return STARTER_KITS.find((k) => k.id === id);
}

export function defaultValues(kit: StarterKit): KitValues {
  return Object.fromEntries(kit.fields.map((f) => [f.id, f.default]));
}

/** Trim, cap at the field's length and fall back to the default when empty, so a kit is always complete. */
export function cleanValues(kit: StarterKit, values: KitValues): KitValues {
  return Object.fromEntries(
    kit.fields.map((f) => {
      let v = (values[f.id] ?? '').replace(/\r\n?/g, '\n').trim().slice(0, f.maxLength);
      if (f.kind === 'select' && !f.options!.some((o) => o.value === v)) v = f.default;
      if (f.kind === 'lines' && (f.id === 'fields' ? toKeys(v) : toList(v)).length === 0) v = f.default;
      return [f.id, v || f.default];
    }),
  );
}

/** The terms a visitor accepts before downloading. Shown on the page and shipped as DISCLAIMER.md in every kit. */
export const TERMS = {
  title: 'Terms of use for the starter kits',
  intro:
    'The starter kits are free to download and use. Before you download one, you confirm that you have read and accept these terms.',
  points: [
    'For demonstration only. The kits show what can be built with Langflow and Posterra Studio. They are not finished products and are not ready for production use as downloaded.',
    'Provided “as is”. The Bayes Group LLC gives no warranty of any kind, express or implied, including warranties of accuracy, merchantability, fitness for a particular purpose and non-infringement.',
    'No liability. To the fullest extent the law allows, The Bayes Group LLC is not liable for any loss, damage, cost or claim arising from downloading, using, changing or relying on a kit, or on anything a kit or an AI model produces.',
    'You are responsible for what you build. Review and test a kit before using it with real data, customers or decisions. You are responsible for how you deploy it, for the data it handles, and for complying with the law and with the terms of any AI provider you connect it to.',
    'AI output can be wrong. Models can produce incorrect, incomplete or inappropriate answers. Keep a person in the loop wherever a mistake matters.',
    'No support. The kits come without support, maintenance or updates.',
    'Free to use and share. The kits are licensed under the Apache License 2.0, which includes its own warranty disclaimer and limitation of liability. The flow file contains component code from Langflow, which is licensed under the MIT License.',
    'Not advice. Nothing in a kit is legal, security, compliance or professional advice.',
  ],
  acknowledgement:
    'I have read and accept the terms of use. I understand the kits are for demonstration only, are provided as is without warranty, and that The Bayes Group LLC accepts no liability for their use.',
};

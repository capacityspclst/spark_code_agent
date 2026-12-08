// Privacy notice (/privacy), added 2026-12-08 with the starter kit downloads (skill builder added the same day), the first place the site stores
// personal data. Keep it true to what the site does: check it whenever a form, an analytics tool or a cookie is added.
// Flagged for review by counsel before launch.

export const PRIVACY_UPDATED = { iso: '2026-12-08', label: 'December 8, 2026' };

export const PRIVACY: { heading: string; paragraphs: string[]; points?: string[] }[] = [
  {
    heading: 'Who we are',
    paragraphs: [
      'This website is run by The Bayes Group LLC, Milwaukee, Wisconsin. Questions about this notice or your information go to info@thebayesgroup.com.',
    ],
  },
  {
    heading: 'What we collect, and why',
    paragraphs: ['We collect as little as we can.'],
    points: [
      'Starter kit downloads. When you download a starter kit we keep your email address, the kit you chose, the version of the terms of use you accepted, whether you asked for news, and the date and time. We keep this as a record that the terms were accepted, and, only if you ask for news, to send you occasional updates about Posterra and The Bayes Group.',
      'Skill builder downloads. When you download a skill we keep your email address, the AI tool you chose, the version of the terms of use you accepted, whether you asked for news, and the date and time, for the same reasons.',
      'What you type into a starter kit or the skill builder stays in your browser. The file is built on your own device; we never receive its settings or content.',
      'Contact form. The contact form opens your own email app with your message ready to send. We receive only what you choose to send, and use it to reply to you.',
      'Technical data. Cloudflare, which hosts this website, processes technical information such as IP addresses to deliver the site and protect it from abuse. We do not use it to identify you.',
    ],
  },
  {
    heading: 'Cookies and analytics',
    paragraphs: [
      'This website sets no cookies. We use Cloudflare Web Analytics to count visits and see which pages are read; it does not use cookies and does not follow you across other websites. We use no advertising trackers.',
    ],
  },
  {
    heading: 'Who we share it with',
    paragraphs: [
      'We do not sell or rent your information. Download records are stored with Cloudflare, our hosting provider, on our behalf. We share information only if the law requires it.',
    ],
  },
  {
    heading: 'How long we keep it',
    paragraphs: ['We keep download records while they are needed as a record of the terms you accepted, or until you ask us to delete them.'],
  },
  {
    heading: 'Your choices',
    paragraphs: [
      'You can ask to see, correct or delete the information we hold about you, or stop receiving news at any time, by emailing info@thebayesgroup.com.',
    ],
  },
  {
    heading: 'Children',
    paragraphs: ['This website is for businesses and is not directed at children under 16.'],
  },
  {
    heading: 'Changes',
    paragraphs: ['If we change this notice, we will update it here and change the date at the top.'],
  },
];

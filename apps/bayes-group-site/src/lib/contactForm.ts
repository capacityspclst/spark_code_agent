export type ContactValues = {
  name: string;
  email: string;
  company: string;
  companySize?: string;
  topic: string;
  message: string;
};

export const EMPTY_CONTACT_FORM: ContactValues = {
  name: '',
  email: '',
  company: '',
  companySize: '',
  topic: '',
  message: '',
};

export const HELP_OPTIONS = ['Fractional AI Leadership','AI FinOps & Governance','Agentic AI Engineering','Posterra Implementation','Training','Not sure yet'] as const;
export const COMPANY_SIZE_OPTIONS = ['1-49 employees','50-249 employees','250-999 employees','1,000+ employees'] as const;

export const ERROR_MESSAGES = {
  name: 'Please enter your name.',
  email: 'Please enter a valid email address.',
  message: 'Please enter a message.',
};

export const SUCCESS_MESSAGE = "Your email app should open with your message ready to send. If it didn't, email us at info@thebayesgroup.com.";
export const CONTACT_EMAIL = 'info@thebayesgroup.com';

export function isValidEmail(s: string): boolean {
  const trimmed = s.trim();
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(trimmed);
}

export function validateContact(values: ContactValues) {
  const errors: Partial<Record<keyof typeof ERROR_MESSAGES, string>> = {};
  if (!values.name.trim()) errors.name = ERROR_MESSAGES.name;
  if (!isValidEmail(values.email)) errors.email = ERROR_MESSAGES.email;
  if (!values.message.trim()) errors.message = ERROR_MESSAGES.message;
  return errors;
}

export function buildContactMailto(values: ContactValues): string {
  const subjectRaw = values.topic?.trim();
  const subject = subjectRaw ? `Consultation request: ${subjectRaw}` : 'Consultation request';
  const lines = [
    `Name: ${values.name?.trim()}`,
    `Email: ${values.email?.trim()}`,
    `Company: ${values.company?.trim()}`,
    `Company size: ${(values as any).companySize?.trim() || ''}`,
    `Topic: ${values.topic?.trim()}`,
    `Message: ${values.message?.trim()}`,
  ];
  const body = lines.join('\n');
  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export async function submitContact(values: ContactValues) {
  const errors = validateContact(values);
  if (Object.keys(errors).length === 0) {
    const mailto = buildContactMailto(values);
    return { ok: true, message: SUCCESS_MESSAGE, values: { ...EMPTY_CONTACT_FORM }, mailto };
  }
  return { ok: false, errors, values };
}

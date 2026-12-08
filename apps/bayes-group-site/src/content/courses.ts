export const AUDIENCES = ['Executives','Managers','Technical teams'] as const;
export const FORMATS = ['Half-day briefing','1-day workshop','Multi-week bootcamp'] as const;
export const COURSE_FILTERS = ['All','Executives','Managers','Technical teams'] as const;

export type Course = {
  id: string;
  title: string;
  audience: typeof AUDIENCES[number];
  format: typeof FORMATS[number];
  duration: string;
  learn: string[];
};

export const COURSES: Course[] = [
  {
    id: 'c1',
    title: 'Intro to AI for Executives',
    audience: 'Executives',
    format: 'Half-day briefing',
    duration: '4 hours',
    learn: ['AI fundamentals', 'Strategic opportunities', 'Risks and governance'],
  },
  {
    id: 'c2',
    title: 'AI Strategy Workshop',
    audience: 'Executives',
    format: '1-day workshop',
    duration: '8 hours',
    learn: ['Roadmapping', 'Prioritization', 'Stakeholder alignment'],
  },
  {
    id: 'c3',
    title: 'Data Science Foundations',
    audience: 'Managers',
    format: '1-day workshop',
    duration: '8 hours',
    learn: ['Data pipelines', 'Model evaluation', 'Project planning'],
  },
  {
    id: 'c4',
    title: 'AI Ethics and Governance',
    audience: 'Managers',
    format: 'Half-day briefing',
    duration: '4 hours',
    learn: ['Bias detection', 'Compliance', 'Responsible deployment'],
  },
  {
    id: 'c5',
    title: 'Deep Learning Bootcamp',
    audience: 'Technical teams',
    format: 'Multi-week bootcamp',
    duration: '4 weeks',
    learn: ['Neural networks', 'Training techniques', 'Deploying models'],
  },
  {
    id: 'c6',
    title: 'AI Ops and MLOps',
    audience: 'Technical teams',
    format: '1-day workshop',
    duration: '1 day',
    learn: ['Model monitoring', 'CI/CD for ML', 'Scalable infrastructure'],
  },
];

export function filterCourses(courses: Course[], filter: typeof COURSE_FILTERS[number]): Course[] {
  if (filter === 'All') return [...courses];
  return courses.filter((c) => c.audience === filter);
}

/** How training works (added 2026-12-08 at John's request: fully customized, presented by trained, professional educators). */
export const TRAINING_LEAD =
  'AI training fully customized to your team, presented by trained, professional educators. From the boardroom to the engineering team.';

export const TRAINING_APPROACH = {
  eyebrow: 'How it works',
  heading: 'Built around your team',
  points: [
    {
      icon: 'target',
      title: 'Fully customized',
      text: 'We start with who is in the room, the tools they use and what they need to do with AI. Then we shape the content, cases and exercises around your work, not a generic syllabus.',
    },
    {
      icon: 'graduation',
      title: 'Professional educators',
      text: 'Every session is presented by trained, professional educators, so the material lands with each audience, from executives to engineers.',
    },
    {
      icon: 'calendar',
      title: 'A format that fits',
      text: 'A half-day briefing, a one-day workshop or a multi-week bootcamp, scheduled around your team and your goals.',
    },
  ],
  catalogHeading: 'Courses to start from',
  catalogIntro: 'Starting points, not fixed syllabi. We adapt each one to your team, or build a new course with you.',
} as const;

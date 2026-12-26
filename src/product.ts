// Facts about the product that are the same in every language. Each one mirrors a constant of the
// main repository (packages/shared/src/constants/ unless another path is named), so change them
// together. The words that go with them live in `src/i18n/`.

// interview/interview.ts: the ids double as the `prefillRole` values of the app's setup screen.
export const ROLES = [
  { id: 'frontend', stack: ['React', 'JavaScript', 'TypeScript', 'HTML / CSS'] },
  { id: 'backend', stack: ['Node.js', 'Databases', 'API design', 'Caching'] },
  { id: 'algorithms', stack: ['Data structures', 'Complexity'] },
  { id: 'qa', stack: ['Test design', 'API testing', 'Bug investigation'] },
  { id: 'devops', stack: ['CI/CD', 'Containers', 'Kubernetes', 'Observability'] },
  {
    id: 'business-analyst',
    stack: ['Requirements elicitation', 'User stories', 'Process modelling', 'Stakeholder management'],
  },
  { id: 'data-analyst', stack: ['SQL', 'Statistics', 'A/B testing', 'Metrics & KPIs'] },
  {
    id: 'product-manager',
    stack: ['Product discovery', 'Prioritization', 'Metrics & KPIs', 'Roadmapping'],
  },
] as const;
export type RoleId = (typeof ROLES)[number]['id'];
export type Technology = (typeof ROLES)[number]['stack'][number];

export const LEVELS = ['junior', 'middle', 'senior'] as const;
export type LevelId = (typeof LEVELS)[number];

// `topics` is how many topics an interview of that length has to cover; `closing` is how many
// minutes before the end the interviewer turns to your questions.
export const LENGTHS = [
  { id: 'quick', minutes: 15, topics: 2, closing: 2 },
  { id: 'standard', minutes: 30, topics: 4, closing: 4 },
  { id: 'deep', minutes: 60, topics: 6, closing: 6 },
] as const;
export type LengthId = (typeof LENGTHS)[number]['id'];

// interview/interviewer-personas.ts
export const INTERVIEWERS = ['google-style', 'startup-cto', 'faang-strict'] as const;
export type InterviewerId = (typeof INTERVIEWERS)[number];

// The setup a visitor starts from.
export const DEFAULT_SETUP = {
  role: 'frontend',
  level: 'middle',
  length: 'standard',
  interviewer: 'google-style',
} as const;

// "To minute N": the interview turns to the deep dive halfway through.
export const stageMinutes = (length: (typeof LENGTHS)[number]) => ({
  technical: Math.floor(length.minutes / 2),
  deepDive: length.minutes - length.closing,
  closing: length.closing,
});

// How a skill or an answer compares with the bar for the level.
export const BANDS = ['above', 'at', 'close', 'below', 'none'] as const;
export type Band = (typeof BANDS)[number];
export const bandTone: Record<Band, 'good' | 'warn' | 'bad' | ''> = {
  above: 'good',
  at: 'good',
  close: 'warn',
  below: 'bad',
  none: '',
};

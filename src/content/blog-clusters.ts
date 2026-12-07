import type { BlogClusterId } from '../i18n/types';

export interface BlogClusterDefinition {
  id: BlogClusterId;
  cta: {
    /** A site route, or 'app' for the web app itself. */
    primaryHref: string;
    secondaryHref: string;
  };
  slugs: string[];
}

export const BLOG_CLUSTERS: BlogClusterDefinition[] = [
  {
    id: 'compare',
    cta: {
      primaryHref: 'app',
      secondaryHref: '/compare',
    },
    slugs: [
      'technical-interview-prep-market-2026',
      'ai-mock-interview-vs-leetcode',
      'peer-mock-interviews-vs-ai',
      'human-coach-vs-ai-interview-practice',
      'text-vs-voice-mock-interviews',
      'best-ai-tools-for-technical-interview-prep',
    ],
  },
  {
    id: 'system-design',
    cta: {
      primaryHref: 'app',
      secondaryHref: '/resources',
    },
    slugs: [
      'how-to-practice-system-design-alone',
      'thinking-out-loud-in-coding-interviews',
      'system-design-vs-coding-interviews',
      'inside-an-ai-interview-simulator',
      'qa-interview-practice-plan',
      'ai-skills-practice-for-developers-qa-and-consultants',
    ],
  },
  {
    id: 'behavioral',
    cta: {
      primaryHref: 'app',
      secondaryHref: '/resources',
    },
    slugs: [
      'interview-practice-for-a-specific-job',
      'behavioral-interview-prep-for-software-engineers',
      'how-to-answer-tell-me-about-yourself-engineering',
    ],
  },
  {
    id: 'senior',
    cta: {
      primaryHref: 'app',
      secondaryHref: '/resources',
    },
    slugs: ['senior-software-engineer-interview-prep', 'staff-engineer-interview-preparation'],
  },
  {
    id: 'teams',
    cta: {
      primaryHref: '/enterprise#contact',
      secondaryHref: '/enterprise',
    },
    slugs: [
      'ai-interview-practice-for-engineering-teams',
      'peer-mock-interviews-vs-ai',
      'inside-an-ai-interview-simulator',
    ],
  },
];

export function findClusterBySlug(slug: string): BlogClusterDefinition | null {
  return BLOG_CLUSTERS.find((cluster) => cluster.slugs.includes(slug)) ?? null;
}

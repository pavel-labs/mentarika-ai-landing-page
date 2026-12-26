// The full translatable surface. Every locale file implements this exact shape, so a
// missing/renamed key is a TypeScript error, not a silent untranslated string.
//
// Copy rule: only describe what the product does today. Anything planned goes in a
// clearly labelled "not yet" list, never in a feature claim.
//
// `{name}`-style placeholders are filled by `fill()` in ./index.ts and stay as they are in every
// language.
import type { Band, InterviewerId, LevelId, RoleId, Technology } from '../product';

export interface NavLink {
  label: string;
  href: string;
}

/** One step of a flow. */
export interface FlowStep {
  title: string;
  body: string;
}

/** A titled point. */
export interface Point {
  title: string;
  body: string;
}

/** A name with its value: a row of a specification, a limit of a plan. */
export interface Fact {
  label: string;
  value: string;
}

export interface Faq {
  q: string;
  a: string;
}

/** One of the answers a visitor can open in the example, and what follows from it. */
export interface DemoAnswer {
  text: string;
  followUp: string;
  skill: string;
  band: Band;
  note: string;
}

export interface DemoTrack {
  role: RoleId;
  level: LevelId;
  interviewer: InterviewerId;
  question: string;
  answers: [DemoAnswer, DemoAnswer];
}

export interface EnterpriseUseCase {
  tag: string;
  title: string;
  body: string;
  points: string[];
}

export type BlogClusterId = 'compare' | 'system-design' | 'behavioral' | 'senior' | 'teams';

export interface Dict {
  /** Native language name shown in the switcher. */
  langName: string;
  /** BCP-47 / OG locale, e.g. en_US. */
  ogLocale: string;
  /** Skip-to-content link label (keyboard a11y). */
  a11ySkip: string;
  /** Accessible name of the mobile navigation toggle. */
  a11yMenu: string;

  header: {
    /** Accessible name of the logo link. */
    home: string;
    language: string;
    theme: string;
    /** The one button of the header, the hero, the plan and the end of the page. */
    start: string;
  };

  analyticsConsent: {
    heading: string;
    description: string;
    accept: string;
    reject: string;
    settings: string;
    privacy: string;
  };

  meta: {
    title: string;
    description: string;
    tagline: string;
  };

  nav: NavLink[];

  /** How a skill or an answer compares with the bar for the level, as the app words it. */
  bands: Record<Band, string>;
  roles: Record<RoleId, string>;
  levels: Record<LevelId, { label: string; years: string }>;
  /** Names that are words. Product names such as React stay as they are in every language. */
  technologies: Partial<Record<Technology, string>>;
  interviewers: Record<InterviewerId, { name: string; manner: string; style: string }>;

  hero: {
    eyebrow: string;
    title: string;
    lede: string;
    sample: string;
    free: string;
    /** Shown until a store has the app. */
    appsLater: string;
    facts: Fact[];
  };

  demo: {
    heading: string;
    lede: string;
    role: string;
    question: string;
    answers: string;
    /** `{name}` is the interviewer. */
    followUp: string;
    report: string;
    note: string;
    tracks: [DemoTrack, DemoTrack, DemoTrack];
  };

  interview: {
    heading: string;
    lede: string;
    role: string;
    level: string;
    length: string;
    interviewer: string;
    /** `{n}` is a number. */
    minutes: string;
    plan: {
      heading: string;
      /** warm-up → technical → deep dive → wrap-up, in that order. */
      stages: [FlowStep, FlowStep, FlowStep, FlowStep];
      firstAnswer: string;
      /** `{n}` is a minute of the interview. */
      until: string;
      /** `{n}` is a number of minutes. */
      last: string;
      topics: string;
      /** `{n}` is a number. */
      atLeast: string;
      hints: string;
      upToThree: string;
      stack: string;
      language: string;
      languages: string;
      /** QA interviews run in fewer languages than the others. */
      qaLanguages: string;
    };
    submit: string;
    account: string;
    tailored: { heading: string; items: [Point, Point] };
  };

  report: {
    heading: string;
    lede: string;
    link: string;
    /** Marks the made-up report as an example. */
    example: string;
    title: string;
    /** `{n}` is a number of minutes. */
    duration: string;
    overall: string;
    summary: string;
    competenciesTitle: string;
    competencies: { name: string; score: string; band: Band; good: string; improve: string }[];
    improve: string;
    notesTitle: string;
    notes: [string, string];
    reviewTitle: string;
    review: {
      question: string;
      answer: string;
      band: Band;
      note: string;
      strongerTitle: string;
      stronger: string[];
      followUpTitle: string;
      followUp: string;
      followUpAnswer: string;
      followUpBand: Band;
      followUpNote: string;
      retryTitle: string;
      retry: string;
      retryBand: Band;
    };
    planTitle: string;
    plan: { topic: string; reason: string; time: string }[];
  };

  /** The page with the whole example report. */
  sampleReport: {
    metaTitle: string;
    metaDescription: string;
    title: string;
    lede: string;
    guideTitle: string;
    guide: Point[];
    ctaTitle: string;
  };

  assessment: {
    heading: string;
    lede: string;
    facts: Fact[];
    /** Problems are written in English; says so where the page itself is not. */
    englishNote: string;
    difficulty: string;
    language: string;
    examples: string;
    submitted: string;
    input: string;
    expected: string;
    received: string;
    result: string;
    passed: string;
    hiddenTests: string;
    /** `{passed}` and `{total}` are numbers. */
    hiddenPassed: string;
    hiddenNote: string;
    score: string;
    outOf: string;
    parts: [string, string, string];
    worksTitle: string;
    works: string;
    improveTitle: string;
    improve: string;
  };

  quickPractice: {
    heading: string;
    lede: string;
    /** The exercises are written in English; says so where the page itself is not. */
    englishNote: string;
    answers: string;
    correct: string;
    /** `{answer}` is the right answer. */
    wrong: string;
  };

  progress: {
    heading: string;
    lede: string;
    trend: string;
    /** `{first}` and `{last}` are scores. */
    trendSummary: string;
    challengesTitle: string;
    challenges: { title: string; xp: string; done: boolean }[];
    done: string;
    points: Point[];
  };

  why: {
    heading: string;
    lede: string;
    topic: string;
    them: string;
    us: string;
    rows: { topic: string; them: string; us: string }[];
  };

  teamsBand: {
    status: string;
    heading: string;
    lede: string;
    points: Point[];
    cta: string;
  };

  pricing: {
    heading: string;
    plan: string;
    price: string;
    blurb: string;
    limitsTitle: string;
    limits: Fact[];
    includedTitle: string;
    included: string[];
    foot: string;
    /** Not on the page while there is one plan; the CMS contract asks for both. */
    proBlurb: string;
    enterpriseBlurb: string;
  };

  faq: { heading: string; items: Faq[] };

  cta: {
    heading: string;
    lede: string;
  };

  enterprise: {
    status: {
      label: string;
      body: string;
      contact: string;
    };
    metaTitle: string;
    metaDescription: string;
    hero: {
      title: string;
      lede: string;
      primary: string;
      secondary: string;
    };
    useCases: {
      heading: string;
      /** Practice for engineers first, then hiring: each one has its own screen beside it. */
      items: [EnterpriseUseCase, EnterpriseUseCase];
    };
    /** Made-up examples of two screens of the app. */
    teamReport: {
      title: string;
      period: string;
      figures: Fact[];
      member: string;
      interviews: string;
      lastActive: string;
      members: { name: string; interviews: string; lastActive: string }[];
      averages: string;
      skills: Fact[];
      averagesNote: string;
    };
    invitation: {
      from: string;
      title: string;
      until: string;
      seesTitle: string;
      sees: string[];
      accept: string;
      decline: string;
    };
    steps: { heading: string; items: FlowStep[] };
    privacy: {
      heading: string;
      lede: string;
      sees: { label: string; points: string[] };
      never: { label: string; points: string[] };
    };
    roles: {
      heading: string;
      items: { role: string; body: string }[];
    };
    notYet: { heading: string; lede: string; items: string[] };
    form: {
      heading: string;
      sub: string;
      name: string;
      email: string;
      company: string;
      teamSize: string;
      useCase: string;
      useCases: { upskilling: string; hiring: string; both: string };
      message: string;
      messageHint: string;
      submit: string;
      sending: string;
      success: string;
      invalid: string;
      rateLimited: string;
      error: string;
      offNote: string;
      privacyNote: string;
    };
  };

  contentHub: {
    compare: {
      label: string;
      title: string;
      lede: string;
    };
    resources: {
      label: string;
      title: string;
      lede: string;
    };
    blog: {
      label: string;
      title: string;
      lede: string;
      latest: string;
      all: string;
      search: string;
      topics: string;
      allTopics: string;
      /** `{n}` is a number of posts. Announced while the list is filtered. */
      found: string;
      nothing: string;
      /** `{n}` is a number of minutes. */
      minutes: string;
      contents: string;
      relatedReading: string;
      clusters: Record<
        BlogClusterId,
        {
          title: string;
          lede: string;
          cta: {
            title: string;
            body: string;
            primaryLabel: string;
            secondaryLabel: string;
          };
        }
      >;
    };
  };

  stores: {
    ios: string;
    android: string;
  };

  footer: {
    blurb: string;
    product: string;
    learn: string;
    company: string;
    legal: string;
    assessments: string;
    quickPractice: string;
    contact: string;
    privacy: string;
    terms: string;
  };

  legal: {
    privacyTitle: string;
    termsTitle: string;
    notice: string;
    updated: string;
  };

  notFound: {
    title: string;
    message: string;
    back: string;
  };
}

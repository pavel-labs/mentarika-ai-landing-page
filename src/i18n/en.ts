import type { Dict } from './types';

export const en: Dict = {
  langName: 'English',
  ogLocale: 'en_US',
  a11ySkip: 'Skip to content',
  a11yMenu: 'Menu',
  analyticsConsent: {
    heading: 'Your privacy choices',
    description:
      'This choice controls optional analytics only. Analytics stays off unless you allow it. Your choice is saved in this browser’s local storage (not a cookie) and can be changed in Privacy settings.',
    accept: 'Allow analytics',
    reject: 'Reject analytics',
    settings: 'Privacy settings',
    privacy: 'Privacy policy',
  },

  meta: {
    title: 'Mentarika – AI interview practice for developers, QA, DevOps and analysts',
    description: 'Practice a structured AI interview for your role, stack and level – or for one job posting. Speak or type, solve coding assessments graded by hidden tests, and get a report that shows what to fix next.',
    tagline: 'Practice the interview, not just the questions.',
    launchLabel: 'Open on the web · Free',
  },

  nav: [
    { label: 'Interviews', href: '#interview' },
    { label: 'Assessments', href: '#assessments' },
    { label: 'Pricing', href: '#pricing' },
    { label: 'Blog', href: '/blog' },
  ],

  hero: {
    eyebrow: 'Interview practice for developers and teams',
    titleLead: 'Practice the technical interview,',
    titleAccent: 'not just the questions.',
    lede: 'Mentarika runs a structured interview for your role and stack, follows up on what you actually said, grades your code against hidden tests, and gives you a report that points to your weak areas – so the next session targets them.',
    availability: 'Open on the web · Free · iOS and Android later',
    teamsLink: 'For engineering teams',
  },

  proof: [
    'Developers · QA · DevOps · Analysts · PM',
    '24 developer technologies',
    'Junior to Senior',
    '15, 30 or 60 minutes',
    'Type, dictate or speak',
    '5 interview languages',
  ],

  why: {
    eyebrow: 'Why practice here',
    heading: 'Reading answers is not the same as giving them.',
    lede: 'Most prep ends with a list of questions you have read. An interview asks you to explain, gets specific about the weak part, and moves on whether you are ready or not. That is the part Mentarika lets you practice.',
    them: {
      label: 'Question lists and a general chatbot',
      points: [
        'You pick the questions, so you pick the easy ones',
        'Nobody asks "why?" after a vague answer',
        'Code is never run, so "looks right" counts as right',
        'You grade yourself, and every session starts from zero',
      ],
    },
    us: {
      label: 'A Mentarika session',
      points: [
        'A timed interview for your role, level and stack, with a fixed structure',
        'Follow-up questions built on your own answer',
        'Coding assessments graded by tests you cannot see',
        'A report with evidence, and weak areas that shape your next session',
      ],
    },
  },

  interview: {
    eyebrow: 'AI interviews',
    heading: 'A structured interview that reacts to your answers.',
    lede: 'Each interview moves through warm-up, technical questions, a deep dive and a wrap-up. The interviewer asks follow-ups on what you said, narrows the question when you stall, and pushes further when an answer is strong.',
    steps: [
      {
        title: 'Choose your role',
        body: 'Frontend, backend, algorithms, QA, DevOps, analytics or product – junior, middle or senior. Or let your résumé or a job posting choose.',
      },
      {
        title: 'Pick your stack',
        body: 'Up to six technologies – React, TypeScript, Node.js, Python, Java, Go, system design and more.',
      },
      {
        title: 'Set the interview',
        body: '15, 30 or 60 minutes, one of three interviewers, strict or supportive feedback, in one of five languages.',
      },
      {
        title: 'Answer out loud or in text',
        body: 'In a voice interview the interviewer speaks and you answer aloud. In a text interview, type or dictate. Up to three hints if you get stuck.',
      },
      {
        title: 'Get your report',
        body: 'Scores, evidence and a learning path the moment the interview ends.',
      },
    ],
    tailored: {
      heading: 'Or practice for one specific job.',
      items: [
        {
          title: 'From your résumé',
          body: 'Upload a PDF or paste the text. Mentarika picks the track and level from your experience, and builds a custom interview when your role is not one of ours. Contact details are removed before it is read; neither the file nor its text is stored.',
        },
        {
          title: 'From a job posting',
          body: 'Paste a frontend or backend engineering posting. The interview follows its stack, its level and what it emphasizes. The posting is read once and never stored.',
        },
      ],
    },
    honesty:
      'It is an AI interviewer, not a person. It is built to run a consistent, structured technical interview – and your last sessions shape what it asks next.',
    mock: {
      label: 'Interview · Frontend · Senior · 30 min',
      phases: ['Warm-up', 'Technical', 'Deep dive', 'Wrap-up'],
      interviewer: 'Interviewer',
      you: 'You',
      q: 'Your list re-renders on every keystroke in the search box. How would you find out why?',
      a: 'I’d open the React Profiler, record a keystroke, and check which components rendered and why…',
      followUp:
        'Say the profiler shows the whole list re-rendering. What are the two most likely causes?',
      hints: 'Hints 2 of 3 left',
      voice: 'Tap to answer',
    },
  },

  roles: {
    eyebrow: 'Roles',
    heading: 'One interview format, six roles.',
    lede: 'Every role gets the same structured interview, the same follow-ups and the same evidence-based report, from junior to senior.',
    items: [
      {
        title: 'Software engineer',
        body: 'Frontend, backend and algorithms across 24 technologies, from React and Node.js to Go, Java and system design.',
      },
      {
        title: 'QA engineer',
        body: 'Test design, API testing, bug investigation, test automation and quality strategy.',
      },
      {
        title: 'DevOps engineer',
        body: 'CI/CD, containers, Kubernetes, infrastructure as code, cloud platforms, observability, incident response, networking and secrets.',
      },
      {
        title: 'Business analyst',
        body: 'Requirements elicitation, user stories and acceptance criteria, process modelling, UML, stakeholder management, SQL and the business case.',
      },
      {
        title: 'Data analyst',
        body: 'SQL, statistics, A/B testing, metrics and KPIs, data visualization, data quality, Python and pandas.',
      },
      {
        title: 'Product manager',
        body: 'Product discovery, prioritization, metrics, roadmapping, A/B testing, stakeholder management and go-to-market.',
      },
    ],
    guide: 'Read the practice guide',
  },

  assessment: {
    eyebrow: 'Coding assessments',
    heading: 'Write the code. Hidden tests grade it.',
    lede: 'Coding has its own place in Mentarika: a separate, timed assessment with an editor, runnable examples and a real submission. The interview stays a conversation; the assessment checks the code.',
    steps: [
      {
        title: 'Read the problem',
        body: 'One to five problems, with examples. A timer, when the assessment has one, is enforced by the server.',
      },
      {
        title: 'Write your solution',
        body: 'JavaScript, TypeScript, Python, Java, Go or C++. You can switch language mid-attempt.',
      },
      {
        title: 'Run the examples',
        body: 'Run the visible examples or your own input as often as you like before you commit.',
      },
      {
        title: 'Submit',
        body: 'Your code is graded against hidden tests that never leave the server.',
      },
      {
        title: 'Read the review',
        body: 'An AI review of code quality, efficiency and readability, per problem, with strengths and weak areas.',
      },
    ],
    separate:
      'Why separate? Talking through a design and writing working code are different skills. Mixing them in one chat hides which one needs the work.',
    mock: {
      label: 'Coding assessment · 2 problems',
      timer: '38:12 left',
      problem: 'Merge overlapping intervals',
      run: 'Run examples',
      submit: 'Submit',
      examples: 'Examples',
      passed: '3 / 3 passed',
      review: 'Review',
      reviewLines: [
        'Correct on edge cases: empty input, touching intervals',
        'O(n log n) – the sort dominates',
        'Consider naming the accumulator',
      ],
    },
  },

  report: {
    eyebrow: 'Feedback',
    heading: 'Know exactly what to fix next.',
    lede: 'The interview ends with a report, not a pat on the back. Every score is tied to something you actually said, and the gaps become your next practice plan.',
    points: [
      {
        title: 'Scores you can trace',
        body: 'Overall, plus technical depth, communication, edge cases and problem solving. Scores come from evidence in your answers, not a number the model made up.',
      },
      {
        title: 'Per-competency results',
        body: 'Each skill the interview covered is marked strong, solid, developing or needs work – or "not assessed" when there was not enough evidence.',
      },
      {
        title: 'Strengths and weak areas',
        body: 'What went well, what to improve, and quotes from your own answers that show why.',
      },
      {
        title: 'A learning path',
        body: 'Prioritised topics with a time estimate. Your next interview picks up your weak areas.',
      },
      {
        title: 'Answer review',
        body: 'Each question set against the bar for your level, with what a strong answer would add. Answer it again and get the new answer checked.',
      },
      {
        title: 'An AI coach',
        body: 'Talk the report through with a coach that has read your interview, and ask what to practice first.',
      },
    ],
    mock: {
      label: 'Your report',
      overall: 'Overall',
      categories: ['Technical', 'Communication', 'Edge cases', 'Problem solving'],
      competencyTitle: 'By competency',
      competencies: [
        { name: 'React rendering', band: 'Strong' },
        { name: 'State management', band: 'Solid' },
        { name: 'Web performance', band: 'Developing' },
      ],
      evidenceTitle: 'Evidence from your answers',
      evidence:
        '“I’d memoize the row component” – correct fix, but the cause (a new callback each render) was never named.',
      nextTitle: 'Next focus',
      next: 'Web performance · ~3 h',
    },
  },

  progress: {
    eyebrow: 'Keep going',
    heading: 'A reason to come back tomorrow.',
    lede: 'Interview skill fades without practice. Daily challenges give you a small, concrete task each day, based on your own history.',
    points: [
      {
        title: 'Daily challenges',
        body: 'Up to three a day: finish without hints, beat your last score, revisit a weak area, practice a technology.',
      },
      {
        title: 'Streaks and levels',
        body: 'XP moves you from Intern to CTO. A streak freeze covers the odd missed day.',
      },
      {
        title: 'Achievements',
        body: 'Tracks for consistency, improvement, roles and technologies – earned by practicing, not by opening the app.',
      },
      {
        title: 'Progress over time',
        body: 'Your score trend, your recurring weak areas and every past report in one place.',
      },
    ],
    mock: {
      label: 'Today’s challenge',
      challenges: [
        { title: 'Complete one interview', xp: '+30 XP', done: true },
        { title: 'Finish without hints', xp: '+50 XP', done: false },
        { title: 'Revisit Web performance', xp: '+80 XP', done: false },
      ],
      streak: '12-day streak',
      level: 'Level · Mid',
    },
  },

  pricing: {
    eyebrow: 'Pricing',
    heading: 'Free to use. No card, no trial.',
    flag: 'For active job searches',
    foot: 'Limits renew every 30 days.',
    tiers: [
      {
        tier: 'Free',
        price: '$0',
        cadence: 'forever',
        blurb: 'Everything you need to practice regularly.',
        features: [
          '5 text interviews every 30 days',
          '3 voice interviews every 30 days',
          'Full report after every interview',
          'All roles, levels and technologies',
          '3 coding assessments every 30 days',
          '1 AI coach session every 30 days',
          'Daily challenges and achievements',
        ],
        featured: false,
        cta: 'Start free',
        href: '#waitlist',
      },
      {
        tier: 'Pro',
        price: 'Price not set',
        cadence: '',
        blurb: 'For the weeks when you are interviewing for real.',
        features: [
          'Everything in Free',
          'Unlimited text interviews',
          'Unlimited voice interviews',
          'Realistic mode: shows where you got stuck and what the session was worth without outside help',
        ],
        featured: true,
        cta: 'Launch details',
        href: '#waitlist',
      },
      {
        tier: 'Enterprise',
        price: 'Custom',
        cadence: 'per seat',
        blurb: 'For engineering teams and hiring.',
        features: [
          'Pro for every seat',
          'Company interviews on your stack',
          'Candidate assignments with consent',
          'Privacy-first team report',
          '14-day trial with 5 seats',
        ],
        featured: false,
        cta: 'Talk to us',
        href: '/enterprise#contact',
      },
    ],
  },

  teamsBand: {
    eyebrow: 'Mentarika for teams',
    heading: 'Consistent interview practice and screening for engineering teams.',
    lede: 'Give engineers structured practice on your stack, and give candidates the same interview every time – without turning practice into surveillance.',
    points: [
      {
        title: 'Company interviews',
        body: 'Fix the role, level, stack, length and seed questions once. Everyone gets the same interview.',
      },
      {
        title: 'Candidate assignments',
        body: 'Send a single-use link. The candidate consents first; you see the report, not the transcript.',
      },
      {
        title: 'Team report',
        body: 'Activity per person, skill averages only for groups of five or more. No one reads an employee’s transcript.',
      },
    ],
    cta: 'See Mentarika for teams',
  },

  faq: {
    eyebrow: 'FAQ',
    heading: 'Straight answers.',
    items: [
      {
        q: 'How is this different from asking ChatGPT for interview questions?',
        a: 'A chatbot answers what you ask. Mentarika runs the interview: it has a fixed structure and time limit, follows up on your weak answers, scores you from evidence against a rubric, runs your code against hidden tests, and remembers your last sessions.',
      },
      {
        q: 'Is the AI interviewer like a real person?',
        a: 'No, and we do not pretend it is. It is built to run a consistent technical interview – follow-ups, a clock and a structure. It is practice for the real thing, not a replacement for it.',
      },
      {
        q: 'Can I write code?',
        a: 'Yes, in a coding assessment: an editor, runnable examples, a timer when the assessment has one, and hidden tests on submit. The interview itself is a spoken or typed conversation.',
      },
      {
        q: 'Can I answer out loud?',
        a: 'Yes. In a voice interview the interviewer asks out loud and you answer out loud – you get 3 every 30 days. In a text interview you can type or dictate your answer.',
      },
      {
        q: 'Can I practice for a specific job?',
        a: 'Yes. Paste a frontend or backend engineering job posting and the interview follows its stack and level, or upload your résumé and Mentarika picks the track and level for you. Contact details are removed from a résumé before it is read, and neither a résumé nor a posting is stored.',
      },
      {
        q: 'When can I use it?',
        a: 'Now. Mentarika is open on the web and free to use. iOS and Android apps come later.',
      },
    ],
  },

  cta: {
    eyebrow: 'Open on the web',
    titleLead: 'Your next interview is coming.',
    titleAccent: 'Practice before it does.',
    lede: 'Mentarika is free on the web. Sign up and run your first interview today.',
  },

  enterprise: {
    status: {
      label: "In development",
      body: "Mentarika for teams is in active testing and is not open yet. It will become available later, together with paid plans.",
      contact: "Want to hear when it opens, or to talk about a pilot? Write to us:",
    },
    metaTitle: 'Mentarika for teams – technical interview practice and candidate screening',
    metaDescription:
      'Structured AI interview practice and coding assessments for engineering teams: company interviews on your stack, candidate assignments with consent, and a team report that never exposes individual transcripts.',
    hero: {
      eyebrow: 'Mentarika for teams',
      title: 'Structured technical interviews for your whole team.',
      lede: 'Help engineers stay sharp and screen candidates the same way every time. Mentarika gives your organization company-specific interviews, coding assessments and reporting – with clear limits on what managers can see.',
      primary: 'Talk to us',
      secondary: 'Read: how teams use AI interview practice',
    },
    useCases: {
      eyebrow: 'Two ways teams use it',
      heading: 'Grow your engineers. Screen candidates consistently.',
      items: [
        {
          tag: 'Upskilling',
          title: 'Structured practice for your engineers',
          body: 'Interview skill fades between job changes and promotions. Seats give each engineer Pro-level practice on the stack your team actually uses.',
          points: [
            'Pro-level practice for every seat',
            'Company interviews on your technologies and level',
            'A team report built from aggregates, not transcripts',
          ],
        },
        {
          tag: 'Hiring',
          title: 'The same first interview for every candidate',
          body: 'A company interview fixes the role, level, stack, length, language and your seed questions, so candidates are compared on the same ground.',
          points: [
            'Single-use links that open only for the invited email',
            'The candidate sees a clear disclosure and consents first',
            'You get the report and test results – not the transcript or the code',
          ],
        },
      ],
    },
    steps: {
      eyebrow: 'How it works',
      heading: 'From first call to first interview.',
      items: [
        {
          title: 'Talk to us',
          body: 'Tell us about your team and whether you are hiring, upskilling or both.',
        },
        {
          title: 'Start a trial',
          body: 'We activate your organization: 14 days, 5 seats, 10 candidate assignments.',
        },
        {
          title: 'Invite your team',
          body: 'Share an invite link. Owners and admins manage seats and roles.',
        },
        {
          title: 'Build company interviews',
          body: 'Pick role, level and stack, add up to 30 seed questions with the concepts you expect.',
        },
        {
          title: 'Practice and assign',
          body: 'Engineers practice; recruiters send candidate assignments and read the results.',
        },
      ],
    },
    privacy: {
      eyebrow: 'Privacy by design',
      heading: 'Practice only works if people are not being watched.',
      lede: 'Engineers practice honestly when mistakes stay private. So the limits are built into the product, not left to policy.',
      sees: {
        label: 'What the organization sees',
        points: [
          'Each member’s join date, interviews in the last 30 days and last activity',
          'Team skill averages – only when at least five people contributed',
          'For candidates who consented: the report and assessment results',
        ],
      },
      never: {
        label: 'What no role can see',
        points: [
          'An employee’s interview transcript',
          'An employee’s individual report or scores',
          'A candidate’s transcript or submitted code',
        ],
      },
    },
    roles: {
      eyebrow: 'Roles',
      heading: 'Four roles, each with a clear job.',
      items: [
        { role: 'Owner', body: 'Everything, including managing other owners.' },
        {
          role: 'Admin',
          body: 'Members and invites, company interviews, candidate assignments and the team report.',
        },
        {
          role: 'Recruiter',
          body: 'Uses company interviews to send and manage candidate assignments.',
        },
        { role: 'Member', body: 'Practices, including your company interviews.' },
      ],
    },
    notYet: {
      heading: 'Not available yet',
      lede: 'We would rather tell you now than in a procurement call.',
      items: [
        'SSO and SCIM provisioning',
        'ATS integrations',
        'Custom branding',
        'Company-authored coding problems',
        'Self-serve checkout – contracts are set up with us',
      ],
    },
    article: {
      eyebrow: 'Further reading',
      title: 'AI interview practice for engineering teams: what it can and can’t do',
      cta: 'Read the article',
    },
    form: {
      eyebrow: 'Talk to us',
      heading: 'Tell us about your team.',
      sub: 'We reply by email, usually within two business days.',
      name: 'Your name',
      email: 'Work email',
      company: 'Company',
      teamSize: 'Team size',
      useCase: 'What do you need?',
      useCases: {
        upskilling: 'Practice for our engineers',
        hiring: 'Screening candidates',
        both: 'Both',
      },
      message: 'Anything else?',
      messageHint: 'Stack, timeline, number of candidates – optional.',
      submit: 'Send',
      sending: 'Sending…',
      success: 'Thanks – we have your message and will reply by email.',
      invalid: 'Please check the fields above and try again.',
      rateLimited: 'Too many requests from this network. Try again in an hour.',
      error: 'Something went wrong on our end. Try again in a moment.',
      offNote: 'The contact form opens shortly.',
      privacyNote: 'We use these details only to reply to you.',
    },
  },

  contentHub: {
    compare: {
      eyebrow: 'Compare',
      title: 'Pick the prep method you actually need.',
      lede: 'Comparison pages for candidates deciding between solo drills, peer mocks, voice practice, AI tools, and coaching.',
      primary: 'Explore compare pages',
      secondary: 'Browse all resources',
    },
    resources: {
      eyebrow: 'Resources',
      title: 'Structured reading paths for technical interview prep.',
      lede: 'Grouped entry points for candidates comparing tools, practicing system design, tightening behavioral answers, preparing for senior and staff loops – and for teams.',
    },
    blog: {
      eyebrow: 'Blog',
      title: 'Interview prep guides, comparisons and product updates.',
      lede: 'Practical guides to technical interview prep, plus ways teams can practice at scale.',
      primary: 'Visit the blog',
      pathsEyebrow: 'Reading paths',
      pathsTitle: 'Grouped by what you are preparing for.',
      relatedReading: 'Related reading',
      clusters: {
        compare: {
          title: 'Comparison pages',
          lede: 'For readers comparing interview-prep methods, formats, and tools.',
          cta: {
            eyebrow: 'Where Mentarika fits',
            title: 'Move from comparing prep tools to practicing under pressure.',
            body: 'If you need realistic interview practice rather than more content, Mentarika is being built for that step.',
            primaryLabel: 'Launch details',
            secondaryLabel: 'Browse comparison pages',
          },
        },
        'system-design': {
          title: 'System design and technical rounds',
          lede: 'For candidates who need focused technical practice, not a random volume of questions.',
          cta: {
            eyebrow: 'Practice the conversation',
            title: 'Turn solo preparation into a technical conversation you can defend.',
            body: 'Mentarika is for candidates who need realistic follow-up questions, not just another set of prompts or solved examples.',
            primaryLabel: 'Get launch access',
            secondaryLabel: 'Browse all resources',
          },
        },
        behavioral: {
          title: 'Behavioral interviews and positioning',
          lede: 'For candidates who want to communicate more clearly, not just present stronger solutions.',
          cta: {
            eyebrow: 'Clearer communication',
            title: 'Practice answers until they sound clear, not rehearsed.',
            body: 'A useful practice loop tests structure, ownership, and follow-up answers before the real interview.',
            primaryLabel: 'Launch details',
            secondaryLabel: 'Browse resources',
          },
        },
        senior: {
          title: 'Senior and staff preparation',
          lede: 'For engineers preparing for interviews where judgment and impact matter most.',
          cta: {
            eyebrow: 'For higher-stakes interviews',
            title: 'Prepare for judgment-heavy interviews, not just harder coding screens.',
            body: 'Mentarika helps make trade-offs, communication, and composure visible in practice, which matters in senior and staff interviews.',
            primaryLabel: 'Get launch access',
            secondaryLabel: 'Read more strategies',
          },
        },
        teams: {
          title: 'For engineering teams',
          lede: 'For engineering leaders and recruiters running interview practice or first-round screening across a team.',
          cta: {
            eyebrow: 'Mentarika for teams',
            title: 'Consistent interview practice and screening, without surveillance.',
            body: 'Company interviews on your stack, candidate assignments with consent, and team reports based on aggregates — never individual transcripts.',
            primaryLabel: 'Talk to us',
            secondaryLabel: 'See Mentarika for teams',
          },
        },
      },
    },
  },

  badges: {
    comingSoon: 'Coming soon to',
    ios: 'App Store',
    android: 'Google Play',
    web: 'the Web',
  },

  footer: {
    blurb: 'Technical interview practice and coding assessments for developers and teams.',
    explore: 'Explore',
    legal: 'Legal',
    privacy: 'Privacy',
    terms: 'Terms',
  },

  legal: {
    privacyTitle: 'Privacy Policy',
    termsTitle: 'Terms of Service',
    notice: 'The English version of this page is the authoritative one.',
    updated: 'Last updated',
    back: 'Back to home',
  },

  notFound: {
    eyebrow: 'Error',
    message: "This page doesn't exist – or hasn't been published yet.",
    back: 'Back to home',
  },
};

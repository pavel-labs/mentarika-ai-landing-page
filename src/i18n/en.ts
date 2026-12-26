import type { Dict } from './types';

export const en: Dict = {
  langName: 'English',
  ogLocale: 'en_US',
  a11ySkip: 'Skip to content',
  a11yMenu: 'Menu',

  header: {
    home: 'Mentarika home',
    language: 'Language',
    theme: 'Switch between light and dark',
    start: 'Start free',
  },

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
    description:
      'Practice a structured AI interview for your role, stack and level – or for one job posting. Speak or type, solve coding assessments graded by hidden tests, and get a report that shows what to fix next.',
    tagline: 'Practice the interview, not just the questions.',
  },

  nav: [
    { label: 'Interviews', href: '#interview' },
    { label: 'Sample report', href: '/sample-report' },
    { label: 'Pricing', href: '#pricing' },
    { label: 'For teams', href: '/enterprise' },
    { label: 'Blog', href: '/blog' },
  ],

  bands: {
    above: 'Above the bar',
    at: 'At the bar',
    close: 'Close to the bar',
    below: 'Below the bar',
    none: 'Not assessed',
  },
  roles: {
    frontend: 'Frontend',
    backend: 'Backend',
    algorithms: 'Algorithms',
    qa: 'QA',
    devops: 'DevOps',
    'business-analyst': 'Business analyst',
    'data-analyst': 'Data analyst',
    'product-manager': 'Product manager',
  },
  levels: {
    junior: { label: 'Junior', years: '0–2 years' },
    middle: { label: 'Middle', years: '2–5 years' },
    senior: { label: 'Senior', years: '5+ years' },
  },
  technologies: {},
  interviewers: {
    'google-style': {
      name: 'Alex',
      manner: 'Calm, structured',
      style: 'Asks why, and goes one step deeper as soon as an answer is good.',
    },
    'startup-cto': {
      name: 'Jordan',
      manner: 'Practical, direct',
      style: 'Cares what you would actually do and what it costs, not the textbook answer.',
    },
    'faang-strict': {
      name: 'Morgan',
      manner: 'Demanding, exact',
      style: 'Checks every assumption and looks for the edge of what you know.',
    },
  },

  hero: {
    eyebrow: 'Interview practice for developers, QA, DevOps, analysts and product managers',
    title: 'Practice the technical interview, not just the questions.',
    lede: 'Mentarika interviews you for your role, stack and level, and follows up on what you actually said. Afterwards you see which answers fell short and why, so you know what to practice next.',
    sample: 'See a sample report',
    free: 'Free on the web, no card needed.',
    appsLater: 'iOS and Android apps come later.',
    facts: [
      {
        label: 'Roles',
        value: 'Frontend, backend, algorithms, QA, DevOps, business and data analysis, product',
      },
      { label: 'Levels', value: 'Junior, middle, senior' },
      { label: 'Length', value: '15, 30 or 60 minutes' },
      { label: 'Answers', value: 'Typed, dictated or spoken' },
      { label: 'Languages', value: 'English, German, Spanish, Russian, Polish' },
      { label: 'Coding', value: 'Separate assessments, graded by hidden tests' },
    ],
  },

  demo: {
    heading: 'One question, two answers.',
    lede: 'Open an answer to see what the interviewer asks next and what the report keeps.',
    role: 'Role',
    question: 'Question',
    answers: 'What would you say?',
    followUp: '{name} asks next',
    report: 'In the report',
    note: 'A scripted example. In an interview you answer in your own words.',
    tracks: [
      {
        role: 'frontend',
        level: 'senior',
        interviewer: 'google-style',
        question:
          'Your list re-renders on every keystroke in the search box. How would you find out why?',
        answers: [
          {
            text: 'I’d wrap the rows in React.memo.',
            followUp:
              'That might help. How would you know the rows are the problem before you change them?',
            skill: 'Web performance',
            band: 'close',
            note: 'Went for a fix before measuring anything.',
          },
          {
            text: 'I’d record one keystroke in the React Profiler and see which components rendered, and why.',
            followUp:
              'Say it shows the whole list re-rendering. What are the two most likely causes?',
            skill: 'Web performance',
            band: 'at',
            note: 'Started from a measurement. Next step: name the likely causes without being asked.',
          },
        ],
      },
      {
        role: 'devops',
        level: 'middle',
        interviewer: 'faang-strict',
        question:
          'A release went out ten minutes ago and the error rate is climbing. What do you do first?',
        answers: [
          {
            text: 'I’d read through the changes and look for the bug.',
            followUp:
              'The errors keep growing while you read. What would stop the damage right now?',
            skill: 'Incident response',
            band: 'below',
            note: 'Looked for the cause while users were still affected.',
          },
          {
            text: 'I’d roll back to the previous version, check that the errors drop, and only then look for the cause.',
            followUp:
              'The rollback fails, because the release included a database migration. What now?',
            skill: 'Incident response',
            band: 'at',
            note: 'Stopped the damage first and checked that it worked.',
          },
        ],
      },
      {
        role: 'product-manager',
        level: 'middle',
        interviewer: 'startup-cto',
        question: 'Sign-ups grew by 20% last month, but revenue did not move. Where do you look?',
        answers: [
          {
            text: 'I’d ask marketing to bring in better leads.',
            followUp:
              'Maybe. What would you check first, so that you know it is the leads and not the product?',
            skill: 'Metrics & KPIs',
            band: 'below',
            note: 'Named a fix before finding out where people drop off.',
          },
          {
            text: 'I’d split the new users by channel and compare how far each group gets, from sign-up to the first payment.',
            followUp:
              'One channel brings half of the sign-ups and none of them pay. Do you switch it off?',
            skill: 'Metrics & KPIs',
            band: 'at',
            note: 'Went from the total to segments, with a clear funnel.',
          },
        ],
      },
    ],
  },

  interview: {
    heading: 'Set up the interview you are preparing for.',
    lede: 'Choose a role, a level, a length and an interviewer. Every interview has the same four stages and runs on a clock, so you practice the pace as well as the answers.',
    role: 'Role',
    level: 'Level',
    length: 'Length',
    interviewer: 'Interviewer',
    minutes: '{n} min',
    plan: {
      heading: 'Your interview',
      stages: [
        { title: 'Warm-up', body: 'An easy opening question' },
        { title: 'Technical', body: 'Questions on your role and stack' },
        { title: 'Deep dive', body: 'Follow-ups that go further into your answers' },
        { title: 'Wrap-up', body: 'Your questions to the interviewer' },
      ],
      firstAnswer: 'first answer',
      until: 'to minute {n}',
      last: 'last {n} minutes',
      topics: 'Topics',
      atLeast: 'at least {n}',
      hints: 'Hints',
      upToThree: 'up to 3',
      stack: 'Starts with',
      language: 'Language',
      languages: 'English, German, Spanish, Russian or Polish',
      qaLanguages: 'English or Russian',
    },
    submit: 'Set it up in the app',
    account:
      'You need a free account. In the app you can change the technologies and choose to answer out loud.',
    tailored: {
      heading: 'Preparing for one particular job?',
      items: [
        {
          title: 'Start from your résumé',
          body: 'Upload a PDF or paste the text. Mentarika picks the track and the level from your experience, and builds a custom interview when your role is not on the list. Contact details are removed before it is read; neither the file nor its text is stored.',
        },
        {
          title: 'Start from the job posting',
          body: 'Paste a frontend or backend engineering posting. The interview follows its stack, its level and what it emphasizes. The posting is read once and never stored.',
        },
      ],
    },
  },

  report: {
    heading: 'A report that shows its evidence.',
    lede: 'Each skill is compared with the bar for your level, and each rating points to something you said. Where you said too little, the report says “not assessed” instead of guessing.',
    link: 'Open the full sample report',
    example: 'Example',
    title: 'Your report',
    duration: '{n} min',
    overall: 'Overall',
    summary: 'Good foundations. Concurrency is what holds you back.',
    competenciesTitle: 'By competency',
    competencies: [
      {
        name: 'Caching',
        score: '7.5',
        band: 'at',
        good: 'Separated the read path from the write path before choosing a cache.',
        improve: 'Say how stale a read may get.',
      },
      {
        name: 'API design',
        score: '6.0',
        band: 'close',
        good: 'Made the retry safe with an idempotency key.',
        improve: 'Name what the client sees when the second request arrives first.',
      },
      {
        name: 'Concurrency',
        score: '4.0',
        band: 'below',
        good: 'Named the race between clearing the cache and filling it again.',
        improve: 'Offer a fix beyond “add a lock”.',
      },
      {
        name: 'Testing',
        score: '–',
        band: 'none',
        good: 'The interview did not get to it.',
        improve: '',
      },
    ],
    improve: 'To improve',
    notesTitle: 'Interviewer’s notes',
    notes: [
      'You reason about caches like someone who has run one in production, and you explain your choices clearly.',
      'What keeps you below the bar for this level is concurrency: practice clearing a cache while writes keep coming.',
    ],
    reviewTitle: 'Answer review',
    review: {
      question:
        'A product page reads the same row thousands of times a second. How would you cache it?',
      answer:
        'I would put Redis in front of the database and cache the row by id with a TTL of a few minutes.',
      band: 'close',
      note: 'Chose a read-through cache, but did not say how long a price may stay out of date.',
      strongerTitle: 'A strong answer also says',
      stronger: [
        'how a write clears or updates the cached row;',
        'what happens when many requests miss the cache at once.',
      ],
      followUpTitle: 'Follow-up',
      followUp: 'And when the price changes?',
      followUpAnswer: 'The TTL takes care of it.',
      followUpBand: 'below',
      followUpNote: 'Relied on the TTL alone. Until it runs out, customers see the old price.',
      retryTitle: 'Answered again',
      retry:
        'Redis in front of the database. When the price changes, the writer deletes the cached row, so the next read fills it again.',
      retryBand: 'at',
    },
    planTitle: 'Practice next',
    plan: [
      {
        topic: 'Clearing a cache under concurrent writes',
        reason: 'The one topic below the bar for this level.',
        time: '3 h',
      },
      {
        topic: 'Idempotent requests and retries',
        reason: 'Close to the bar: the ordering of requests is missing.',
        time: '2 h',
      },
    ],
  },

  sampleReport: {
    metaTitle: 'Sample interview report – Mentarika',
    metaDescription:
      'See what you get after a Mentarika interview: a rating per skill with the evidence behind it, a review of every answer, and what to practice next.',
    title: 'What you get after an interview',
    lede: 'This is the report from a 24-minute backend interview at middle level. The person and the answers are made up. The parts are the ones you get after every interview.',
    guideTitle: 'How to read it',
    guide: [
      {
        title: 'The bar is the bar for your level',
        body: 'The same answer can be above the bar for a junior and close to it for a senior.',
      },
      {
        title: 'Every rating has a reason',
        body: 'It quotes or sums up what you said. A skill with too little evidence stays “not assessed”.',
      },
      {
        title: 'You can answer again',
        body: 'Each question can be answered a second time, and the new answer is compared with the same bar.',
      },
      {
        title: 'The next interview remembers',
        body: 'Weak areas from your last sessions shape what the interviewer asks next.',
      },
    ],
    ctaTitle: 'Get a report on your own answers',
  },

  assessment: {
    heading: 'Write the code. Hidden tests grade it.',
    lede: 'Coding is separate from the interview: one assessment, a real editor, and tests that stay on the server. Run the examples as often as you like. After you submit, the hidden tests decide, and a review explains how the code reads and how fast it is.',
    facts: [
      { label: 'Languages', value: 'JavaScript, TypeScript, Python, Java, Go, C++' },
      { label: 'Size', value: '1 to 5 problems' },
      { label: 'Timer', value: 'Kept by the server, when there is one' },
    ],
    englishNote: '',
    difficulty: 'Easy',
    language: 'Code language',
    examples: 'Examples',
    submitted: 'After you submit',
    input: 'Input',
    expected: 'Expected',
    received: 'Received',
    result: 'Result',
    passed: 'Passed',
    hiddenTests: 'Hidden tests',
    hiddenPassed: '{passed} of {total} passed',
    hiddenNote: 'You see how many passed, never the tests themselves.',
    score: 'Assessment score',
    outOf: '96 out of 100',
    parts: ['Code quality', 'Efficiency', 'Readability'],
    worksTitle: 'What works well',
    works: 'One pass over the array and no extra comparisons: O(n) time.',
    improveTitle: 'Worth improving',
    improve: 'Say in a comment or a test what an empty array returns.',
  },

  quickPractice: {
    heading: 'Ten questions, a few minutes.',
    lede: 'Quick practice is for the days without an interview: short exercises on 15 topics, with an explanation after every answer. What you got wrong comes back later. Here are three exercises from the app.',
    englishNote: '',
    answers: 'Choose an answer',
    correct: 'Correct.',
    wrong: 'Not quite. The answer is: {answer}',
  },

  progress: {
    heading: 'See whether you are getting better.',
    lede: 'Every report stays in your history, with your score trend and the weak areas that keep coming back. Daily challenges are picked from that history.',
    trend: 'Overall score, last eight interviews',
    trendSummary: 'From {first} to {last}',
    challengesTitle: 'Today’s challenges',
    challenges: [
      { title: 'Complete one interview', xp: '+30 XP', done: true },
      { title: 'Finish without hints', xp: '+50 XP', done: false },
      { title: 'Revisit concurrency', xp: '+80 XP', done: false },
    ],
    done: 'Done',
    points: [
      {
        title: 'Streaks and levels',
        body: 'Practice earns XP, from Intern to CTO. A streak freeze covers the odd missed day.',
      },
      {
        title: 'AI coach',
        body: 'Talk a report through with a coach that has read your interview.',
      },
    ],
  },

  why: {
    heading: 'Reading answers is not the same as giving them.',
    lede: 'An interview asks you to explain, gets specific about the weak part, and moves on whether you are ready or not.',
    topic: 'What happens',
    them: 'Question list or chatbot',
    us: 'Mentarika',
    rows: [
      {
        topic: 'Choosing the questions',
        them: 'You choose them, so you choose the easy ones',
        us: 'The interviewer chooses, for your role, stack and level',
      },
      {
        topic: 'After a vague answer',
        them: 'Nobody asks “why?”',
        us: 'A follow-up on what you just said',
      },
      {
        topic: 'Your code',
        them: 'Never run, so “looks right” counts as right',
        us: 'Run against tests you cannot see',
      },
      {
        topic: 'Afterwards',
        them: 'You grade yourself, and the next session starts from zero',
        us: 'A report with evidence, and weak areas that shape the next interview',
      },
    ],
  },

  teamsBand: {
    status: 'In development',
    heading: 'For engineering teams: the same interview for everyone.',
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

  pricing: {
    heading: 'Free to use. No card, no trial.',
    plan: 'Free',
    price: '$0',
    blurb: 'Everything you need to practice regularly.',
    limitsTitle: 'Every 30 days',
    limits: [
      { label: 'Text interviews', value: '5' },
      { label: 'Voice interviews', value: '3' },
      { label: 'Coding assessments', value: '3' },
      { label: 'AI coach sessions', value: '1' },
    ],
    includedTitle: 'Always included',
    included: [
      'The full report after every interview',
      'All roles, levels, technologies and interviewers',
      'Quick practice, daily challenges and achievements',
      'Your history and progress',
    ],
    foot: 'Limits renew every 30 days. Free is the only plan today.',
    proBlurb: 'For the weeks when you are interviewing for real.',
    enterpriseBlurb: 'For engineering teams and hiring.',
  },

  faq: {
    heading: 'Questions and answers',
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
      {
        q: 'What happens to my answers?',
        a: 'They are stored with your account, so you can open old reports, and they are deleted when you delete the account. Before an answer goes to the AI model, we remove email addresses, phone numbers and links. The provider does not train its models on it.',
      },
    ],
  },

  cta: {
    heading: 'Your next interview is coming. Practice before it does.',
    lede: 'Mentarika is free on the web. Sign up and run your first interview today.',
  },

  enterprise: {
    status: {
      label: 'In development',
      body: 'Mentarika for teams is in active testing and is not open yet. It will become available later, together with paid plans.',
      contact: 'Want to hear when it opens, or to talk about a pilot? Write to us:',
    },
    metaTitle: 'Mentarika for teams – technical interview practice and candidate screening',
    metaDescription:
      'Structured AI interview practice and coding assessments for engineering teams: company interviews on your stack, candidate assignments with consent, and a team report that never exposes individual transcripts.',
    hero: {
      title: 'Structured technical interviews for your whole team.',
      lede: 'Help engineers stay sharp and screen candidates the same way every time. Mentarika gives your organization company-specific interviews, coding assessments and reporting – with clear limits on what managers can see.',
      primary: 'Talk to us',
      secondary: 'Read: how teams use AI interview practice',
    },
    useCases: {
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
    teamReport: {
      title: 'Team report',
      period: 'Last 30 days',
      figures: [
        { label: 'Active members', value: '9 of 14' },
        { label: 'Interviews', value: '37' },
        { label: 'Candidates finished', value: '6' },
      ],
      member: 'Member',
      interviews: 'Interviews',
      lastActive: 'Last active',
      members: [
        { name: 'Anna', interviews: '8', lastActive: 'today' },
        { name: 'Marek', interviews: '5', lastActive: 'yesterday' },
        { name: 'Lena', interviews: '3', lastActive: '4 days ago' },
      ],
      averages: 'Team skill averages',
      skills: [
        { label: 'Technical', value: '7.1' },
        { label: 'Problem solving', value: '6.9' },
        { label: 'Communication', value: '6.4' },
        { label: 'Edge cases', value: '5.9' },
      ],
      averagesNote: 'From nine people. With fewer than five, no average is shown.',
    },
    invitation: {
      from: 'Acme invites you to a mock interview',
      title: 'Senior frontend interview',
      until: 'Open for 7 days',
      seesTitle: 'What Acme will see',
      sees: [
        'The report on this interview: your scores, your strengths, what to improve and the written feedback.',
        'Not the transcript of the interview.',
        'Nothing of your other practice on Mentarika.',
      ],
      accept: 'I agree, continue',
      decline: 'Not now',
    },
    steps: {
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
      heading: 'Four roles, each with a clear job.',
      items: [
        {
          role: 'Owner',
          body: 'Everything, including managing other owners.',
        },
        {
          role: 'Admin',
          body: 'Members and invites, company interviews, candidate assignments and the team report.',
        },
        {
          role: 'Recruiter',
          body: 'Uses company interviews to send and manage candidate assignments.',
        },
        {
          role: 'Member',
          body: 'Practices, including your company interviews.',
        },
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
    form: {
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
      label: 'Compare',
      title: 'Pick the prep method you actually need.',
      lede: 'Comparisons for candidates deciding between solo drills, peer mocks, voice practice, AI tools and coaching.',
    },
    resources: {
      label: 'Reading paths',
      title: 'What to read, by what you are preparing for.',
      lede: 'Start here if you are comparing tools, practicing system design, working on behavioral answers, preparing for a senior or staff loop, or running interviews for a team.',
    },
    blog: {
      label: 'Blog',
      title: 'Guides to technical interview prep',
      lede: 'Practical guides, comparisons and product updates.',
      latest: 'From the blog',
      all: 'All posts',
      search: 'Search the posts',
      topics: 'Topic',
      allTopics: 'All topics',
      found: 'Posts found: {n}',
      nothing: 'No post matches. Try another word or topic.',
      minutes: '{n} min read',
      contents: 'On this page',
      relatedReading: 'Related reading',
      clusters: {
        compare: {
          title: 'Comparison pages',
          lede: 'For readers comparing interview-prep methods, formats, and tools.',
          cta: {
            title: 'Move from comparing prep tools to practicing under pressure.',
            body: 'If you need realistic interview practice rather than more reading, Mentarika is free on the web.',
            primaryLabel: 'Start free',
            secondaryLabel: 'Browse comparison pages',
          },
        },
        'system-design': {
          title: 'System design and technical rounds',
          lede: 'For candidates who need focused technical practice, not a random volume of questions.',
          cta: {
            title: 'Turn solo preparation into a technical conversation you can defend.',
            body: 'Mentarika is for candidates who need realistic follow-up questions, not just another set of prompts or solved examples.',
            primaryLabel: 'Start free',
            secondaryLabel: 'Browse all resources',
          },
        },
        behavioral: {
          title: 'Behavioral interviews and positioning',
          lede: 'For candidates who want to communicate more clearly, not just present stronger solutions.',
          cta: {
            title: 'Practice answers until they sound clear, not rehearsed.',
            body: 'A useful practice loop tests structure, ownership, and follow-up answers before the real interview.',
            primaryLabel: 'Start free',
            secondaryLabel: 'Browse resources',
          },
        },
        senior: {
          title: 'Senior and staff preparation',
          lede: 'For engineers preparing for interviews where judgment and impact matter most.',
          cta: {
            title: 'Prepare for judgment-heavy interviews, not just harder coding screens.',
            body: 'Mentarika helps make trade-offs, communication, and composure visible in practice, which matters in senior and staff interviews.',
            primaryLabel: 'Start free',
            secondaryLabel: 'Read more strategies',
          },
        },
        teams: {
          title: 'For engineering teams',
          lede: 'For engineering leaders and recruiters running interview practice or first-round screening across a team.',
          cta: {
            title: 'Consistent interview practice and screening, without surveillance.',
            body: 'In development: company interviews on your stack, candidate assignments with consent, and team reports based on aggregates – never individual transcripts.',
            primaryLabel: 'Talk to us',
            secondaryLabel: 'See Mentarika for teams',
          },
        },
      },
    },
  },

  stores: {
    ios: 'App Store',
    android: 'Google Play',
  },

  footer: {
    blurb: 'Technical interview practice and coding assessments for developers and teams.',
    product: 'Product',
    learn: 'Learn',
    company: 'Company',
    legal: 'Legal',
    assessments: 'Coding assessments',
    quickPractice: 'Quick practice',
    contact: 'Contact',
    privacy: 'Privacy policy',
    terms: 'Terms of service',
  },

  legal: {
    privacyTitle: 'Privacy Policy',
    termsTitle: 'Terms of Service',
    notice: 'The English version of this page is the authoritative one.',
    updated: 'Last updated',
  },

  notFound: {
    title: 'This page does not exist.',
    message: 'The address may be mistyped, or the page has moved.',
    back: 'Back to the home page',
  },
};

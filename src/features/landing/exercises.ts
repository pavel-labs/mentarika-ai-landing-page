// Three exercises from the app, word for word: they come from
// apps/backend/src/domain/quick-practice/foundation-bank.ts in the main repository.
// Exercises are written in English in every language of the app.
export const EXERCISES = [
  {
    topic: 'React',
    question:
      'Two setCount(count + 1) calls run in the same handler. Why may the result rise by only one?',
    options: [
      'React ignores every second update',
      'Numbers are mutable references',
      'Both use the same render snapshot',
    ],
    correct: 2,
    explanation:
      'Both expressions calculate the same next value. Functional updaters compose sequentially.',
  },
  {
    topic: 'Databases',
    question: 'Two requests both read a counter then write counter + 1. What is the risk?',
    options: ['A lost update', 'Automatic duplicate table creation', 'All reads become dirty reads'],
    correct: 0,
    explanation: 'Use an atomic increment, a suitable lock or an optimistic concurrency check.',
  },
  {
    topic: 'DevOps',
    question: 'A liveness probe checks the database. The database slows down. What happens?',
    options: [
      'Nothing, liveness probes ignore dependencies',
      'Healthy pods get restarted, making the outage worse',
      'Traffic moves to another database',
    ],
    correct: 1,
    explanation:
      'Liveness should check only the process itself; a shared dependency in it restarts everything at once.',
  },
] as const;

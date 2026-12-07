---
title: 'AI interview practice for engineering teams: what it can and can’t do'
date: 2026-09-28
locale: en
summary: 'Where interview practice breaks down inside companies, what an AI interviewer is good for, where a person still has to decide, and what to ask any vendor.'
---

Companies usually treat interview skill as something engineers bring with them. But it is a skill
like any other: it fades when you don't use it, and some people on a team have much more of it
than others. This article covers where interview practice breaks down in companies, what an AI
interviewer helps with, what it can't do and what to ask before buying one.

We build [Mentarika](/), so we mention it in places. We have tried to keep those parts factual.

## The problem: the skill fades, and good mock interviews are expensive

An engineer who last interviewed four years ago still knows how to build software. What they
have lost is the habit of explaining it on a clock, to a stranger, while being asked "why not the
other way?". That matters in two places:

- **Promotions and team changes.** Many companies hold technical conversations for these. People
  who haven't practiced explaining their work do worse than their knowledge deserves.
- **Hiring.** Interviewers are engineers too, and they rarely practice interviewing. Each one
  asks differently, so candidates get different interviews.

The usual fix is a mock interview with a senior engineer. It works, and it doesn't scale: an hour
of a senior engineer's time per person per topic adds up fast.

## Why the usual alternatives fall short

- **Question lists** build recognition, not recall. People feel ready because the questions look
  familiar, then can't give a clear answer out loud. Nobody asks a follow-up, so the vague parts
  never show.
- **Peer mocks** give real human judgment, but they are hard to schedule, easily turn into a
  friendly chat, and nobody runs five mocks on one topic to fix one habit. More in
  [peer mock interviews vs. AI](/blog/peer-mock-interviews-vs-ai/).
- **Take-home tasks** take hours, candidates dislike them, and feedback comes days later.
- **A general chatbot** gives questions, but no structure, no clock, no follow-up on your answer
  and no record of what went wrong last time.

## What an AI interviewer is good for

- **Being available.** Practice at 7 a.m. or between meetings, and repeat a topic until it's
  solid, without taking anyone's time.
- **Structure.** The interview has fixed parts and a real time limit, for a chosen role, level
  and stack.
- **Follow-ups.** The useful pressure in an interview is the second question. A good AI
  interviewer asks it, narrows the question when you stall and goes deeper when you're strong.
- **Feedback with evidence.** Each score should point to something the person said. Skills the
  interview didn't reach should be marked "not assessed", not guessed.

## What it can't do

- **It isn't a person.** It doesn't judge motivation or how someone works in a team. That stays
  with people.
- **It doesn't make hiring decisions.** At best it gives a person a consistent first signal. The
  decision and the responsibility stay with your team.
- **It's only as good as its scoring.** A score you can't trace back to an answer is noise.

## Keep conversation and code separate

Explaining a design and writing working code are different skills. If both happen in one chat,
you can't tell which one needs work, and a model that "reads" code is only guessing whether it
runs. A fair setup runs code against tests and keeps the conversation for reasoning.

## Practice without surveillance

People practice honestly when their mistakes stay private. They stop, or start gaming the tool,
once a manager can read every stumble. So the limits must be built into the product: a manager
sees whether the program is used and how the team is doing on average, not what one person said
in one interview.

## Questions to ask any vendor

1. Who can see what? Ask for the exact list for each role, and whether the server enforces it or
   the interface just hides it.
2. Can one company's user reach another company's data by changing an ID in a link?
3. Where are the AI provider keys kept? They should stay on the server.
4. What is the data used for? Reports and progress, or also advertising?
5. How are scores produced? From evidence you can see, or a single number from a model?
6. What happens when the AI fails? Is a broken report marked as broken?

## A two-week trial plan

1. Pick one goal: practice for your engineers, or a first interview for candidates. Not both.
2. Start with one team or one open role.
3. Set up one interview for the role and stack that matter most.
4. Measure what you can see: how many interviews people chose to do; whether candidates finished
   and whether your interviewers found the reports useful.
5. Ask people whether it helped. That predicts whether they'll keep using it.

## Where Mentarika is

For individuals, Mentarika is open and free on the web. The team version, with company interviews,
candidate invitations with consent and a team report built only from averages, is in testing and
not open yet. [See what it will include](/enterprise/) or write to us there if you want to hear
when it opens.

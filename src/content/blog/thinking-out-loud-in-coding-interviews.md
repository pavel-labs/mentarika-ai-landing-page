---
title: 'Thinking out loud in coding interviews without talking yourself into a corner'
date: 2026-09-02
locale: en
summary: 'The interviewer can only judge the reasoning they can hear. Here is what to say while you solve a problem, so it helps you instead of confusing everyone.'
---

Every interview guide tells you to think out loud. Almost none of them tell you what to say.

So people end up doing one of two things. They go quiet for eight minutes and come back with
half-written code nobody can follow. Or they describe every keystroke until the interviewer no
longer knows which idea is the real one.

Both cost you the same thing: the interviewer cannot tell whether you knew what you were doing.

## What the interviewer is really checking

Most technical interviewers are answering three questions:

- Did this person understand the problem before writing code?
- When they chose an approach, did they know why?
- When something broke, did they find the bug or guess?

You cannot see any of that in the final code. It only exists in what you said while you worked.
That is why talking out loud matters at all.

## Four steps to say out loud

You do not need a script. You need four checkpoints, in this order.

1. **Repeat the task and the limits.** One or two sentences: what comes in, what goes out, what
   you assume. "The array is sorted, numbers can repeat, I return indices, not values." Many
   wrong solutions get caught right here.
2. **Name the options, then choose.** Say the two approaches you see and why you pick one.
   "Brute force is quadratic. A hash map uses more memory but needs one pass. I'll use the map."
   Ten seconds, and the interviewer hears you weigh options.
3. **Say what you are doing, not what you are typing.** "Now I go through the array and check if
   the matching number is already in the map" is useful. "Now I write a for loop, i equals zero"
   is noise.
4. **Check it on a real example.** Run one small input through the code by hand, out loud,
   including the edge case you named in step 1.

The rule is simple: talk about decisions, not keystrokes.

## When you are stuck, say exactly where

Silence looks like panic. So does vague muttering. What helps is saying precisely where the
problem is.

Compare "hmm, I'm not sure this works" with "I think the bug is where the window shrinks: it
drops the last valid element, so I want to check whether the condition should include the
edge".

In both cases you are stuck. But the second shows you can find where a bug lives, and it makes
it easy for the interviewer to give you a hint. Stuck and specific is much better than stuck and
silent.

## The trap: talking yourself out of a correct answer

There is also the opposite problem. Some people talk so nervously that they drop a working
approach the moment the interviewer's face does not react.

Two rules help:

- Once you choose an approach in step 2, finish it before switching. If you want to change, say
  why first: "this is getting complicated because of duplicates, so I want to reconsider." A
  change you explain is judged very differently from one you make in silence.
- Treat the interviewer's silence as neutral. Usually they are just taking notes.

## How to practice

You cannot practice this by reading solutions. You have to say it while someone listens and
interrupts, because the hard part is keeping the structure while you are being asked questions.

That is what Mentarika is for: an interviewer that keeps asking the next question, notices when
you skipped step 1 and tells you afterwards where your explanation stopped making sense. For the
code itself there are separate coding assessments with hidden tests.
[Try it free](https://app.mentarika.app).

---
title: 'Interview practice beyond coding: QA, DevOps, analysts and product managers'
date: 2026-10-28
locale: en
summary: 'What each of six roles is asked in interviews, one practice scenario per role and a 20-minute routine that works for all of them.'
---

Most interview advice is written for software engineers. But QA engineers, DevOps engineers,
analysts and product managers go through the same kind of interview: a question, then a follow-up
on what you said, then another one when your answer gets vague.

This guide gives you one practice scenario per role and a short routine that works for any of
them. Use made-up data. Never paste real company or customer information into practice.

## The routine: 20 minutes

1. **2 minutes:** pick one scenario and say what a good answer must contain.
2. **10 minutes:** answer out loud. Say your assumptions. Let someone, or an AI interviewer, ask
   follow-ups.
3. **5 minutes:** compare the feedback with what you actually said.
4. **3 minutes:** rewrite one weak answer and choose the next scenario.

Run the same scenario twice and change one condition the second time, so you have to think again
instead of repeating yourself.

## Software engineer: a design that changes under you

An order API receives duplicate requests when the network retries. How do you stop duplicate
orders? Where do you store the idempotency key? What happens if the server crashes between saving
the order and answering?

Then raise the load or add a requirement and check whether your answer still holds. More:
[practicing system design alone](/blog/how-to-practice-system-design-alone).

## QA engineer: from a symptom to tests

The payment succeeds, but the order stays "pending". Name the riskiest cases, what evidence you
would collect and a short bug report. Say which check you would run first before release. The
full scenario is in the [30-minute QA plan](/blog/qa-interview-practice-plan).

## DevOps engineer: a deploy that broke production

After a release, error rates double, and the previous version is three deploys back. What do you
check first: the deploy log, the metrics, the config diff? When do you roll back instead of
fixing forward? What do you change in the pipeline so it doesn't happen again?

A good answer separates stopping the damage from finding the cause.

## Business analyst: a vague request

A manager asks for "a report on late invoices". Which questions do you ask before writing
anything? Who uses the report, what counts as "late", what decision will it support? Then write
one user story with acceptance criteria someone could test.

## Data analyst: a metric that moved

Weekly sign-ups fell 15%. Before explaining why, check that the drop is real: did tracking
change, is it one platform or all of them, is the week comparable? Then say which cuts of the
data you would look at and which SQL query you would write first.

## Product manager: choosing what to build

You have three requests: a feature the biggest customer wants, a fix for a bug that annoys many
users and an idea that might grow sign-ups. Pick one and defend it. Say what metric would tell you
it worked and what you would deliberately not build.

## Check the feedback, not just the score

A score without evidence teaches you nothing. Good feedback points at a specific sentence you
said and explains what was missing. AI feedback can also be wrong, so check facts and numbers
yourself, and ask a colleague to listen to one attempt now and then.

## Practice it in Mentarika

Mentarika runs interviews for all six roles: software engineer (frontend, backend, algorithms),
QA, DevOps, business analyst, data analyst and product manager, at junior, middle or senior level.
The interviewer asks follow-ups on your answers, and the report quotes them.
[Start free](https://app.mentarika.app).

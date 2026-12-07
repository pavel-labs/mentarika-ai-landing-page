---
title: 'QA interview practice: a 30-minute plan'
date: 2026-10-27
locale: en
summary: 'One realistic bug, six short steps: clarify the risk, design a few tests, investigate, report the defect, pick what to automate and review yourself.'
---

QA interviews rarely ask you to recite definitions. They give you a broken feature and watch what
you do with it: what you ask, what you test first, how you look for the cause and how you explain
it to the team.

Here is a 30-minute plan you can run alone, with a friend or in Mentarika. Use one made-up bug the
whole time:

> A shop added discount codes. Sometimes the customer sees "payment successful", but the order
> stays "pending".

## Minutes 0–4: ask questions first

Ask only questions that change what you would test. Can two codes be combined? When is stock
reserved? Can the payment provider send its confirmation twice? What does "pending" mean to the
customer, to support and to the warehouse?

Then say two or three assumptions out loud. For example: a discount never makes the total
negative, and a paid order is never charged twice. Say which failures cost money or leave a
customer without their order. Those are the ones you test first.

## Minutes 4–11: write a few test cases

Pick cases that catch different kinds of failure:

- a valid code on an eligible basket: the receipt shows the same total;
- an expired code: it fails and the basket and amount stay the same;
- two people use the last redemption of a limited code at the same moment;
- the payment succeeds, but the confirmation comes late or twice.

Each case needs a starting state, an action and a result you can see. "Test the API" is not a
case. "Send the same payment confirmation twice and check the order changes state only once" is.

Then choose: if you had ten minutes before release, which case would you run first, and why?

## Minutes 11–18: find the cause

"Paid but pending" is a symptom. List what could cause it:

- the provider accepted the payment, but its confirmation never arrived;
- the confirmation arrived, but the signature check rejected it;
- the order update failed;
- the customer's screen shows old data.

Say what you would check, in order: the status at the provider, the response to its
confirmation, the order state, what the customer sees. For each check, say what result would rule
a cause out. Keep "what I know" and "what I still need to check" apart.

Use made-up data. Never paste real customer details, tokens or payment data into practice.

## Minutes 18–23: report the bug

Give a short bug report out loud: what is broken, where, the preconditions, the shortest steps,
expected and actual result, and your evidence. Severity is how badly it hurts customers; priority
is how soon it must be fixed. They can differ.

End with a handoff: can you reproduce it, is there a workaround, what is still unknown. Don't name
a root cause before the evidence supports it.

## Minutes 23–27: decide what to automate

Pick one check worth keeping and say where it belongs. The duplicate confirmation fits an API or
integration test. A small UI test can check what the customer sees. Say what test data it uses,
how it knows it passed and how it cleans up.

If a UI test is flaky, look for the reason before adding retries: timing, shared data, fragile
selectors.

## Minutes 27–30: review and repeat

Ask yourself five questions:

1. Did I clear up what was unclear?
2. Did I test the riskiest things first?
3. Could someone see whether each test passed?
4. Did I look for the cause with evidence, not guesses?
5. Could a developer act on my bug report?

Then redo your weakest answer once, with one improvement.

What changes with level: a junior shows clear cases and reproducible reports. A middle engineer
also connects services, test layers and investigation. A senior defends release trade-offs, the
risk that remains and how the team will watch it.

## Practice it with an interviewer

QA engineer is one of the roles in Mentarika. The interview covers test design, API testing, bug
investigation, automation and quality strategy, asks follow-ups on your answers and ends with a
report. [Start free](https://app.mentarika.app).

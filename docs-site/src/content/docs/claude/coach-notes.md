---
title: Coach notes
description: The notebook Claude keeps about your training between conversations.
spec: Athletes and coach notes
---

<p class="lede">Claude keeps a notebook per athlete, so it remembers between conversations what matters, and forgets what no longer does.</p>

It holds current complaints, your usual work week, standing agreements, decisions from block reviews, exercise preferences and a journal. You don't fill in anything in the app: Claude writes it from your conversations, for example when you ask it to review today's session or look back on the week.

- Claude writes it with the Claude Desktop extension into `Coach/coach-notes.json` of the exchange folder. Entries are as long as they need to be; the app shows long ones shortened, with **More**.
- The **journal** holds dated notes in Claude's own words: how a session or a week went, how you felt, a pain level, a missed or moved session and why.
- A decision can also set a limit Claude's tools check for it: the most watts for a ride workout, or the most kg or RPE for an exercise. Claude then sees every session and every plan that goes over it, instead of having to remember the decision.
- The app only reads it and shows it as **Coach notes** on the Plan tab, and on a coached athlete's screen. Entries Claude changed since you last looked are marked **Changed**. A decision that changes the running plan but isn't in it yet is marked **Not in plan yet** and listed first, until Claude saves the plan that carries it.

## Old notes stop counting

So that a complaint you no longer have doesn't make the planning careful for months, entries run out by themselves:

- Every open complaint has a day to ask about it again, four weeks after it was last talked about unless Claude picks another (at most eight weeks ahead). From that day on it is marked **Check due**: Claude asks how it is before planning around it. Four weeks later, unconfirmed, it no longer counts and moves to the past issues.
- A resolved complaint stays visible for four weeks, then only in the history. It stays in the notebook, so the history is there if it comes back.
- An agreement or a decision can have an end day, for example the end of a block. After it, it is marked **Ended** and no longer counts.
- Claude sees the journal of the last eight weeks; older entries on request.

The notebook isn't part of the app's backup. It already lives in the folder you picked.

---
title: Coach notes
description: The notebook Claude keeps about your training between conversations.
spec: Athletes and coach notes
---

<p class="lede">Claude keeps a small notebook per athlete, so it remembers between conversations what matters.</p>

It holds current complaints, your usual work week, standing agreements, decisions from block reviews and exercise preferences. Each entry is one short line.

- Claude writes it with the Claude Desktop extension into `Coach/coach-notes.json` of the exchange folder.
- The app only reads it and shows it as **Coach notes** on the Plan tab, and on a coached athlete's screen. Entries Claude changed since you last looked are marked **Changed**. A decision that changes the running plan but isn't in it yet is marked **Not in plan yet** and listed first, until Claude saves the plan that carries it.
- A resolved complaint stays in the notebook, so the history is there if it comes back.

The notebook isn't part of the app's backup. It already lives in the folder you picked.

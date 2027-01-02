---
title: What Claude can send back
description: New blocks, week plans, revisions of an open block, past training, logged sheets and focus.
spec: Claude exchange - block plans
---

<p class="lede">Every plan file says what kind it is. The app checks it as a whole: either everything fits, or nothing changes.</p>

| Kind | What it does | What it never touches |
| --- | --- | --- |
| Block | Creates a new, fully planned block, or replaces one that hasn't begun | Logged training |
| Week | Moves days of the running block and sets their notes and start times | Exercises and sets |
| Revision | Changes the open days of a block that is running or hasn't begun, adds or removes days and weeks | Trained days |
| History | Adds past training as closed blocks, for example from old spreadsheets | The current blocks |
| Log | Fills in the sets of a hand-filled weekly sheet Claude read from a photo | Days that already have sets |
| Focus | Sets your focus per main lift and the bike, shown in Progress | Plans |

Block and week plans and revisions can give a session a start time, such as 18:30. The app shows it on Today and in the plan, and **Add to Calendar** puts the session at that time instead of the time you chose. Entries already in your calendar keep their time.

A revision may also set a new block 1RM for a main lift, for example when the running estimate shows that a deliberately low start 1RM can go up. The preview shows each one old → new, and warns when it moves by 10 % or more. Only the open days plan with the new value; trained days keep theirs.

Block and week plans and revisions may also adjust the 1RM factors of variations and, for any lifting exercise, its systemic load and muscle shares. These values never change on their own: Claude suggests them with a reason, and the preview lists every change, old and new, before you confirm.

In a block plan or a revision, Claude may write lighter rows before the work sets of an exercise without an RPE, with their weight in kg. In the session such a row starts without an RPE and is logged without one unless you pick one, and it doesn't count as a set before the work sets.

The exact format is in [File formats](/capybara-web/docs/reference/file-formats/).

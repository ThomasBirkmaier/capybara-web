---
title: Your running 1RM
description: How the app estimates your 1RM from everyday sets, without max tests.
spec: 1RM and learning the athlete
---

<p class="lede">You don't need to test your max. The app estimates each main lift's 1RM from the sets you train anyway.</p>

## Which sets count

Every set gives an estimated 1RM from its weight, reps and RPE, through the [RPE table](/capybara-web/docs/numbers/loads/). Only sets of 1 to 8 reps at RPE 7 to 10 count as reliable. Precise sets count more than vague ones.

A set logged as **< 6** never touches your 1RM. A set at RPE 6 or 6.5 gives only a vague hint, and the running estimate leaves it out when it reads more than 10 % below a well-supported estimate: such a set was simply too easy to say anything. Example: with a 1RM of 100 kg, 3 × 20 kg logged at RPE 6 doesn't pull the estimate down.

## The estimate

From the reliable sets, the app keeps a running estimate per main lift, with a band that shows how sure it is. The estimate stays plausible through a pause, a deload week or a lighter block.

## A new 1RM

The app proposes a new 1RM only when the sets clearly say so:

- the estimate is clearly above or below your working 1RM,
- at least three recent training days carry it,
- and the last two days agree.

Take it over, and it holds from that day on. The running block plans its open days with it; the days already trained keep the 1RM they were trained with.

## Records

Once the estimate rests on three training days in four weeks, a set counts as a record only when it lies above the estimate's upper edge. Small ups and downs don't set off false alarms.

## A block's 1RMs

A block freezes the 1RMs valid at its start and plans with them, unless you take over a new one during the block. Until you log something in it, it follows a 1RM you enter, correct or delete. A value that a plan from Claude set for the block stays.

A block's 1RM changes during the block only when you take over an estimate or confirm a revision from Claude that sets one. Only the open days plan with the new value. Each day you have already trained, skipped or started keeps the 1RM it planned with, so its planned weights and its statistics stay as they were.

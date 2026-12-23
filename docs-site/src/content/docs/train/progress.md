---
title: Review your progress
description: 1RM trends, blocks, training time, training load and focus.
spec: Progress and statistics
---

<p class="lede">The Progress tab shows where you stand. A block's page shows how it went.</p>

Every chart over days, sessions or a ride can be read exactly: touch and hold it, then move your finger. A thin line marks the nearest point and a small box shows its date and values. Lift the finger and it is gone; a quick swipe still scrolls the page. On a chart over days or sessions, the value axis spans at least a tenth of the largest value, so a small change looks small.

## Progress tab

- **Last 6 weeks**: each main lift's running 1RM estimate (**e1RM**) and the bike's running FTP estimate (**eFTP**), now against six weeks ago. One counts as rising or falling only when it moved by at least 2 % and more than its own spread, else it reads **steady**. The bike is judged from the FTP estimate from your heart rate, over all rides, imported ones too. Each row opens one page: a lift's page has its history with a calm trend line, its **Working 1RM** entries to add, correct or delete, and its variations' factors; the bike's page has everything on one page: the power curve as a radar and as a line for one week, month or year, then your power profile with today's FTP, MAP, LTHR and maximum heart rate and how they moved, with a ≈ before a value estimated from your rides. This is the one place to enter and change your power profile: **Enter values** before you have any, then the pencil beside **Today**. Its **History** lists your earlier values and adds ones you knew before. Tap a spoke of the radar for its share of your best. Hold a finger on the line to read a duration: this period's watts with their share of your best, your best with its day, and the period before.
- **Where you stand**: once you set a [focus](/capybara-web/docs/numbers/focus/) with Claude, it takes the place of **Last 6 weeks**.
- **History** › **Exercises**: your exercises in one list. **Trained** lists your main lifts and every exercise you have logged; **All** your whole library, with filters by muscle group. A search looks through the whole library, and **Create** adds an exercise it doesn't find. The **+** at the top adds a new exercise or, with **Track another exercise**, gives another lift its own 1RM. Tap an exercise for its page (a main lift opens the same page as above); the pencil there edits it. Touch and hold an exercise you added to delete it; past blocks keep its name. Built-in exercises can be edited but not deleted.
- **Load**: [training load](/capybara-web/docs/numbers/training-load/) across lifting and riding, with fitness, fatigue and form.
- **Training time** per week, month and year, split by strength and rides and by easy, middle and hard.
- **Running block**: the block's weeks, from the first to the deload, with one dot per strength session and ride (filled when done, a ring when open, grey when skipped) and the current week framed. Below it, how much harder or easier than planned your sets felt each week: the mean of logged minus planned RPE, one line for the main lifts with their variations and one for accessories. Then the sessions done and the sets with full reps. **Block statistics** opens the block's page.

## A block at a glance

Open the running block from the Progress tab, or **Block review** in the ••• menu of an earlier block, and you see one page: when the block ran, its weeks and its planned sessions a week, then four tiles. Each tile shows one figure that holds for any block, however many lifts or training days a week it has. Tap a tile for the list behind it.

| Tile | Shows | Behind it |
| --- | --- | --- |
| Done | Sessions done out of all, one square per session and week | Each week's sessions, the skipped ones, the share of planned sets done, sets with full reps, extra work, and the rides. Tap a week to open the block's sessions on the Plan tab |
| Stronger | How many exercises got stronger, main lifts with their variations apart from accessories | Each exercise from the first to the last session, largest change first, then the block's bests, what the deload did and the bike's threshold and efficiency |
| Effort vs. plan | How much harder or easier than planned your sets felt: logged minus planned RPE, the mean over every rated set, again for the two groups apart | The difference week by week and per exercise |
| Load | The systemic load per training week | What tired you, week by week and per muscle |

A main lift or a variation compares its running 1RM estimate after its first and its last session in the block. Without rated sets it falls back to the top set, as accessories do: an estimated 1RM from the weight and reps of the first and the last top set outside deload weeks (so 20 kg × 12 → 25 kg × 6 is no loss), the most reps for bodyweight exercises and the longest hold for timed ones. An exercise counts as stronger or weaker from a change of 2 %, the same threshold as the trends of the Progress tab. An RPE half a point or more above the plan shows in yellow.

Tap an exercise in a list for its charts: **Block** shows the block's plan against what you did, **All time** its whole history.

**Load** gives the block's systemic load per training week (deload weeks left out). A bar splits it into the three exercises that caused most of it and the rest. Behind it are each week's load, stacked by those exercises with the planned load marked, and the hard sets of every muscle group. A hard set counts fully for the muscles the exercise trains directly and half for its other muscles with a share of at least 15 %. A hard set's systemic load is the exercise's value, from 0.05 for a lateral raise to 1.0 for a squat, weighted by the set's RPE: 0.5 at RPE 7 up to 1.0 from RPE 9.5. It is the same weekly figure Claude reads. Touch and hold a week's column to read its load per exercise, done and planned, or a dot on the muscle strip to see which muscles sit there; the ⓘ beside **Per week** explains the figure. To hold one block against another, see [Blocks compared](/capybara-web/docs/numbers/training-load/#the-load-page) on the Load page.

When a block ends, the same page opens as its review, with **Repeat block** below.

In the list of earlier blocks, each block shows only its name and a small ring of how it went: strength sessions trained, rides trained, sessions missed (yellow) and sessions skipped (grey), each as long as its count. Days a block never reached before it ended stay empty. Open a block for the details.

An earlier block lists what each session achieved: the lead lift's top set, its estimated 1RM and the change since last time, and a ride's time and average power. A tag appears only where something stands out: a best of a main lift, planned sets left out, sets short of their reps, or an RPE half a point or more above the plan. A session without a tag went as planned.

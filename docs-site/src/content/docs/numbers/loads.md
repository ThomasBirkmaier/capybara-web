---
title: Loads from 1RM and RPE
description: How a set's weight follows from your 1RM, the planned reps and the target RPE.
spec: Calculation rules
---

<p class="lede">For main lifts and variations you plan reps and an RPE, not a weight. The app works the weight out.</p>

## The RPE table

RPE says how hard a set was: RPE 10 is the last rep you could do, RPE 8 leaves two in the tank. So a set sits at *reps + (10 − RPE)*, the reps you could have done to failure. The table turns that into a share of your 1RM:

| Reps to failure | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| % of 1RM | 100 | 95.5 | 92.2 | 89.2 | 86.3 | 83.7 | 81.1 | 78.6 | 76.2 | 73.9 |

A planned RPE lies between 6 and 10, and half steps lie halfway between their neighbours.

## Example

Alex's squat 1RM is 140 kg. The plan says 5 reps at RPE 8, which is 7 reps to failure: 81.1 %.

140 kg × 0.811 = 113.5 kg. The app suggests a range around it, rounded to Alex's weight step.

## Later sets at the same RPE

An RPE 8 in the fifth set is a lighter weight than an RPE 8 in the first: the sets before have tired you. So every set with a target RPE counts the sets of the same exercise before it that day, and each one carries about 2 % less. In the example, 3 × 5 at RPE 8 becomes about 113.5, 111 and 109 kg. Ramp-up sets without an RPE don't count.

Want the same weight in every set? Plan the RPE rising, by about half a point per set. Once a lift has enough sets rated one by one, the app learns your own value (see [Load curve](/capybara-web/docs/numbers/load-curve/)).

## Variations

A variation such as Pause Squat has a 1RM factor. Its 1RM is the main lift's 1RM times the factor, and its weights follow from the table like a main lift's. The app [learns the factor](/capybara-web/docs/numbers/load-curve/) from your sets.

## When the sets feel off

After every logged set of a main lift or variation, the app compares it with how it was planned. When the sets so far were clearly harder or easier, it suggests a lighter or heavier weight for the open sets. One weak set moves the weight by at most one step, often by none, so a set lost to technique doesn't force a big drop; a second set that says the same moves it further. It only changes the sets if you take the suggestion, and **No** ends the hints for that exercise.

---
title: Load curve and factors
description: How the app learns your own RPE curve and your variations' factors.
spec: 1RM and learning the athlete
---

<p class="lede">The general RPE table fits most people roughly. Over time the app learns how it fits you.</p>

## Your load curve

Some athletes manage more reps at a given share of their 1RM than the table says, some fewer. Once a main lift has 20 measured training days, the app bends the table to what you really do. A single at RPE 10 stays at your 1RM.

The curve also learns how much lighter each later set is at the same reps and RPE: 2 % per set until it knows better, and never more than 6 %. It learns this only from days you logged set by set in the app; an imported record often holds one RPE for a whole row of sets and says nothing about it.

All loads and estimates of that lift then go through your own curve. Which curve a lift uses, and how far yours bends, is behind the ⓘ of its **Estimated 1RM** chart.

## Variation factors

A variation's 1RM is the main lift's 1RM times its factor. The app learns the factor from the variation's reliable sets against the main lift's estimate on the same day.

It proposes the learned factor after six measured days, and only when it differs from the entered one by more than 3 % and more than its own spread. Claude sees the learned factors too and can adjust them in a plan.

---
title: How it's checked
description: Tests, the specification, simulated sessions and rides, and the second calculator.
---

<p class="lede">Every change is built, tested and linted before it lands. Most checks run on the domain package, without a simulator.</p>

## Tests

About 2,300 tests in Swift Testing, nearly all in the domain package. Beside the usual unit tests there are a few larger ones:

| Check | What it does |
| --- | --- |
| Session walk | Plays short sequences of actions (log, edit, reopen, delete, skip, finish, leave the screen, the app being ended mid-session, rides) through the code the app runs, and after each step checks that no logged set or stopwatch time was lost, doubled or invented. |
| A year in fast motion | An invented athlete trains for a year through the package's real code: plans blocks on every path the app offers, logs sets and rides, moves days, imports activities, and backs up and restores the store every week. Only the clock and the dice are simulated, from a fixed seed, so a failing week can be replayed. |
| Virtual trainer rides | Rides whole rides on a simulated smart trainer, including pauses, dropped connections and another app taking control. |
| Assumption checks | Invented athletes with a known true 1RM or threshold and honestly noisy ratings train through a pause, a deload and a new start. The estimates must stay close to the truth, move calmly and not call a trend in noise. |
| Mutation testing | Plants small deliberate bugs in the package and counts the ones no test notices. |

Run them with `swift test` in `Packages/CapybaraTraining`; see [Build from source](/capybara-web/docs/build/).

## The specification

The [specification](/capybara-web/docs/spec/) lists what the app shall do. Each acceptance criterion names its test by a reference in the test's function name, and the published specification shows whether those tests passed in the latest run.

## The second calculator

`tools/recalc/` is a small Python program that knows nothing but the written [calculation rules](/capybara-web/docs/reference/calculation-rules/). It recalculates an export and compares. When the app and the rules disagree, one of them is wrong, and the rule change comes with a change to both.

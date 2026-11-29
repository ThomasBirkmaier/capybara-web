---
title: Calculation rules
description: Every derived figure, with its rule, and a second calculator that checks them.
spec: Calculation rules
---

<p class="lede">Every number the app works out follows a written rule. A second, independent calculator checks them.</p>

- **The rules**: [`docs/interchange/rechenregeln.md`](https://github.com/ThomasBirkmaier/capybara/blob/main/docs/interchange/rechenregeln.md) describes each figure in the export, from the RPE table to the training load and the power profile. Each rule also says what it assumes and what happens when that doesn't hold. The document is in German.
- **The second calculator**: [`tools/recalc/`](https://github.com/ThomasBirkmaier/capybara/blob/main/tools/recalc) is a small Python program that knows only the documents, not the app's code. It recalculates an export and reports where the app's figures differ.

The pages under *How the numbers work* explain the main rules in plain words:

- [Loads from 1RM and RPE](/capybara-web/docs/numbers/loads/)
- [Your running 1RM](/capybara-web/docs/numbers/one-rep-max/)
- [Load curve and factors](/capybara-web/docs/numbers/load-curve/)
- [Training load](/capybara-web/docs/numbers/training-load/)
- [FTP, MAP and LTHR](/capybara-web/docs/numbers/power-profile/)
- [Focus](/capybara-web/docs/numbers/focus/)

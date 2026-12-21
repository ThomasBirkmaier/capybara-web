---
title: File formats
description: The export, plan, coach notes and backup formats, documented in the repository.
---

<p class="lede">Every file that leaves or enters the app has a documented format. The full descriptions live next to the code.</p>

| Format | File | What it is | Description |
| --- | --- | --- | --- |
| `capybara.export` v2 | `Export/capybara-context.json`, `capybara-history.json` | Your training, for Claude | [export-v2.md](https://github.com/ThomasBirkmaier/capybara/blob/main/docs/interchange/export-v2.md) |
| `capybara.plan` v1 | `*.capyplan` | A plan from Claude | [plan-v1.md](https://github.com/ThomasBirkmaier/capybara/blob/main/docs/interchange/plan-v1.md) |
| `capybara.notes` v2 | `Coach/coach-notes.json` | The coach notebook with its journal (v1 still reads) | [notes-v1.md](https://github.com/ThomasBirkmaier/capybara/blob/main/docs/interchange/notes-v1.md) |
| `capybara.backup` v1 | `*.capybackup` | A complete backup | [backup-v1.md](https://github.com/ThomasBirkmaier/capybara/blob/main/docs/interchange/backup-v1.md) |

How every derived number in the export is calculated is in [Calculation rules](/capybara-web/docs/reference/calculation-rules/).

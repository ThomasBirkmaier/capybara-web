---
title: Set up the folder
description: Pick the exchange folder the app exports into and reads plans from.
spec: Claude exchange - export
---

<p class="lede">Pick one folder that both the iPhone and Claude can reach. iCloud Drive works well.</p>

1. Open Settings › **Claude exchange**, or tap **Plan a block with Claude** on the **Plan** tab.
2. Choose the folder, for example a new folder `Capybara-Claude` in iCloud Drive.
3. Tap **Export now** once. From then on the app keeps the export up to date.

The app keeps the folder tidy by itself:

| Folder | Contents |
| --- | --- |
| `Export/` | Your training, written by the app |
| `Plans/` | Where Claude puts finished plans |
| `Plans/Imported/` | Plans you took over |
| `Plans/Rejected/` | Plans with errors, each with a list of what is wrong |
| `Athletes/<name>/` | The same for every athlete you coach |
| `Coach/` | The coach notebook Claude keeps |
| `FIT/` | Copies of the rides you sent to Strava, for four weeks |
| `Claude Desktop/` | The Capybara extension for Claude Desktop |

The app looks for a new plan when it comes to the foreground, when you open Settings › Claude exchange and when you pull down on Today. It never does so during a session.

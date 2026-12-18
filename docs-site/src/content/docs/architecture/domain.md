---
title: The domain package
description: What CapybaraTraining holds, folder by folder, and how the app calls it.
---

<p class="lede"><code>CapybaraTraining</code> holds everything that can be tested without a screen. The app links only this package, and new logic goes here.</p>

## Folders

| Folder | What it holds |
| --- | --- |
| `Models` | The ten SwiftData models: athlete profile, block, cycle, day, planned exercise, logged set, exercise, category, 1RM snapshot, imported activity |
| `Persistence` | The one model container, saving with logged failures, the fallback when a store can't be opened |
| `Domain` | Small value types the rest builds on: set targets and loads, progression, deload, units, day status |
| `Strength` | Block planning and repeating, the exercise catalog, 1RM estimates and history, the personal load curve, block review and progress |
| `Cycling` | Ride templates and library, power curve and profile, thresholds, training zones, ride analysis and trends |
| `Load` | Training load and training time across strength and the bike |
| `Focus` | The athlete's focus per main lift and the bike, and how a plan stands against it |
| `Session` | The training session: logging sets, the shared stopwatch, rest timer, drafts, the coordinators the screens call |
| `Sensors` | Parsing Bluetooth measurements, combining them per metric, recording a ride, steering the trainer, a virtual trainer |
| `Activities` | Reading FIT, TCX and GPX files and archives, matching them to rides already recorded |
| `GarminEdge` | Fetching rides from a paired Garmin Edge over Bluetooth |
| `Interchange` | The Claude exchange: export, every plan kind with its validator and importer, coach notes, the folder layout |
| `Backup` | Building, checking and restoring the complete backup |
| `FitExport` | Encoding rides and strength sessions as FIT files |
| `Support` | Presentation helpers the screens share: formatting, export pages, calendar events, card layout |

Beside it, the package ships the small library `CapybaraDesignTokens`: the five color schemes with their roles and tested contrast, and the little the Lock Screen extension needs. The app and the extension share it; the extension never links the training package.

## How the app calls it

A screen keeps only what is its own: dialogs, navigation and view state. For everything else it passes its query results and model context to a package type, which decides and writes. Logging a set, for example, goes to `SessionLogStore`, which also detects a new 1RM record and saves.

Types that decide take the current time as a parameter. A test can then play a whole week, or a whole year, in a few milliseconds and always the same way.

The package builds with the main actor as default isolation. Pure calculations are marked `nonisolated`, so they run anywhere and need no setup in a test.

## Good places to start

The exercise catalog (`Strength/ExerciseCatalog*`) and the ride templates are plain data. They are the easiest places to adapt the app to your own training. The [specification](/capybara-web/docs/spec/) shows what each part promises, with the tests that check it.

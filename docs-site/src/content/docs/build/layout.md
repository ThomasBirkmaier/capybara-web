---
title: How the code is laid out
description: The app shell, the domain package and the Claude Desktop extension.
---

<p class="lede">The app is a thin SwiftUI shell around one Swift package that holds everything that can be tested.</p>

| Path | Contents |
| --- | --- |
| `CapybaraIOS/` | The SwiftUI app, grouped by tab and feature |
| `Packages/CapybaraTraining/` | The whole domain: data models, calculation engines, exercise catalog, session logic and their tests. The app links only this. |
| `Packages/CapybaraMCP/` | The optional extension for Claude Desktop. It reads the exchange folder and checks plans with the domain's own validators. |
| `docs/interchange/` | File formats and calculation rules |
| `tools/recalc/` | A second calculator in Python that knows only the documents and recalculates an export |

## Rules worth knowing

- New logic goes into `CapybaraTraining` as plain, testable code. Views stay thin.
- The store holds real training history and has no schema migrator. Every stored property has a default or is optional, and is never renamed without keeping its old name.
- Data leaves the phone only when the athlete asks for it. Any new way out is a product decision.

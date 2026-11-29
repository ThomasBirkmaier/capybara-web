---
title: How planning with Claude works
description: Claude plans with you through a folder, outside the app. The app checks the plan before anything changes.
spec: Claude exchange
---

<p class="lede">Claude plans with you through a folder, outside the app. The app itself has no AI and never talks to Claude.</p>

1. Capybara writes your training into a folder you pick, for example in iCloud Drive.
2. Claude reads it, talks the plan through with you and writes a finished plan as a `.capyplan` file.
3. Capybara finds the plan, checks it against your exercises, 1RMs and blocks, and shows a preview.
4. Only when you confirm does the plan change anything. A plan with errors is set aside with a list of what is wrong.

You can talk to Claude in two ways:

| Where | How Claude reads your data | Page |
| --- | --- | --- |
| Claude Desktop on the Mac | The Capybara extension answers targeted questions and checks plans | [With Claude Desktop](/capybara-web/docs/claude/desktop/) |
| The Claude app, anywhere | You share the export file, Claude replies with the plan | [With the Claude app](/capybara-web/docs/claude/app/) |

:::note[Good to know]
The folder holds an export of your training, not the app's store. Claude never touches the app or its data directly.
:::

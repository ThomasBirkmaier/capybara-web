---
title: With the Claude app
description: Plan without a Mac, with the planning guide pasted into a project.
---

<p class="lede">Without a Mac you can plan in the Claude app on any device. You hand over the data yourself.</p>

1. In the Claude app, make a project. Paste the planning guide from [`docs/interchange/claude-desktop-anleitung.md`](https://github.com/ThomasBirkmaier/capybara/blob/main/docs/interchange/claude-desktop-anleitung.md), everything from "Text zum Einfügen" on, into its instructions.
2. Upload the format descriptions `plan-v1.md`, `export-v2.md` and `export-v1.md` as project knowledge.
3. In Capybara, share your training with Settings › Claude exchange › **Share…** and send it to the conversation.
4. Claude replies with the plan as a `.capyplan` file or as text. Open the file in Capybara, or copy the text and use Settings › Claude exchange › **Paste plan from clipboard**.

:::caution[Not shared]
Don't upload the export files as project knowledge. They would stay a fixed snapshot while your training goes on. The coach notebook needs the Claude Desktop extension.
:::

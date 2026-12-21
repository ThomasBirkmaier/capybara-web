---
title: With Claude Desktop
description: Install the Capybara extension in Claude Desktop on the Mac.
spec: MCP server for Claude Desktop
---

<p class="lede">On the Mac, a small Capybara extension lets Claude ask precise questions about your training and check a plan with the app's own rules before saving it.</p>

1. [Set up the folder](/capybara-web/docs/claude/folder/) and export once.
2. On the Mac, open `Claude Desktop/` in the exchange folder and double-click `capybara.mcpb`.
3. Choose **Install**. If the exchange folder isn't in iCloud Drive › Capybara-Claude, pick it there.
4. In Claude Desktop, make a project for Capybara with this project instruction:

   > Call the Capybara tool `planning_guide` at the start of every conversation and follow its guide. `format_doc` gives the format descriptions.

5. Start a conversation in that project. Claude finds the tools by itself.

The extension only reads the folder. It writes nothing but new plans into `Plans/` and the coach notebook, and it opens no network connection.

## Claude brings things up on its own

Like a trainer who remembers, Claude raises open points by itself, after it has answered what you asked, at most two at a time. The extension works them out from your export and the coach notebook, so you fill in nothing in the app:

- no focus set yet, or one left unchanged for 16 weeks
- a complaint whose re-check day has come
- a session of the last two weeks that was skipped, not logged, or went differently from the plan
- a long break before a planned session
- a decision that isn't in a plan yet
- no word on how you're doing for two weeks while you train
- a newer extension waiting in the folder

Ask "how did today's session go?" and Claude compares it with the plan, asks what the numbers can't show, and keeps your answer in its journal. At the end of a week it can look back with you the same way.

:::note[Updates]
The app brings each new version of the extension into `Claude Desktop/`. Claude tells you when a newer one is waiting; install it the same way.
:::

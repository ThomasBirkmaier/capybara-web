---
title: Claude Desktop tools
description: What each tool of the Capybara extension for Claude Desktop answers.
spec: MCP server for Claude Desktop
---

<p class="lede">The extension's tools, as Claude sees them. Every tool except the first three takes an optional athlete, for coached athletes.</p>

| Tool | Answers with |
| --- | --- |
| `planning_guide` | The planning guide, or one of its topics |
| `format_doc` | A format description, or one section of it |
| `list_athletes` | Your own profile and every coached athlete |
| `export_status` | When the app last exported, the plans waiting, imported or rejected, and what a coach would bring up now |
| `profile` | 1RMs and their estimates, power profile, load curves, blocks, recent rides |
| `focus` | The focus in force and where you stand against it |
| `week_details` | One week with its days, exercises and rides; each ride with its target in watts and the last ride of the same workout; the two days before and after the week from any block, imported activities, and sessions missed in the week before, with a mark for leg days |
| `ride_templates` | The interval library, with the template a variant is based on |
| `ride_history` | How the rides of one workout went: time in target, heart rate, cadence, decoupling, the heart-rate brake and the trend; whether a strength session came before a ride, the first segment's watts and heart rate, and how to read a ride you turned down |
| `list_exercises` | The exercise library with muscle shares, systemic load, factors and 1RMs; search by name or muscle group |
| `exercise_history` | One exercise's sets and estimates over a period |
| `weekly_series` | The weekly figures behind the statistics, with each main lift's running 1RM estimate and its band, hard sets per muscle and the systemic load per week |
| `training_load` | Load, fitness, fatigue and form for strength and bike (form measures load, not readiness) |
| `list_activities` | Imported activities, such as a Strava archive |
| `list_blocks` | All blocks with their status |
| `session_review` | One session against its plan: sets, first-set RPE against plan, the day's best e1RM next to the estimate, length; for a ride time in target, turn-down, brake and RPE |
| `block_review` | Plan against actual for one block, each main lift's estimate from start to end as on the block page, and for the running block the signs for a deload as plain figures |
| `compare_blocks` | Every block side by side: kind, effort, sessions, hard sets per week and how each lift's estimate moved |
| `coach_notes`, `update_coach_notes` | Read and change the coach notebook and its journal; reading shows only what still counts today, with each entry's age, and names the complaints to ask about |
| `validate_plan` | Checks a plan with the app's own rules and keeps it as a draft; sums a block plan's hard sets per muscle and systemic load per week; lists each ride with its target in watts against the last ride of the same workout and warns at a rise of more than 3 %; adds the numbers around a plan without judging them: per week hard and free days and the planned load against the last four weeks, each day's minutes and load, heavy legs next to a hard ride on the same or the next day, the days since the last session, and the main-lift sets in kg |
| `patch_plan` | Changes a draft in single places and checks it again |
| `save_plan` | Saves a checked draft into `Plans/` |

All answers are JSON and name the export they come from.

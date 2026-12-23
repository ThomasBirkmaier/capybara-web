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
| `export_status` | When the app last exported, the plans waiting, imported or rejected, and what a coach would bring up now, including sessions over a limit a decision in the coach notes sets |
| `profile` | 1RMs and their estimates, power profile, load curves with the fatigue over the sets, blocks, recent rides; where a block's strength days lie once week plans moved them |
| `focus` | The newest focus, when it begins, the one in force until then, and where you stand |
| `week_details` | One week with its days, exercises and rides; each ride with its target in watts and the last ride of the same workout; the two days before and after the week from any block, imported activities, and sessions missed in the week before, with a mark for leg days; findings per day, the week's totals, the sessions over a decision's limit, and the week against the four before it (load, systemic load, sets at RPE 9 or more). Asked without a week, it shows the week the app shows as current; `next`, `previous`, a number or a date pick another |
| `plan_days` | A block's open days, ready to edit into a revision or a block that replaces it: each with its id, checksum, note and sets as plan rows, and the kg the app plans for each set |
| `ride_templates` | The interval library, with the template a variant is based on |
| `ride_history` | How the rides of one workout went: time in target, heart rate, cadence, decoupling, the heart-rate brake, the efforts you made easier or harder during the ride and the trend; whether a strength session came before a ride, the first segment's watts and heart rate, and how to read a ride you turned down |
| `list_exercises` | The exercise library with muscle shares, systemic load, factors and 1RMs; search by name or muscle group |
| `exercise_history` | One exercise's sets and estimates over a period, planned days too when the period reaches past today, each set with the weight the app planned, the sets before it and its estimate read after them |
| `weekly_series` | The weekly figures behind the statistics, with each main lift's running 1RM estimate and its band, hard sets per muscle and the systemic load per week |
| `training_load` | Load, fitness, fatigue and form for strength and bike (form measures load, not readiness) |
| `list_activities` | Imported activities, such as a Strava archive |
| `list_blocks` | All blocks with their status |
| `session_review` | Everything for reviewing one session in a single call: every set against its planned row (reps, RPE and kg, the sets before it, rest), the estimate before and after the day, your answer to the day-form suggestion, the sessions around it, the coach notes' journal of those days and open complaints, length; for a ride time in target, intervals, turn-down, efforts moved during the ride, brake and RPE; and what the data can't tell |
| `block_review` | Plan against actual for one block, each main lift's estimate from start to end as on the block page, and for the running block the signs for a deload as plain figures and what was due by today against what lies ahead; misses by weekday |
| `compare_blocks` | Every block side by side: kind, effort, sessions, hard sets per week and how each lift's estimate moved |
| `coach_notes`, `update_coach_notes` | Read and change the coach notebook and its journal; reading shows only what still counts today, with each entry's age, and names the complaints to ask about |
| `validate_plan` | Checks a plan with the app's own rules and keeps it as a draft; sums a block plan's hard sets per muscle and systemic load per week; lists each ride with its target in watts against the last ride of the same workout and warns at a rise of more than 3 %; adds the numbers around a plan without judging them: per week hard and free days and the planned load against the last four weeks, each day's minutes and load, heavy legs next to a hard ride on the same or the next day, the days since the last session (and the next one still planned), and the main-lift and variation sets in kg, a variation counted for its main lift; for a week plan the whole week after it and a day moved past the block's end; plans over a decision's limit |
| `load_block` | Loads a stored block as a draft: one that hasn't begun as a plan that replaces it with its 1RMs kept, a begun one as a revision that saves only the days that change |
| `show_draft` | Shows the draft or one day of it, with the place each day has in it |
| `patch_plan` | Changes a draft in single places, by a day's date or id, and checks it again; names every change that fails and then leaves the draft as it was; answers with the summary of the days it touched |
| `save_plan` | Saves a checked draft into `Plans/` |

All answers are JSON and name the export they come from.

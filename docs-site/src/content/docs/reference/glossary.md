---
title: Glossary
description: The words of the app, in the meaning the docs and the specification use them.
---

<p class="lede">The words of the app, in the meaning the docs and the specification use them.</p>

### 1RM

The heaviest weight an athlete can lift once in an exercise. The app keeps a 1RM per main lift, from a test or estimated from everyday sets, and plans the weights of main lifts and variations from it. Also called: One-rep max.

See [Estimated 1RM](#estimated-1rm), [Main lift](#main-lift).

### 1RM factor

The share of the main lift's 1RM that a variation's 1RM is, such as 0.9 for a Pause Squat. It starts from a general value and is learned from the athlete's sets.

See [Variation](#variation).

### Accessory

An exercise that is neither a main lift nor a variation, such as a curl. It is planned with a weight in kg (or lb) and progresses by weight or reps.

### Activity

A workout recorded elsewhere and imported, such as an outdoor ride from a Strava archive or a FIT, GPX or TCX file.

### AMRAP

A set done for as many reps as possible, planned as "reps+".

### Athlete

The person who trains with the app. The app keeps one own profile and any number of coached athletes, each with their own blocks and records.

### Backup folder

A folder the athlete picks for backups, apart from the exchange folder. Once picked, the app writes a complete backup there by itself.

### Block

A training plan over several weeks, such as "Strength block 1". A block holds weeks, the weeks hold training days, and the strength days hold exercises.

See [Week](#week), [Training day](#training-day).

### Bodyweight + weight

An exercise such as a pull-up, done with the body's weight plus an optional added weight. Only the added weight is logged; it carries no tonnage and no 1RM.

### Coach notes

The notebook Claude keeps in the exchange folder about the athlete. The app only reads and shows it.

### Coached athlete

A second athlete profile on the same phone, for someone the owner of the phone plans for, such as Anna. Their training, records and exports are kept apart from the own profile.

See [Athlete](#athlete).

### Deload

A lighter week inside a block, with fewer sets, a lower RPE and optionally lighter weights, so the body can recover.

### ERG mode

A trainer mode in which the trainer itself holds the pedal power at the planned watts, whatever the cadence.

See [Ride](#ride).

### Estimated 1RM

A 1RM worked out from a set below the maximum, from its weight, reps and RPE. Also called: e1RM.

See [1RM](#1rm), [RPE](#rpe).

### Exchange folder

A folder the athlete picks, for example in iCloud Drive, through which the app and Claude work together. The app writes its export there and reads plan files and coach notes from there. Also called: Claude folder.

See [Plan file](#plan-file), [Coach notes](#coach-notes).

### Exercise

A movement from the exercise catalog, such as Squat. On a strength day it is planned with a number of sets and a target per set.

See [Main lift](#main-lift), [Variation](#variation), [Accessory](#accessory), [Movement exercise](#movement-exercise).

### Focus

What the athlete wants from each main lift and from the bike for a time, "build", "maintain" or "limited" (for example while an injury heals), and for the bike also a weekly target such as hours or rides. Claude sets it; the app shows it and checks plans against it.

### FTP

The power in watts an athlete can hold for about an hour. Ride targets are often a share of it. Also called: Functional threshold power.

See [MAP](#map), [LTHR](#lthr).

### Hold

A set measured in seconds instead of reps, such as a plank. Also called: Timed set.

### LTHR

The heart rate in beats per minute at which an athlete rides at their threshold. Also called: Lactate threshold heart rate.

### Main lift

One of the three lifts the app tracks a 1RM for - Squat, Bench Press and Deadlift. Its weights come from its 1RM and the target RPE.

See [1RM](#1rm), [Variation](#variation).

### MAP

The highest power in watts an athlete reaches in a ramp test, close to the power held for about five minutes. Also called: Maximal aerobic power.

### Movement exercise

A warm-up, mobility, stretching or rehab exercise. It carries no 1RM and is logged as bodyweight reps or as a hold.

### Personal record

The best result an athlete has reached in an exercise so far, such as the heaviest weight for a number of reps, or a new 1RM. Also called: PR.

### Plan file

A file Claude writes for the app, ending in .capyplan. It holds a new block, a week plan, a revision of the running block, past training, a scanned weekly sheet, or the athlete's focus. Also called: .capyplan.

See [Exchange folder](#exchange-folder).

### Power profile

An athlete's FTP, MAP and LTHR, each with where it came from (a test, an estimate from rides, or entered by hand) and its history.

See [FTP](#ftp), [MAP](#map), [LTHR](#lthr).

### Progression

The rule by which each later week of a block gets harder than week 1, such as more weight, more reps or more sets.

See [Week](#week), [Deload](#deload).

### Ride

A cycling session on the indoor trainer, planned as a ride day with segments, or started freely. An imported outdoor ride is an activity.

See [ERG mode](#erg-mode), [Activity](#activity).

### RPE

How hard a set was, from 6 to 10 in half steps. RPE 10 means no more rep was possible, RPE 8 means two more reps were left. A logged set can also be **< 6**, easier than the scale reaches. Also called: Rate of perceived exertion.

### Segment

One part of a planned ride with a duration and a target power, such as "10 min at 200 W".

See [Ride](#ride).

### Set

One round of an exercise. A planned set has a target (reps or a hold time) and a load; a logged set records what the athlete did - weight, reps or seconds, and the RPE.

### Smart trainer

An indoor bike trainer such as a Wahoo KICKR that reports power, cadence and speed over Bluetooth and can be set to a power. Also called: Trainer, KICKR.

### Systemic load

How much one hard set of an exercise tires the whole body, beyond the muscles it trains: from 0.05 for a lateral raise to 1.0 for a squat. Every exercise in the catalog is rated by moved muscle mass, absolute load, axial loading and stabilisation; the exercise page shows it as a level. It changes only when you confirm a suggestion from Claude.

### Tonnage

Weight times reps, summed over sets. Sets of bodyweight exercises carry no tonnage.

### Training day

One planned session on a date: either a strength day with exercises and sets, or a ride. A training day is planned, trained (finished), skipped, or in progress. Also called: Day, Session.

See [Block](#block), [Ride](#ride).

### Training load

How much strain training puts on the body, from strength sets and rides together. From it the app shows fitness (the long-term load), fatigue (the short-term load) and form (fitness minus fatigue).

### Variation

An exercise close to a main lift, such as Pause Squat. Its 1RM is the main lift's 1RM times its 1RM factor, so its weights come from the target RPE like a main lift's.

See [Main lift](#main-lift), [1RM factor](#1rm-factor).

### Week

One week of a block. Week 1 is planned by hand or by Claude; later weeks can be created from it with a progression, and some of them can be deload weeks. Also called: Cycle.

See [Block](#block), [Progression](#progression), [Deload](#deload).

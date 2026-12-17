---
title: FTP, MAP and LTHR
description: How the app keeps and estimates your power profile from rides.
spec: Power profile and thresholds
---

<p class="lede">Your power profile sets the watts of every ride target and your zones. The app keeps it current from the rides you do.</p>

| Value | Means | Used for |
| --- | --- | --- |
| FTP | Power you hold for about an hour | Power zones, most targets |
| MAP | Maximal aerobic power | VO2max targets |
| LTHR | Threshold heart rate | Heart-rate zones |
| Max heart rate | The highest you reach | Heart-rate zones without an LTHR |

Targets are rounded to 5 W. You can scale a ride by up to ±10 %.

## Heart-rate zones

With an LTHR, the five heart-rate zones follow Coggan's levels: Z1 below 69 %, Z2 from 69 %, Z3 from 84 %, Z4 from 95 % and Z5 from 106 % of the LTHR. The line between Z2 and Z3 is an average, so it sits on the safe side; plan endurance rides by power and let heart rate be the brake. Without an LTHR they come from the maximum heart rate (Z2 from 60 %, Z3 70 %, Z4 80 %, Z5 90 %). The power profile lists each zone with its bpm, and the ride screen gives your heart rate as a share of that same value, such as "82 % LTHR".

## FTP from heart rate

From even stretches of recent rides the app draws a line through power against heart rate. Your FTP estimate is the power where that line meets your threshold heart rate, with a band for the scatter. Too few rides, or too little spread of power, give no estimate.

The app proposes a new FTP only when the estimate clearly clears the entered one, now and two weeks ago.

## FTP from an RPO 1-12 test

The RPO 1-12 test is a 55-minute ride: one minute all-out, 20 minutes easy, then twelve minutes all-out, both efforts ridden freely without ERG. The app recognises it by a free 60-second segment named "RPO 1" followed by a free 720-second segment named "RPO 12". Your FTP is the 12-minute power minus 5 % of the 1-minute power: 420 W and 215 W give 194 W.

After the ride, the ride's page shows both efforts, the FTP against the one you started with, and the 12 minutes minute by minute. The test doesn't count if an effort was cut short, paused, ridden in ERG or stopped for more than 10 seconds, if the minute wasn't clearly harder than the 12 minutes, or if the recovery was too hard. Uneven pacing or a large change gets a hint. Your FTP changes only when you tap Apply, also when it is lower. The 5 % come from a study of 23 trained cyclists; the test suits tracking your form, not replacing a lab test.

## LTHR from hard rides

Without an entered LTHR, the app learns it from your hardest fitting ride, raises it at once on a higher one, and keeps it through easy weeks.

## Breaks don't wipe your values

Estimated FTP and MAP fall by at most 0.5 % a week, and keep 90 % of their best for a year. LTHR and maximum heart rate sink by about one beat a year.

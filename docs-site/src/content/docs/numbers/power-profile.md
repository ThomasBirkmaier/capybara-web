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

## FTP from heart rate

From even stretches of recent rides the app draws a line through power against heart rate. Your FTP estimate is the power where that line meets your threshold heart rate, with a band for the scatter. Too few rides, or too little spread of power, give no estimate.

The app proposes a new FTP only when the estimate clearly clears the entered one, now and two weeks ago.

## LTHR from hard rides

Without an entered LTHR, the app learns it from your hardest fitting ride, raises it at once on a higher one, and keeps it through easy weeks.

## Breaks don't wipe your values

Estimated FTP and MAP fall by at most 0.5 % a week, and keep 90 % of their best for a year. LTHR and maximum heart rate sink by about one beat a year.

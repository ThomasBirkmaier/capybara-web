---
title: Ride on a smart trainer
description: Capybara reads your sensors over Bluetooth and holds the trainer at the planned watts.
spec: Riding on the trainer
---

<p class="lede">Capybara reads your power, cadence and heart rate over Bluetooth and holds the trainer at the planned watts. You only pedal.</p>

## Pair your devices

Pair each device once. The app remembers it for its role and connects by itself the next time. Which trainers, power meters and straps work is in [Compatible devices](/capybara-web/docs/reference/devices/).

1. On the **Ride** tab, open **Devices** (also under Settings › Devices).
2. Turn the pedals to wake the trainer. It appears under **Nearby**.
3. Tap it and choose **Pair as Trainer**. Do the same for a **Power meter** and a **Heart-rate strap**, if you have them.

| Value | Taken from | When that source goes quiet |
| --- | --- | --- |
| Power, cadence | Power meter | The trainer |
| Heart rate | Heart-rate strap | Shown as missing |
| Speed | The trainer | Shown as missing |

:::note[Good to know]
Some power pedals keep only one Bluetooth connection. Close other apps that use them, and don't let a watch hold the heart-rate strap.
:::

## Ride a planned day

1. On **Today**, tap the ride.
2. Tap **Start ride**. The trainer holds the watts of each segment in ERG mode.
3. Ride. Each segment change sets the new watts. Stop pedalling for a moment and the trainer waits for you.
4. Tap **Finish ride**. The ride is saved on its day with every second recorded.

A locked screen, a lost sensor or a relaunch does not lose the ride. The app picks it up where it stopped.

## Read the cards while you ride

Each of the three cards answers one question with a small graph beside the number.

- **Power: where am I, and what comes next?** The graph spans the whole ride from the start. Each column is 30 seconds in the colour of its zone, faint when it missed the target of its segment. The planned segments stand behind the columns, so you see the next interval coming, and the top corner counts down to it ("02:28 → 250 W").
- **Heart rate: how does my body respond?** The same columns across the whole ride, on a fixed scale of your heart-rate zones. Drift and recovery between intervals show at a glance.
- **Cadence: how even is my pedalling?** One column per rpm, showing how often you rode it in this segment, with the share on target above it.

A finished column never changes. Nothing scrolls, and only the newest column grows. A free ride's graph starts at 30 minutes wide and widens as you ride. Its cadence covers the last 10 minutes.

## Heart-rate brake on long easy rides

In an ERG segment of at least 20 minutes below 75 % of your FTP, the app keeps you in zone 2 as your heart rate drifts up over a long ride. Once your heart rate (as a 60-second mean) has stayed at or above the zone 2 limit for 2 minutes, the target drops by 5 W, and again 2 minutes later if it is still high. When your heart rate has stayed at least 5 bpm below the limit for 3 minutes, the watts come back in 5 W steps. The first 5 minutes of a segment are left alone, the target never goes above the plan, and never more than 15 % below it; there the app tells you once that your heart rate stays high.

The limit is the segment's planned heart-rate target, else the start of heart-rate zone 3. A bar above the buttons shows the cut; **Off** brings back the plan for the rest of the ride. The ride page shows the lowest and the last cut of each interval.

## Ride without a plan

Tap **Ride free** on the Ride tab to set watts, resistance or cadence as you go. The ride is recorded the same way.

## After the ride

The ride page shows normalized power, time in target and your heart rate. Time in target counts as the ride screen judged it: a target planned as one value counts with ±5 %, each second with your power over the last 5 seconds, and the first seconds of each interval, while you get up to the new target, are left out. **Send to Strava** shares it as a FIT file, **As image** and **Save to Photos** share its summary.

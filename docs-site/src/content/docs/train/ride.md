---
title: Ride on a smart trainer
description: Capybara reads your sensors over Bluetooth and holds the trainer at the planned watts.
spec: Riding on the trainer
---

<p class="lede">Capybara reads your power, cadence and heart rate over Bluetooth and holds the trainer at the planned watts. You only pedal.</p>

## Pair your devices

Pair each device once. The app remembers it for its role and connects by itself the next time. Which trainers, power meters and straps work is in [Compatible devices](/capybara-web/docs/reference/devices/).

1. On the **Ride** tab, open **Devices** (also under Settings › Devices).
2. Turn the pedals to wake the trainer, then tap **Trainer**. The app looks for just that kind of device and lists it under **Nearby**.
3. Tap it, and it is paired. Do the same for **Power meter** and **Heart-rate strap**, if you have them. **Search for devices** looks for everything at once and asks what a device is for.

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

Before you start, the ride's page and its card on **Today** show the plan as a profile: one bar per segment, as wide as it lasts and as high as its watts, in the colour of its zone, with your FTP as a dashed line on the ride's page. Hold a finger on it and move along to read each segment: its name, when it comes in the ride, how long it lasts and its watts, cadence and heart rate. Lift the finger and the readout goes. Tap a segment to keep it shown; tap it again to hide it, or another to switch. With VoiceOver, swipe up or down on the profile to go through the segments; at the largest text sizes the ride's page lists them instead.

Feeling fresher or more tired than planned? Tap **Form** beside **Start ride** before you start. A sheet comes up halfway, so the profile stays in sight above it and follows each tap. Raise or lower all values together, or one value of your power profile on its own, in 1 % steps from −10 % to +10 %. The value the ride's hard work is written against comes first and is marked. **Reset** puts everything back to 0 %. The button shows the percentage for all values and turns to the accent colour once anything differs from 0 %; a dot means a single value was changed. The form applies to this ride only.

A locked screen, a lost sensor or a relaunch does not lose the ride. The app picks it up where it stopped. While the phone is locked, the Lock Screen and the Dynamic Island show the running interval, the time left in it, its target and your power, but not your heart rate.

### If the app is closed during a ride

The recording is saved every 10 seconds. If the app is closed by accident, crashes or is ended by iOS, at most those seconds are lost. While a ride runs with a sensor connected, the phone tells you within 2 minutes that the ride isn't being recorded. Open the app and pedal: the ride goes on, and the time it was closed counts as a pause.

If you start another ride while one is still open, the open one is saved as ridden with what it recorded so far, after you confirm. Only a ride shorter than a minute is dropped. A ride ends where its clock stopped, not when you save its summary later.

### Ride a saved ride again

Reopen a ride you finished and tap **Start ride**: the app asks **Ride it again?**, since saving the new ride replaces the one saved before. Until then the saved ride stays. Discard the new start, or let another ride take over before the new one has gone as long as the saved one, and the saved ride is back as it was, with its targets and form.

### Ridden without the app

Rode the planned ride outside? Tick it off with **Log ride** on its page. Typed in a day later, it still lands on its own day, at its planned start or at noon. Once the bike computer's recording of that ride is imported too, in either order, it counts as one ride. **Log ride** isn't offered while the ride is under way; end it on its own screen, which keeps the recording.

## Feel the interval changes

You don't have to watch the clock. Three light taps count down the last 3 seconds of an interval (only for intervals of at least 10 seconds), and as the next one begins you feel a firm tap if it is harder and a soft one if it is easier. After 10 seconds outside your power or cadence target the phone warns you once, and again only after you were back on target. Nothing buzzes in a rhythm. The taps follow the iPhone's own haptics setting.

## Read the cards while you ride

Each of the three cards shows your value with its target large below it, and answers one question with a small graph beside them. Whether you are on target and your zone stand at the top of the card.

- **Power: where am I, and what comes next?** The graph spans the whole ride from the start. Each column is 30 seconds in the colour of its zone, faint when it missed the target of its segment. The planned segments stand behind the columns, so you see the next interval coming.
- **Heart rate: how does my body respond?** The same columns across the whole ride, on a fixed scale of your heart-rate zones. Drift and recovery between intervals show at a glance.
- **Cadence: how even is my pedalling?** One column per rpm, showing how often you rode it in this segment, with the share on target above it.

A finished column never changes. Nothing scrolls, and only the newest column grows. A free ride's graph starts at 30 minutes wide and widens as you ride. Its cadence covers the last 10 minutes.

Above the cards, the interval card shows the whole ride as a strip in the same zone colours as Today and the library, with the ridden part faded, and the running interval's progress bar in its zone's colour. It also counts the hard intervals and the time left: "Effort 5 of 16 · 18 min left".

The field at the bottom always shows what comes next: how long it lasts, its watts and its cadence.

Want only the cards on the screen? Pull them far down or far up past their edge. A light tap tells you it's far enough; let go, and the bar at the top with Back, the ride time, End and the device rings slides away, and so do Pause and Skip at the bottom. Pull once more to bring them back. The field at the bottom, hints that need an answer, such as the form hint or Undo after a skip, and a lost device always stay.

## Make the efforts easier or harder

An interval session too hard to finish today, or an unusually good day? Tap **−** or **+** in the field at the bottom. Each tap moves the interval you are in and every hard one still to come by 5 % of the plan, down to −30 % or up to +15 %, and the trainer follows at once. Warm-up, recoveries and cool-down keep their watts. During a recovery the change starts with the next effort.

The field shows how far you moved them and what that means in watts, such as "−10 %, 260 → 235". Efforts with different targets each move from their own. The plan and the library stay as they were.

The app counts each second against the target that was set at that moment, so an interval you turned down in time is still on target. The change is saved with the ride and shown on its page, and Claude sees when and by how much you moved the efforts. Once you have, the app no longer suggests changing the form during that ride.

There is no **−** and **+** in an FTP test, in a segment that holds your heart rate and after the last effort.

## Heart-rate brake on long easy rides

In an ERG segment of at least 20 minutes below 75 % of your FTP, the app keeps you in zone 2 as your heart rate drifts up over a long ride. Once your heart rate (as a 60-second mean) has stayed at or above the zone 2 limit for 2 minutes, the target drops by 5 W, and again 2 minutes later if it is still high. When your heart rate has stayed at least 5 bpm below the limit for 3 minutes, the watts come back in 5 W steps. The first 5 minutes of a segment are left alone, the target never goes above the plan, and never more than 15 % below it; there the app tells you once that your heart rate stays high.

The limit is the segment's planned heart-rate target, else the start of heart-rate zone 3. A bar above the buttons shows the cut; **Off** brings back the plan for the rest of the ride. The ride page shows the lowest and the last cut of each interval.

## Heart-rate hold in zone 2

A plan can ask the trainer to follow your heart rate instead of fixed watts: Claude marks an easy ERG segment of at least 20 minutes to *hold* a heart-rate range in % of your LTHR, such as 76–81 %. The ride day shows it with a **♥ Heart-rate hold** chip, a hatched part of the profile and the range in the segment's readout; on the ride, the segment's name carries **♥ HR hold** and a bar above the buttons says what the hold does.

The segment starts at the middle of its planned watts. From minute 8 the app predicts where your heart rate is heading, from the last minute's heart rate and the watts you just changed, and moves the target in 5 W steps: down once the prediction has stayed above the range for a minute, up once it has stayed below for 90 seconds. It never goes above 75 % of your FTP, nor more than 25 % below the start; at that floor it tells you once. A range narrower than 8 bpm is widened, since a tighter one makes the watts swing. Pedalling pauses and a gap in the ride make it wait a minute, and it only steps while the trainer holds ERG. **Off** keeps the current watts for the rest of the ride. The ride page lists each hold segment's start and last target.

The hold needs an FTP and an LTHR in your power profile; without them the segment rides at its planned watts. In a hold segment the heart-rate brake stays out.

## Ride without a plan

Tap **Ride free** on the Ride tab to set watts, resistance or cadence as you go. Or take a ride from the library: the Ride tab shows the three you ride most, and **All** beside **Library** opens every one, with search, filters and sorting. Both are recorded the same way.

## After the ride

When you finish, rate how hard the ride was from 1 to 10 (RPE). **Edit** beside it on the ride page changes it later.

The ride page leads with the three figures that fit the ride and lists all others below them:

| Ride | Leads with |
| --- | --- |
| Against a plan | Time in target, normalized power (**Weighted**), heart rate |
| Outside, with a route | Distance, time, climbing |
| Any other | Normalized power, time, heart rate |

Against the last ride of the same session, a change shows in colour only when it is clear: from 3 % in efficiency, 3 bpm in heart rate or 1 percentage point in decoupling. **History of this session** lists every time you rode it. Tap a ride to open it, or tick two to compare their curves.

Time in target leaves out the first 5 seconds of each interval, while you get up to the new target, and judges every later second by your power over the last 3 seconds. Inside the target (a target planned as one value counts with ±5 %) a second counts in full; just outside it counts in part, and the less the farther it lies, until 10 % beyond the target it counts nothing. So a few watts off cost little, while riding steadily too low or swinging hard above and below the target shows even when the average is right. An interval is green from 90 %. **Send to Strava** shares it as a FIT file; **As image** and **Save to Photos** in the ⋯ menu share its summary.

---
title: Compatible devices
description: Which trainers, power meters, heart-rate straps and bike computers work with Capybara, and which files it reads and writes.
spec: Riding on the trainer
---

<p class="lede">Capybara talks to sensors through the open Bluetooth standards, not through one maker's protocol. Any device that speaks them should work. The devices below are the ones it has been ridden with. The one exception is the Garmin Edge: its rides come in through Garmin's own protocol.</p>

## Tested with

| Role | Device | What the app uses |
| --- | --- | --- |
| Smart trainer | Wahoo KICKR (v6) | Power, speed, cadence; ERG mode at the planned watts, resistance and flat-road mode in a free ride |
| Power meter | Favero Assioma pedals | Power, cadence and, on two-sided pedals, the left/right balance |
| Heart rate | Polar H10 chest strap | Heart rate and whether the strap has skin contact |
| Electronic shifting | Shimano 105 Di2 (12-speed) | Battery level only |

## Should work with

Capybara needs nothing beyond these Bluetooth services. A device that offers them should work, but hasn't been tried.

| Role | Bluetooth service | Needed for |
| --- | --- | --- |
| Smart trainer | Fitness Machine Service (FTMS), with Indoor Bike Data and the Fitness Machine Control Point | Reading power, speed and cadence; ERG mode needs the control point's *Set Target Power* |
| Power meter | Cycling Power Service | Power; cadence needs crank revolution data, balance the pedal power balance field |
| Heart rate | Heart Rate Service | Heart rate |
| Any of the above, electronic shifting | Battery Service | The battery level |

That covers most current smart trainers, power pedals and cranks, and heart-rate straps, and watches that broadcast heart rate over Bluetooth.

## Battery levels

Every paired device that offers the Bluetooth Battery Service shows how full it is. On the ride screens a ring around the device's symbol fills with the level. It turns orange below 25 %, when the percentage also appears beside it, and red below 10 %. The two Assioma pedals share one ring, the left pedal on its left half and the right on its right. Tap a device for its name, each level and when it was read. Settings › Devices lists the last levels too. The trainer runs on mains power and only shows that it is connected.

When a battery drops below 10 %, the app posts one quiet notification. It stays on the Lock Screen, so you still see it after the ride. It comes again only after that battery was charged above 25 %.

- **Two-sided Assioma pedals** keep a Bluetooth connection per pedal. Only the left one measures power; the right one is paired along with it for its battery, on its own when the search finds exactly one.
- **Shimano Di2** pairs as *electronic shifting* in Settings › Devices. It is read for its battery only, a short connection every ten minutes during a ride, so a bike computer can stay connected to it. A Di2 sleeps when the bike doesn't move. On the trainer it may miss a read now and then, and the ring shows the last level dimmed.

The levels stay on the phone.

## Not supported

- **ANT+.** The iPhone has no ANT+ radio. A power meter or strap that also sends ANT+ to a bike computer keeps doing that while it talks to Capybara over Bluetooth.
- **Trainers without FTMS**, for example ones that only speak a maker's own Bluetooth protocol or ANT+ FE-C.
- **Speed and cadence sensors** on their own (Cycling Speed and Cadence Service). Cadence comes from the power meter or the trainer.

## One connection at a time

Many sensors allow only one Bluetooth connection. Close other apps that use them before a ride, and don't let a watch hold the heart-rate strap. The power meter and the trainer fill in for each other: when the power meter goes quiet, power and cadence come from the trainer. See [Ride on a smart trainer](/capybara-web/docs/train/ride/).

## Bike computer

| Device | What the app uses |
| --- | --- |
| Garmin Edge 840 | The rides on the Edge, read over Bluetooth: every activity file, also the ones Garmin Connect already synced. The app only reads; nothing on the Edge changes. |

Garmin has no public way for an app to read an Edge's files, so Capybara speaks Garmin's own Bluetooth file protocol (Multi-Link and GFDI) as the open-source Gadgetbridge project documents it. Other Garmin bike computers speak the same protocol and should work, but only the Edge 840 has been tried. A Garmin firmware update can change the protocol; the app then says so instead of guessing.

The Edge stays paired with Garmin Connect. Capybara uses the connection Garmin Connect holds, and takes the Edge's file channel over while it loads. See [Import rides and history](/capybara-web/docs/train/import/).

## Files

| Direction | Format | From or to |
| --- | --- | --- |
| In | FIT | Straight from a paired Garmin Edge over Bluetooth |
| In | FIT, GPX, TCX, also gzipped | Files from any bike computer, watch or app that exports them, or a whole Strava archive. See [Import rides and history](/capybara-web/docs/train/import/). |
| Out | FIT | A finished ride or strength day through the share sheet, for example to Strava |

The app needs iOS 26 on an iPhone.

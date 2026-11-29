---
title: Compatible devices
description: Which trainers, power meters and heart-rate straps work with Capybara, and which files it reads and writes.
spec: Riding on the trainer
---

<p class="lede">Capybara talks to sensors through the open Bluetooth standards, not through one maker's protocol. Any device that speaks them should work. The devices below are the ones it has been ridden with.</p>

## Tested with

| Role | Device | What the app uses |
| --- | --- | --- |
| Smart trainer | Wahoo KICKR CORE | Power, speed, cadence; ERG mode at the planned watts, resistance and flat-road mode in a free ride |
| Power meter | Favero Assioma pedals | Power, cadence and, on two-sided pedals, the left/right balance |
| Heart rate | A Bluetooth heart-rate chest strap | Heart rate and whether the strap has skin contact |

## Should work with

Capybara needs nothing beyond these Bluetooth services. A device that offers them should work, but hasn't been tried.

| Role | Bluetooth service | Needed for |
| --- | --- | --- |
| Smart trainer | Fitness Machine Service (FTMS), with Indoor Bike Data and the Fitness Machine Control Point | Reading power, speed and cadence; ERG mode needs the control point's *Set Target Power* |
| Power meter | Cycling Power Service | Power; cadence needs crank revolution data, balance the pedal power balance field |
| Heart rate | Heart Rate Service | Heart rate |

That covers most current smart trainers, power pedals and cranks, and heart-rate straps, and watches that broadcast heart rate over Bluetooth.

## Not supported

- **ANT+.** The iPhone has no ANT+ radio. A power meter or strap that also sends ANT+ to a bike computer keeps doing that while it talks to Capybara over Bluetooth.
- **Trainers without FTMS**, for example ones that only speak a maker's own Bluetooth protocol or ANT+ FE-C.
- **Speed and cadence sensors** on their own (Cycling Speed and Cadence Service). Cadence comes from the power meter or the trainer.

## One connection at a time

Many sensors allow only one Bluetooth connection. Close other apps that use them before a ride, and don't let a watch hold the heart-rate strap. The power meter and the trainer fill in for each other: when the power meter goes quiet, power and cadence come from the trainer. See [Ride on a smart trainer](/capybara-web/docs/train/ride/).

## Files

| Direction | Format | From or to |
| --- | --- | --- |
| In | FIT, GPX, TCX, also gzipped | Files from any bike computer, watch or app that exports them, or a whole Strava archive. See [Import rides and history](/capybara-web/docs/train/import/). |
| Out | FIT | A finished ride or strength day through the share sheet, for example to Strava |

The app needs iOS 26 on an iPhone.

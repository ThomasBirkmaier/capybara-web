---
title: Import rides and history
description: Rides from a Garmin Edge, FIT, GPX and TCX files, a Strava archive, and old training records.
spec: Imported activities
---

<p class="lede">Bring in what you trained before or elsewhere, so the app knows your history.</p>

## From a Garmin Edge

Pair the Edge once, then load its rides whenever you come home.

1. Open Settings › Devices and tap **Bike computer**, or **Search for devices** to look for everything at once. Tap your Edge under **Nearby**. It is found also while Garmin Connect is connected to it, so you don't need to unpair it there.
2. After a ride, open Ride › **All rides**, tap the import button in the bar, then **Load from** and your Edge's name. **Import rides from** your Edge, under **Bike computer** in Devices, leads there too.
3. Keep the Edge switched on and close to the phone. The app looks at every file on the Edge, about a minute, then loads the rides you don't have yet. You can leave the app meanwhile.
4. Check the preview and import.

The app finds every ride on the Edge, also the ones Garmin Connect has already synced. It skips a ride that starts within two minutes before or during one you already have, so copies imported from Strava and parts of a ride the Edge saved in several files don't come in twice. It loads about 2 KB a second, so a long ride takes a few minutes.

The app remembers what it has judged: a ride it found in Capybara already, and an Edge ride you deleted in the app, aren't loaded from the Edge again (a file you pick by hand still brings it back). A ride the Edge lists but doesn't hand over is named in the preview and tried again next time. If the Edge stops answering, the import stops after a few seconds instead of waiting out every file.

Nothing on the Edge changes: the app deletes nothing and marks nothing as synced, so Garmin Connect still gets every ride.

## Activity files

1. Open Ride › **All rides** and tap the import button in the bar.
2. Pick FIT, GPX or TCX files, or a whole Strava archive.
3. Check the preview, oldest first, and import.

An activity that starts within two minutes of one you already have, with a similar length, counts as a duplicate and is left out. A ride recorded on two devices counts once, and so does a planned ride you ticked off with **Log ride** and imported as well: same day, similar length.

A GPX ride starts at its first point, not at the time the file was written. A file that names no sport (Apple Health's GPX export, for one) comes in as **Other** with its recording kept; **Count as ride** in its page's ⋯ menu makes it a ride with curves and map. Files shared with the app while an Edge import runs wait for it, and several shared at once go into one preview.

An imported ride joins your rides on the Ride tab and gets its own page with its curves, its bests against earlier rides, other rides on the same route, and a map.

Runs, walks, hikes and other sports come in with their figures only. Once you have one, **All rides** shows **Rides** and **All** above the search: **All** lists them among your rides by month, each with its sport's symbol.

When other rides share its route, **History of this route** shows how they developed and lets you tick two of them to compare their power, heart rate and cadence kilometre by kilometre. Rides count as the same route only when they took the same roads; a short detour of up to 1 km is fine.

:::caution[One automatic request]
The map loads Apple's map tiles for the area it shows. The route itself stays on the phone.
:::

## Old training records

Strength training from spreadsheets or notebooks comes in through Claude as past training. Claude turns your records into closed blocks, and the app imports them after a preview. See [What Claude can send back](/capybara-web/docs/claude/plan-kinds/).

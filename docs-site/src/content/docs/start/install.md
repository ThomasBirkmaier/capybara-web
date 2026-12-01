---
title: Get it on your iPhone
description: Capybara isn't in the App Store. You build it from source with Xcode.
---

Capybara is a published snapshot of an app built for one athlete's own training. It isn't in the App Store, so you build it yourself.

1. Install Xcode 26 or newer with the iOS 26 SDK.
2. Clone [the repository](https://github.com/ThomasBirkmaier/capybara) and open `Capybara-iOS.xcodeproj`.
3. Under *Signing & Capabilities*, set your team and replace the bundle identifier (and that of its `.LiveActivity` extension) with one of yours.
4. Pick the **Capybara-iOS** scheme and your iPhone, then press <kbd>⌘R</kbd>.

:::note[Good to know]
With a free Apple developer account the app runs for seven days before you need to install it again. Two days and one day before it runs out, the app reminds you with a notification at 7 pm.
:::

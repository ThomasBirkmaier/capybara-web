---
title: Get it on your iPhone
description: Capybara is free on the App Store for iPhone with iOS 26. You can also build it from source with Xcode.
---

Capybara is free on the App Store, with no in-app purchases. It needs an iPhone with iOS 26 or later.

<a class="cap-store" href="https://apps.apple.com/app/id6844118108"><img class="lt" src="/capybara-web/docs/app-store-badge-black.svg" width="138" height="46" alt="Download on the App Store"><img class="dk" src="/capybara-web/docs/app-store-badge-white.svg" width="138" height="46" alt="Download on the App Store"></a>

## Build it from source

Capybara's source is a published snapshot of an app built for one athlete's own training. If you'd rather build it yourself:

1. Install Xcode 26 or newer with the iOS 26 SDK.
2. Clone [the repository](https://github.com/ThomasBirkmaier/capybara) and open `Capybara-iOS.xcodeproj`.
3. Under *Signing & Capabilities*, set your team and replace the bundle identifier (and that of its `.LiveActivity` extension) with one of yours.
4. Pick the **Capybara-iOS** scheme and your iPhone, then press <kbd>⌘R</kbd>.

:::note[Good to know]
With a free Apple developer account a build of your own runs for seven days before you need to install it again. Two days and one day before it runs out, the app reminds you with a notification at 7 pm.
:::

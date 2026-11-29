---
title: Build from source
description: Build, test and lint the app.
---

<p class="lede">You need a Mac with Xcode 26 or newer and the iOS 26 SDK.</p>

1. Open `Capybara-iOS.xcodeproj`.
2. Pick the **Capybara-iOS** scheme and a simulator, then press <kbd>⌘R</kbd>.
3. For your own iPhone, set your team under *Signing & Capabilities* and replace the bundle identifier and that of its `.LiveActivity` extension.

## Tests and linting

```bash
cd Packages/CapybaraTraining && swift test     # the domain's tests, no simulator needed
cd Packages/CapybaraMCP && swift test          # the Claude Desktop extension
swiftlint                                      # from the repository root
```

If `xcode-select` points at the Command Line Tools, put `DEVELOPER_DIR=/Applications/Xcode.app` in front.

The app starts with demo data when launched with `-seedDemoData`. The examples use the athletes Alex and Anna.

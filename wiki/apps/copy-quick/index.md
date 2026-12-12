---
notion_id: 4331f599-42fe-815a-8fdf-f73a5af4f3ec
icon: "📋"
properties:
  Name: Copy Quick
  Pitch: Store short text snippets in named pages and copy any of them with one tap.
  Platform: [iOS, Android, macOS]
  Stack: Expo 54 / React Native 0.81 + react-native-macos, EAS, in-app purchases
  Stage: In store
  Local folder: ReactPages/Copy4
  OSS readiness: Not started
  Licence: TBD
  IP cleared: Needs check
screenshot_size:
  - 480
  - 640
screenshots:
  - file: 1.webp
    alt: "Copy Quick on iPad: a Quick Replies page with five saved replies, each marked tap to copy"
    caption: Tap a snippet once and it is on the clipboard.
  - file: 2.webp
    alt: "Copy Quick on iPad: pages named Quick Replies, WiFi Passwords, Addresses and Codes & IDs"
    caption: One page for every list.
site:
  icon: copy
  category: UtilitiesApplication
  os: iOS, Android, macOS
  stack:
    - Expo 54
    - React Native 0.81
    - react-native-macos
    - EAS
    - In-app purchases
  title: "Copy Quick: One-Tap Copy and Paste Snippets for iOS & Mac"
  description: Store short text snippets in named pages and copy any of them with one tap. A copy and paste app for iOS, Android and macOS, going open source.
  h1: "Copy Quick: one tap to copy and paste the text you reuse"
  lede: Your addresses, replies and links, one tap away.
  what:
    - "Copy Quick keeps the short texts you type again and again: addresses, standard replies, links, codes. Group them in named pages, tap one, and it is on the clipboard ready to copy and paste."
    - One Expo and React Native codebase ships to iOS, Android and, through react-native-macos, the Mac. Builds go out with EAS. Copy Quick is live in the app stores.
  who: "Anyone who pastes the same text many times a day: support staff, sellers, recruiters. Also React Native developers curious about shipping one app to phones and the Mac."
  faq:
    - - What is Copy Quick?
      - A copy and paste app that stores short text snippets in named pages, so you can copy any of them with one tap.
    - - Which platforms does Copy Quick run on?
      - iOS, Android and macOS, from one Expo and React Native codebase.
    - - Is Copy Quick available now?
      - Yes, it is live in the app stores. The source code is being prepared for release in the open.
    - - Is it a clipboard manager?
      - "It is simpler: instead of recording everything you copy, it keeps a curated set of snippets you choose."
---
## Pitch

A snippet board: you save short texts in named pages and copy any of them to the clipboard with one tap. It runs on iPhone, Android and Mac.

## What it does

- The bundle id is `motion.apps.copyquick`, and the repo folder is `Copy4` (version 1.4.3).
- The latest work (2026-10-18) added autopaste, search and custom paste.
- It has App Store screenshot folders for iOS and macOS, plus an IAP review screenshot.
- Design and marketing assets are in `Current projects/Copy quick`.

## State

**Live:** it was first released 2022-04-14 and last updated 2026-10-18 (v1.4.5). It is free with in-app purchases and published by Motion Apps AB. [App Store (SE)](https://apps.apple.com/se/app/copy-quick-text-to-clipboard/id1619260883). It is also listed on the Techlära site.

## Open-source readiness

- It has in-app purchases. Decide whether the open-source version keeps a paid tier.
- Check the repo for keys before publishing.

## Open questions

- This resolves the earlier "Copy4" question: Copy4 is Copy Quick.

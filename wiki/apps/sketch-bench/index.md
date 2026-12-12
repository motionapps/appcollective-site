---
notion_id: 4331f599-42fe-817e-8baa-ea236e5176c4
icon: "✏️"
properties:
  Name: Sketch Bench
  Pitch: Turn any photo into a sketch or painting, then compose it on “the bench” with overlays and text.
  Platform: [iOS]
  Stack: Native iOS, Objective-C + some Swift, GPUImage, SwiftyStoreKit (IAP), AppLovin MAX ads, Firebase, NodleSDK, private SharedMotion library
  Stage: In store
  Current repo: bitbucket.org/jayproteam/sketch-bench (private)
  Local folder: Old dropbox/Xcode stuff/XcodeRepo/Jay Productions/Photo apps/Sketchy
  OSS readiness: Not started
  Licence: TBD
  IP cleared: Needs check
  Notes: The third App Store screenshot (a celebrity portrait) is left out on purpose.
screenshot_size:
  - 480
  - 854
screenshots:
  - file: 1.webp
    alt: "Sketch Bench: a portrait turned into a pencil sketch, lying on the bench next to coffee beans and a glass"
    caption: A photo turned into a pencil sketch, set on the bench.
  - file: 2.webp
    alt: "Sketch Bench in story format: a sketch on a wooden table with a pencil and an eraser, plus text, background, share and save tools"
    caption: Add props, text and a background, then share or save.
  - file: 3.webp
    alt: "Sketch Bench painting mode: a photo turned into colourful painted artwork on the bench, with paint, palette and brush tools"
    caption: Painting mode turns a photo into colour artwork.
site:
  icon: pencil
  category: PhotographyApplication
  os: iOS
  stack:
    - Native iOS
    - Objective-C
    - Swift
    - GPUImage
    - SwiftyStoreKit
    - AppLovin MAX
    - Firebase
    - NodleSDK
  title: "Sketch Bench: Photo to Sketch and Painting App for iPhone"
  description: Turn any photo into a sketch or painting, then compose it on the bench with overlays and text. A photo to sketch app for iOS going open source.
  h1: "Sketch Bench: turn a photo into a sketch or a painting"
  lede: Photo to sketch in a tap, then set it on the bench with overlays and text.
  what:
    - Sketch Bench is a photo to sketch app for iPhone. Choose a photo and turn it into a pencil sketch or a painting with GPU filters.
    - "Then compose it on “the bench”: pick a table background, add overlays and text, and share the result. Sketch Bench is a native iOS app in Objective-C and Swift and is live in the App Store."
  who: Anyone who wants to turn a photo into a drawing for fun or a gift, and iOS developers who want to look inside a shipped GPUImage filter app.
  faq:
    - - How do I turn a photo into a sketch?
      - Open the photo in Sketch Bench, pick a sketch or painting style, then add overlays and text on the bench.
    - - Is Sketch Bench available now?
      - Yes, it is live in the App Store. The source code is being prepared for release in the open.
    - - What does 'the bench' mean?
      - "It is the composing surface: your sketch sits on a table background, where you can add overlays and text."
    - - What must change before the code is public?
      - Sketch Bench uses a private shared library that has to be replaced or opened first.
---
## Pitch

Turn any photo into a realistic sketch or painting, then compose it on "the bench", the table background, with overlays and text. It also has Christmas stickers and frames.

## What it does

- Bundle id `Jpro.Sketch-bench`, internal name `Sketchy`, for iPhone and iPad.
- The flow: pick a photo, apply GPUImage filters and styles, compose it on the bench with overlays, text and layers, then share.
- It earns money from in-app purchases and subscriptions (SwiftyStoreKit) and ads (AppLovin MAX). **NodleSDK is already bundled**, so the light paper's Nodle idea was actually built in.
- It is very probably the "SB" of the 2024 SBDAO light paper: [2026-12-11 — Light paper (founder, earlier draft)](https://app.notion.com/p/4331f59942fe812f9dedcc518c79f5d0).

## State

**Live:** it was first released 2014-11-18 and last updated 2026-08-09 (v2.9.9). It costs 99 kr, has 9 ratings and is published by Motion Apps AB. [App Store (SE)](https://apps.apple.com/se/app/jul-stickers-ramar-sketch-b/id937042017). It also has an app page on the Techlära site (`/apps/sketch-bench`).

The code is a private Bitbucket repo, `jayproteam/sketch-bench`, last committed 2026-08-02. Locally it is in `Old dropbox/Xcode stuff/XcodeRepo/Jay Productions/Photo apps/Sketchy`.

## Open-source readiness

- The IAP shared secret and product ids are in `GlobalDefines.swift`. Rotate the secret and move it out of the code before publishing.
- It depends on **SharedMotion**, a private library reused across Motion Apps that is shipped as a nested repo and a prebuilt framework. That library must be open-sourced or replaced.
- NodleSDK and AppLovin are binary SDKs. Check their licences.
- The legacy Carthage and Pods folders should be cleaned up. It has no tests.

## Open questions

- Is SB really Sketch Bench? The founder needs to confirm.
- It's a paid app (99 kr). Would open-sourcing it hurt sales? Should the source be public but the App Store version stay paid?

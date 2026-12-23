---
notion_id: 4331f599-42fe-8118-8c5c-ce3cd9c97c13
icon: "🔁"
properties:
  Name: Brand Lab (Lo-op)
  Pitch: Create animated story videos and branded collages from photos, text and Lottie templates.
  Platform: [iOS]
  Stack: Native iOS, Objective-C + Swift, Lottie, GPUImage3, Firebase, Mixpanel, Google Mobile Ads, subscriptions
  Stage: In store
  App Store version: "2.28"
  Current repo: github.com/oojojjeoo/loop
  Local folder: Old dropbox/Xcode stuff/XcodeRepo/Jay Productions/Photo apps/lo-op (+ Current projects/Loop for assets)
  OSS readiness: Not started
  Licence: TBD
  IP cleared: Needs check
screenshot_size:
  - 480
  - 854
screenshots:
  - file: 1.webp
    alt: Brand Lab, then called Lo-op, showing its template picker with animated story templates for a party, a café and a climbing club
    caption: Start from an animated template.
  - file: 2.webp
    alt: "Brand Lab templates filtered by style, such as Corporate, Artistic and Playful, and by format: square, story or wide"
    caption: "Filter by style and by format: square, story or wide."
  - file: 3.webp
    alt: Brand Lab previewing an animated Ocean Resort story video with a play button
    caption: Preview the animation before you export it.
  - file: 4.webp
    alt: Brand Lab editor adjusting the text, font, colour and shadow of an animated logo slide
    caption: Adjust text, font, colour and shadow.
site:
  name: Brand Lab
  icon: play
  category: MultimediaApplication
  os: iOS
  stack:
    - Native iOS
    - Objective-C
    - Swift
    - Lottie
    - GPUImage3
    - Firebase
    - Mixpanel
    - Google Mobile Ads
    - Subscriptions
  title: "Brand Lab: Story Video Maker and Brand Collage App for iOS"
  description: Make animated story video and branded collages from photos, text and Lottie templates. Brand Lab (formerly Lo-op) is an iOS app going open source.
  h1: "Brand Lab: animated story videos and branded collages"
  lede: Photos, text and motion templates in, a branded story video out.
  what:
    - Brand Lab is an iOS story video maker. Pick photos, add your text, choose an animated Lottie template, and export a story video or a branded collage.
    - It is a native iOS app written in Objective-C and Swift, with GPUImage3 for image processing and Lottie for animation. Brand Lab was first released as Lo-op and is live in the App Store.
  who: Small brands, creators and social media managers who post stories every day, and iOS developers who want to study a shipped Lottie and GPU image pipeline.
  faq:
    - - What is Brand Lab?
      - An iOS app for making animated story videos and branded collages from photos, text and Lottie templates.
    - - Is Brand Lab the same app as Lo-op?
      - Yes. Lo-op was renamed Brand Lab.
    - - Is Brand Lab available now?
      - Yes, it is live in the App Store. The source code is being prepared for release in the open.
    - - Which templates does it use?
      - Animated Lottie templates, combined with your own photos and text.
---
## Pitch

Brand Lab (formerly Lo-op) creates professional-looking animated videos and collages for your brand, from photos, stock media, text, shapes and Lottie animation templates. Output comes in Instagram and Snapchat story sizes.

## What it does

- Bundle id `co.lo-op.lo-op`, internal scheme **Campaign Master**. It is a mixed Objective-C and Swift codebase of about 27k lines, with an Arabic version.
- Templates were made in After Effects and exported to Lottie, in versions for 2–6 images. Assets and marketing material are in `Current projects/Loop`.
- It earns money from subscriptions and ads.

## State

**Live:** Brand Lab first launched on 2018-05-06. App Store Connect confirmed version 2.28 live on 2026-12-23. It is free with subscriptions, has 42 ratings and is published by Motion Apps AB. [App Store (SE)](https://apps.apple.com/se/app/brand-lab-story-video-creator/id1375539591). It has an app page on the Techlära site.

Development is active: a code audit was done on 2026-10-18 (`CODE_AUDIT.md`), and the fixes are on the `code-audit-2026-10` branch.

## Open-source readiness

- 🔴 **Secrets in pushed git history:** an Anthropic API key (used as a filename), the App Store shared secret and a Pexels key. All of them must be **revoked and rotated**, and the app published from a fresh repo without that history.
- Templates and animations were partly made by others (the "Shared Ole & Robb" folder), and music has its own licences. Permission is needed.
- Vendored libraries (GPUImage3, BSImagePicker, DKImagePickerController, Crashlytics) need a licence check.

## Open questions

- Who owns the templates and the music?
- Are there active subscribers who need to be considered?

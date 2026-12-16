---
icon: "🧗"
properties:
  Name: "Climbing Grades"
  Pitch: "Convert between 20+ bouldering, sport and trad climbing grade systems
    with one slider."
  Platform: [ iOS ]
  Stage: In store
  Release status: Live
  App Store version: "1.5"
  Local folder: "Old dropbox/Xcode stuff/XcodeRepo/Jay Productions/ClimbingGrades"
  OSS readiness: In progress
  Licence: TBD
  IP cleared: "Yes"
  Notes: "App Store name: \"Climbing Grades Converter\". Also has an Apple Watch app."
screenshot_size: [ 480, 853 ]
screenshots:
  - file: 1.webp
    alt: "Climbing Grades on iPhone: comparing route grades, French 9c next to
      American 5.15d"
    caption: "From 3 / 5.3 up to 9c / 5.15d."
  - file: 2.webp
    alt: "Climbing Grades on iPhone: comparing boulder grades, Font 7C+ next to V10"
    caption: "Bouldering scales side by side."
  - file: 3.webp
    alt: "Climbing Grades on iPhone: comparing route grades, French 7a next to
      American 5.11d, with a grade slider"
    caption: "One slider moves every scale."
  - file: 4.webp
    alt: "Climbing Grades on iPhone: an info page about the American Hueco V-scale"
    caption: "Read the story of each scale."
site:
  icon: mountain
  category: SportsApplication
  os: iOS, watchOS
  stack:
    - Native iOS
    - watchOS
  title: "Climbing Grades Converter: Bouldering, Sport & Trad Grades"
  description: "Convert climbing grades between 20+ bouldering, sport and trad
    systems with one slider: Font, V-scale, French, YDS, UIAA, British. Going
    open source."
  h1: "Climbing Grades: convert any climbing grade with one slider"
  lede: "Font to V, French to YDS, on your phone or your wrist."
  what:
    - "Climbing Grades converts climbing grades between more than 20 systems for
      bouldering, sport and trad: Fontainebleau, the V-scale, French, Yosemite
      Decimal (YDS), UIAA, British, Dankyu and more. Move one slider and every
      scale moves with it, from French 3 / 5.3 up to 9c / 5.15d."
    - "Tap the info button on a scale to read where it comes from and how it
      works. You choose the systems you use, and it runs on iPhone, iPad and
      Apple Watch. Climbing Grades has been live in the App Store since 2016."
  who: "Climbers visiting a crag or gym that uses an unfamiliar scale, and route
    setters who post grades in more than one system. Also developers who want a
    small, useful app to maintain."
  faq:
    - - What are climbing grades?
      - "Ratings of how hard a boulder problem or route is. Different countries
        and styles use different scales, so the same climb can be 7a, 5.11d or
        VII+."
    - - Which grade systems does it convert?
      - "More than 20, including Fontainebleau, V-scale, French, YDS, UIAA,
        British, and Japanese Dankyu."
    - - Does it work on Apple Watch?
      - Yes. Climbing Grades runs on iPhone, iPad and Apple Watch.
    - - Is Climbing Grades available now?
      - Yes, it is live in the App Store as Climbing Grades Converter. The
        source code is being prepared for release in the open.
notion_id: 4351f599-42fe-8184-b80d-ce9b3ab708fc
---
## Pitch

Convert between 20+ bouldering, sport and trad climbing grade systems with one slider.

## What it does

- Converts climbing grades between bouldering, sport and trad systems, more than 20 in all, including Fontainebleau, V-scale, British, Dankyu and Yosemite Decimal.
- A grade slider flips between scales; you pick the systems and modes you use.
- Runs on iPhone, iPad and Apple Watch.

## Tech stack

Swift. The iPhone app is UIKit and storyboards, and the watch app is SwiftUI. No third-party packages are in the current tree. fastlane is in the repo. Copyright headers say jayproductions, 2016.

## State

**Live** in the App Store as "Climbing Grades Converter": first released 2016-05-13. Version 1.5 is the live version as of 2026-12-16 (App Store Connect). Version 1.6 (build 2), with the audit fixes and the rewritten grade descriptions, was submitted for review the same day. It is free and published by Motion Apps AB. It has an app page on the Techlära site.

## Open-source readiness

Playbook started 2026-12-15. Not ready to publish. The repo has no remote, and six commits, all by the founder.

**Rights.** The founder confirmed on 2026-12-16 that jayproductions, Johannes Olsson and Motion Apps AB are his, and that he can license the code. Headers say jayproductions (2016). One file, copied from Quick Reminder, says Johannes Olsson (2015). The info screen links jayproductions.se and the Motion Apps AB developer page.

**Essays.** Rewritten 2026-12-16 in our own words. The old texts kept Wikipedia reference numbers and matched the old "Grade (climbing)" article. The grade labels were left as they are. The source stays private until the founder says to publish it.

**Images.** `start_bg.jpg` is a photo of a real climber. The other backgrounds are photographs too, and none of them has a licence or a model release in the repo. The Facebook, Instagram, Twitter and YouTube button images are those companies' marks. The Crag Explorers video and logo are a promo for the founder's other project.

**Secrets.** The current tree has no Fabric key. It was in `Info.plist` until `8ce15ad` removed it, so it is still in the parent commit. Crashlytics and Fabric binaries, and `xcuserdata` with local account names, were committed and later removed. `fastlane/Appfile` still has an Apple ID email. gitleaks scanned all six commits and reported nothing; it does not catch that Fabric key. Publish a new repo with one commit, not this history. Treat the Fabric key as dead (Fabric shut down in 2020).

**Licence and publish.** Not started. The founder said on 2026-12-16 not to publish the source yet. A public repo would still need a photo and icons we can ship, and a fresh commit, because the old history holds a Fabric key.

## Distribution

- App Store (iOS). On appcollective.dev at /apps/climbing-grades/, with a blog post (added 2026-12-12).

## Open questions

- Are the grade tables still correct? The labels are ordinary grade names. The essays were rewritten on 2026-12-16.

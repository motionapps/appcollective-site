---
icon: "📈"
properties:
  Name: "SLog"
  Pitch: "Uses the phone's gyroscope to visualise and track intimate sessions over
    time."
  Platform: [ iOS ]
  Stage: In store
  Release status: Live
  App Store version: "1.2.1"
  Local folder: "Old dropbox/Xcode stuff/XcodeRepo/Jay Productions/SexLog"
  OSS readiness: Not started
  Licence: TBD
  IP cleared: Needs check
screenshot_size: [ 392, 696 ]
screenshots:
  - file: 1.webp
    alt: "SLog on iPhone: a session in progress with a live motion graph and a
      timer"
    caption: "A live graph while the session runs."
  - file: 2.webp
    alt: "SLog on iPhone: statistics screen with number of sessions, total time,
      average time and longest time"
    caption: "Your stats at a glance."
  - file: 3.webp
    alt: "SLog on iPhone: a saved session with its duration, a motion and sound
      graph and a quality rating"
    caption: "Every session, charted."
  - file: 4.webp
    alt: "SLog on iPhone: statistics by country, with flags for Brazil, Canada,
      Sweden and Austria"
    caption: "Statistics by country."
site:
  icon: chart
  category: HealthApplication
  os: iOS
  stack:
    - Native iOS
  title: "SLog: Sex Tracking App and Intimacy Journal for iPhone"
  description: "SLog is a sex tracking app for iPhone: it uses the phone’s motion
    sensor to chart a session’s rhythm and length, and shows your stats over
    time."
  h1: "SLog: a sex tracking app that turns intimacy into simple stats"
  lede: "A discreet log of your intimate life, charted over time."
  what:
    - "SLog is a sex tracking app for iPhone. Start a session and it uses the
      phone’s gyroscope, together with sound level, to chart movement and
      intensity in real time. Afterwards you see the duration and a graph of the
      session, and you can add a rating and who it was with."
    - "Over time, SLog builds statistics: the number of sessions, total and
      average time, the longest session, and top lists. It is a paid app, live
      in the App Store since 2014."
  who: "Adults who are curious about their own patterns, and couples who like to
    track intimacy the way they track sleep or exercise. Also developers
    interested in what a phone’s motion sensors can measure."
  faq:
    - - What is SLog?
      - "A sex tracking app for iPhone that charts a session with the phone’s
        motion sensor and keeps statistics over time."
    - - What does SLog record?
      - "Movement and sound level during a session, its duration, your rating
        and, if you add it, who it was with."
    - - What must change before the code is public?
      - "SLog handles intimate personal data, so how it stores that data will be
        reviewed before the source is released."
    - - Is SLog available now?
      - Yes, it is a paid app in the App Store. The source code is being
        prepared for release in the open.
notion_id: 4351f599-42fe-81ab-b45f-db6fdef839c6
---
## Pitch

Uses the phone's gyroscope to visualise and track intimate sessions over time.

## What it does

- Uses the phone's gyroscope to measure a session's intensity, duration and volume.
- Shows sessions over time, per partner, with stats and top lists.

## Tech stack

Not yet checked: native iOS app from the Motion Apps catalogue.

## State

**Live** in the App Store as "SLog - Sex Activity Tracker": first released 2014-12-09 and last updated 2016-12-01 (v1.2.1). It costs 499 kr and is published by Motion Apps AB. It has an app page on the Techlära site. Facts from the public App Store lookup (SE) on 2026-12-12.

## Open-source readiness

- Not started. Run the Open-sourcing Playbook: check IP, secrets and third-party assets first.

## Distribution

- App Store (iOS). On appcollective.dev at /apps/slog/, with a blog post (added 2026-12-12).

## Open questions

- Which stack is it built with, and does it still build on current iOS?
- It handles intimate personal data: where is it stored, and what must change before the code is public?
- One App Store screenshot was held back: it shows photos of real people as a list of sex partners. Check before using it anywhere.

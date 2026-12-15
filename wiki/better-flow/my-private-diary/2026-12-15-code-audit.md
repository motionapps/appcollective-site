---
date: 2026-12-15
part: my-private-diary
kind: audit
surface: "CODE_AUDIT.md in the app folder (MyDiaries)"
metric:
source:
baseline:
change: "First code audit of My Private Diary: 2 Critical, 8 High, 26 Medium, 12 Low (48 findings)."
because: "The app folder had no CODE_AUDIT.md. The store listing and site page could not be changed today (see notes)."
check:
status: done
live_on:
check_on:
result:
runner: claude
commit:
---
Second run of the day, started by hand. The first was copy-quick. No check was due: the four earlier records are all `done`.

Tools today: OpenSEO on localhost:3001 was down (connection refused). ASO Atlas worked. `verify_auth` worked for this app.

Picked My Private Diary because it is the next part alphabetically with no record. Color Rise comes first but has no `Local folder`, so a store listing and an audit are not allowed, and its site page needs OpenSEO.

Why an audit today:
- store-listing: skipped (blocked). A 1.36 version is already being prepared in App Store Connect and this run didn't make it. ASO Atlas also has no impressions or page views for the app, so there is no baseline.
- site-page: skipped (blocked). OpenSEO was down.
- audit: allowed.

The audit (`ios-code-audit` skill) was done in one pass, not with three parallel agents. The app is Objective-C and UIKit, not Swift.

- Critical §5.1: an open chapter is not saved when the app goes to the background, so new text is lost if iOS ends the app. Reproduced on iOS 18.6.
- Critical §4.1: a build made with Xcode 27 crashes at launch on iOS 27, because the app has no scene lifecycle. Reproduced on iOS 27.0. The live 1.35 was built with an older SDK. This is the same problem as in Collage Collection 4.0.2 build 1.
- High: deleted stories leave their text in the database (§6.1, reproduced); media file names can repeat (§5.2); an unreadable database crashes every launch (§5.3); pinning multiplies gestures (§5.4, reproduced); Camera opens the video library after a video pick (§5.5); external links do nothing on iOS 18 and later (§4.2, reproduced); Facebook and Twitter sharing relies on a removed iOS feature (§4.3); the 1024 px icon and the privacy manifest are missing (§4.4).
- The prepared 1.36 should wait for §4.1, §4.2 and §4.4.
- Simulator build (Debug, generic destination): BUILD SUCCEEDED, 211 unique warnings. It is Intel-only, so iOS 27 refuses to install it. The run-time tests used a temporary arm64 copy with Fabric and Crashlytics stubbed, in two temporary simulators that were deleted afterwards.
- Not tested: real video playback, the camera, the microphone, and migration from a real 1.35 database.
- The report is in the app folder and not committed. No app code was changed and nothing was pushed from the app repo.

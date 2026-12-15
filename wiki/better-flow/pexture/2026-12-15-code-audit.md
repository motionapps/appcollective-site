---
date: 2026-12-15
part: pexture
kind: audit
surface: "CODE_AUDIT.md in the app folder (Photo apps/Pexture)"
metric:
source:
baseline:
change: "First code audit of Pexture: 2 Critical, 7 High, 16 Medium, 10 Low (35 findings)."
because: "The app folder had no CODE_AUDIT.md. The store listing and site page could not be changed today (see notes)."
check:
status: done
live_on:
check_on:
result:
runner: cursor
commit:
---
No check was due. The earlier records are all `done`.

Tools today: OpenSEO is up on localhost:3001 (health ok, Search Console configured), but its MCP sign-in only works in the Cursor desktop app, which this session cannot do. ASO Atlas needs the same desktop sign-in. No store number and no Search Console number were read. Nothing was guessed.

Picked Pexture because no part had a record yet except brand-lab, climbing-grades, collage-collection (all 2026-12-13), copy-quick, and my-private-diary (both 2026-12-15), so the rest tied and Color Rise is first alphabetically. Color Rise has no `Local folder`, so a store listing and an audit are not allowed, and its site page needs OpenSEO. Pexture is next.

Why an audit today:
- store-listing: the app is live (last update 2021-02-04, outside the 28-day window) and the local folder exists, but the change needs an ASO Atlas baseline. ASO Atlas was not signed in. Skipped (blocked).
- site-page: OpenSEO's MCP was not signed in, so there is no Search Console baseline. Skipped (blocked).
- audit: allowed. No `CODE_AUDIT.md` in the app folder.

The audit (`ios-code-audit` skill, three parallel passes, Criticals checked by hand). The app is Objective-C and UIKit, with a vendored Swift image picker. Carthage, Crashlytics, Fabric, Google, and `Libraries/` were left out.

- Critical §4.1: a build made with Xcode 27 aborts at launch on iOS 27 because the app has no scene lifecycle. Reproduced on the iOS 27 simulator (iPhone 18 Pro). Same failure as Collage Collection 4.0.2 and My Private Diary §4.1.
- Critical §5.1: the iPad Store Twitter button calls `twitterButton:`, and `StoreViewController` has no such method. Confirmed in the storyboard. Not tapped, because the simulator run aborted at launch.
- High: the project does not build on Xcode 27 until the deployment target is raised from 12.0 (§4.2; the audit build used an override to 15.0 and then succeeded); the photo chooser opens on every appearance (§5.2); Camera is offered with no availability check (§5.3); a failed product request never stops the store spinner (§5.4); buy buttons use product array order (§5.5); ATS is off with no in-app HTTP load (§6.1); the app has no privacy manifest (§6.2).
- The report is in the app folder and not committed. No app code was changed and nothing was pushed from the app repo. The `Pexture new WIP` folder was not audited.

---
date: 2026-12-13
part: collage-collection
kind: audit
surface: "CODE_AUDIT.md in the app folder (Photo apps/collage-collection)"
metric:
source:
baseline:
change: "First code audit of Collage Collection: 2 Critical, 14 High, 23 Medium, 29 Low (68 findings)."
because: "The app folder had no CODE_AUDIT.md. The store listing and site page could not be changed today (see notes)."
check:
status: done
live_on:
check_on:
result:
runner: claude
commit:
---
Picked Collage Collection because, after Brand Lab and Climbing Grades, no other part had a record yet, so they tied and it comes first alphabetically.

Why an audit today:
- store-listing: allowed by the rules (4.0.1 is live, no editable version, last release 2026-08-11), but there is no baseline. ASO Atlas (app id 6536) has sales data only from 2026-12-08 and no App Store Connect analytics report, so impressions, product page views and conversion are missing. Skipped (blocked), so no number was guessed.
- site-page: Search Console still returns no rows for appcollective.dev (last 3 months, by page). Skipped (blocked).
- audit: allowed. No `CODE_AUDIT.md` in the app folder.

`fastlane verify_auth app:collage-collection` needs `scheme:"Collage Collection"`: the project has 16 schemes (pack targets and Dropbox conflict copies), and the lane can't pick one by itself.

The audit (`ios-code-audit` skill, three parallel review passes, Criticals checked by hand):
- Build: the app cannot be built for the simulator on this Apple Silicon Mac (§4.10). The Carthage frameworks have no arm64-simulator slice, and the "Carthage Copy Frameworks" script calls an Intel `carthage`. Built for x86_64, every file compiles; 65 unique warnings. Until §4.10 is fixed, a `code-fix` for this app can't pass the simulator build step.
- Critical §5.1: Background selected → Filter → Cancel crashes on templates with fewer than 6 photos.
- Critical §5.2: Filter → Normal on a Noteboard/Blackboard sticker crashes.
- High: Restore doesn't unlock products without hosted content but says it worked (§5.4); picking several photos overwrites the first (§5.6); Info screen links dead on iOS 18+ (§4.1); the editor leaks on every collage (§3.1); full-resolution photos fetched synchronously on the main thread (§7.1); Store spinner and download overlay never stop (§5.8, §3.4); packs depend on deprecated Apple-hosted IAP content (§4.3); no UIScene lifecycle (§4.2).
- The report is in the app folder and not committed. The app repo has a remote (`motionapps/collage-collection`); nothing was pushed.

Setup: Collage Collection is already tracked in ASO Atlas (id 6536, App Store Connect connected, analytics report not set up).

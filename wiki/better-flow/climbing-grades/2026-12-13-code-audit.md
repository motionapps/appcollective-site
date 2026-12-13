---
date: 2026-12-13
part: climbing-grades
kind: audit
surface: "CODE_AUDIT.md in the app folder (ClimbingGrades)"
metric:
source:
baseline:
change: "First code audit of Climbing Grades: 0 Critical, 2 High, 9 Medium, 21 Low (32 findings)."
because: "The app folder had no CODE_AUDIT.md. The store listing and site page could not be changed today (see notes)."
check:
status: done
live_on:
check_on:
result:
runner: claude
commit:
---
Picked Climbing Grades because, after Brand Lab, no part had a record yet, so they tied and it comes first alphabetically.

Why an audit today:
- store-listing: not allowed. Version 1.5 is already WAITING_FOR_REVIEW (build 1 VALID), and this run did not make it (`fastlane verify_auth`).
- site-page: OpenSEO was up, but Search Console returned no rows for appcollective.dev (28 days and 3 months, whole site and /apps/climbing-grades/). The property was only verified on 2026-12-13, so there is no baseline yet. Skipped, so no number was guessed.
- audit: allowed. No `CODE_AUDIT.md` in the app folder.

The audit (`ios-code-audit` skill, done inline: about 2,300 live lines):
- Simulator build (Debug, one iPhone simulator): BUILD SUCCEEDED, 8 deprecation warnings. A build for the generic iOS Simulator destination fails on the watch AppIcon set (§5.8).
- High §5.1: a favourite of British Tech or British Adjectival route grades comes back as the other scale after relaunch. The route array order doesn't match the ids, and the favourite is restored by index.
- High §6.1: ATS is off (`NSAllowsArbitraryLoads`), and nothing needs it. Same finding as Brand Lab's §6.6.
- Medium: the star (compare favourite) is restored from the wrong list (§5.2), the watch gets data only while reachable (§5.3), the slider reads without a guard (§5.4), a Fabric API key with Crashlytics and MoPub kits is still in Info.plist (§6.2), there are no accessibility labels (§8.1), 14 Dropbox conflict copies are tracked in git (§9.1), there are unlinked Fabric frameworks (§9.2), and scale ids are loose integers (§9.6).
- The report is in the app folder and not committed. The app repo has no remote.

Update, later on 2026-12-13: on request, every finding was fixed in one go, outside the daily run (app repo commit `8ce15ad` on master, not pushed). Each finding in `CODE_AUDIT.md` now has a Status line. With no open Critical or High finding left, a `code-fix` is not allowed for this part until the next audit. The fixes ship with the release after 1.5.

Setup: Climbing Grades is already tracked in ASO Atlas (id 6533, App Store Connect data connected).

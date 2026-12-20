---
date: 2026-12-20
part: slog
kind: audit
surface: "CODE_AUDIT.md in the app folder (SexLog)"
metric:
source:
baseline:
change: "First code audit of SLog: 2 Critical, 17 High, 31 Medium, 12 Low (62 findings)."
because: "The app folder had no CODE_AUDIT.md. Color Rise and the site could not be changed today (see notes)."
check:
status: done
live_on:
check_on:
result:
runner: cursor
commit:
---
No check was due. Every earlier record is `done`.

`git pull --rebase --autostash`: already up to date.

Tools today: OpenSEO answers on localhost:3001, but its MCP sign-in only works in the Cursor desktop app, which this session cannot do. ASO Atlas needs the same sign-in. `fastlane verify_auth app:slog scheme:SLog` worked: live 1.2.1, editable 1.2.2 PREPARE_FOR_SUBMISSION, build 2 VALID. No store number and no Search Console number were read. Nothing was guessed.

Picked SLog because the parts with no record (color-rise, site, slog) tie as oldest, and Color Rise is first alphabetically. No action was allowed for Color Rise:
- store-listing and audit: not allowed, the record has no `Local folder`.
- code-fix: no `CODE_AUDIT.md`.
- site-page: allowed by the rules (it has a `site:` block), but the change needs an OpenSEO baseline, and OpenSEO's MCP was not signed in. Skipped (blocked).
- setup: ASO Atlas `list_tracked_apps` could not be read. The 2026-12-13 log says the store apps were already tracked.

The part `site` is next. Its only action needs OpenSEO. Skipped (blocked).

So the run took SLog. Why an audit:
- store-listing: the app is live (last update 2016-12-01, outside the 28-day window) and the local folder exists, but 1.2.2 is already being prepared and this run did not make it. The change also needs an ASO Atlas baseline. ASO Atlas was not signed in. Skipped (blocked).
- site-page: no Search Console baseline, OpenSEO's MCP not signed in. Skipped (blocked).
- audit: allowed. No `CODE_AUDIT.md` in the app folder.
- setup: not re-checked, ASO Atlas not signed in.

The audit (`ios-code-audit` skill, three parallel passes, Critical findings checked by reading the cited lines). About 6,400 first-party Objective-C `.m` lines. Libraries internals, Crashlytics, Fabric, MoPub, and the sibling folder `SexLog kopia` were left out.

- Simulator build (Debug, iOS 27): every first-party file compiled, then the link failed because `Crashlytics.framework` has no simulator slice (§4.2). Unsigned generic iOS device build: BUILD SUCCEEDED. The app was not launched.
- Critical §5.1: on a cold launch the passcode is presented only from the Create Session tab. Sessions, partner profiles, statistics and settings load with no gate. Confirmed in the storyboard and the view controllers. Not tapped, because the simulator did not link.
- Critical §5.2: the PIN is stored as an integer, so `0000` matches an unset key. Confirmed in `PasscodeViewController.m`.
- High: no scene lifecycle (§4.1, not run); hard-coded version 1.2.2 and no `MARKETING_VERSION` (§4.3); photo viewer can crash when a file is missing (§5.3); passcode can be switched off without the PIN (§5.4); buy buttons use product-array order (§5.5); delete leaves photo files (§5.6); the PIN is in `NSUserDefaults` (§6.1); intimate records sit in Documents (§6.2).
- A Fabric API key is in `SLog-Info.plist` (§6.6). The value is not in the report. Fabric shut down in 2020.
- The report is in the app folder and not committed. No app code was changed and nothing was pushed from the app repo.

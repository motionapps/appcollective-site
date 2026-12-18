---
date: 2026-12-18
part: sketch-bench
kind: audit
surface: "CODE_AUDIT.md in the app folder (Photo apps/Sketchy)"
metric:
source:
baseline:
change: "First code audit of Sketch Bench: 0 Critical, 9 High, 26 Medium, 7 Low (42 findings)."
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

Tools today: OpenSEO answers on localhost:3001, but its MCP sign-in only works in the Cursor desktop app, which this session cannot do. ASO Atlas needs the same sign-in. No store number and no Search Console number were read. Nothing was guessed.

Picked Sketch Bench because the parts with no record (color-rise, site, sketch-bench, slog) tie as oldest, and Color Rise is first alphabetically. No action was allowed for Color Rise:
- store-listing and audit: not allowed, the record has no `Local folder`.
- code-fix: no `CODE_AUDIT.md`.
- site-page: allowed by the rules (it has a `site:` block), but the change needs an OpenSEO baseline, and OpenSEO's MCP was not signed in. Skipped (blocked).
- setup: ASO Atlas `list_tracked_apps` could not be read. The 2026-12-13 log says the store apps were already tracked.

The part `site` is next. Its only action needs OpenSEO. Skipped (blocked).

So the run took Sketch Bench. Why an audit:
- store-listing: the app is live (last update 2026-08-09, outside the 28-day window) and the local folder exists, but the change needs an ASO Atlas baseline. ASO Atlas was not signed in. Skipped (blocked).
- site-page: no Search Console baseline, OpenSEO's MCP not signed in. Skipped (blocked).
- audit: allowed. No `CODE_AUDIT.md` in the app folder.
- setup: not re-checked, ASO Atlas not signed in.

The audit (`ios-code-audit` skill, three parallel passes, High findings checked by reading the cited lines). About 3,300 first-party Objective-C lines plus 180 Swift lines. GPUImage, Carthage, Pods, SharedMotion, and InfColorPicker internals were left out.

- The workspace has no schemes. Debug build of the `Sketch bench` project scheme for the iOS Simulator: every file compiled, then the link failed because `libGPUImage.a` has no simulator slice (§4.1). The app was not launched.
- High §5.1: an expired subscription still sets the permanent Pro flag, and nothing clears it. Confirmed in `AppDelegate.swift`.
- High §5.2: Restore unlocks on any restored transaction. §5.3: a transaction finished at launch does not unlock. §5.4: the paywall sells `all_content_sketch_bench` and launch verifies the monthly and yearly ids.
- High §3.1: StoreKit callbacks update the paywall off the main queue. §7.1: filters, sliders, and the bench blur run on the main thread.
- High §6.1: ATS allows arbitrary loads. §6.2: the App Store shared secret is not in git (`Secrets.xcconfig` is ignored) but is injected into the built Info.plist. The value is not in the report.
- A tracked `GoogleService-Info.plist` was proposed as Critical and demoted to Medium (§6.3). It is a Firebase client key, and `.gitignore` already names the file. The value is not in the report.
- The scene delegate and both storyboards are present, so this report does not claim an iOS 27 launch crash. It was not run.
- The report is in the app folder and not committed. No app code was changed and nothing was pushed from the app repo.

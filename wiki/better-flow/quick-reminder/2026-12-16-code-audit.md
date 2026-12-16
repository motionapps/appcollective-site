---
date: 2026-12-16
part: quick-reminder
kind: audit
surface: "CODE_AUDIT.md in the app folder (QuickReminder)"
metric:
source:
baseline:
change: "First code audit of Quick Reminder: 1 Critical, 7 High, 16 Medium, 9 Low (33 findings)."
because: "The app folder had no CODE_AUDIT.md. Color Rise, the oldest part, has no local folder, and a store listing or a site page needs a metric this run could not read (see notes)."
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

Picked Quick Reminder because the parts with no record (color-rise, quick-reminder, site, sketch-bench, slog) tie as oldest, and Color Rise is first alphabetically. No action was allowed for Color Rise:
- store-listing and audit: not allowed, the record has no `Local folder`.
- code-fix: no `CODE_AUDIT.md`.
- site-page: allowed by the rules (it has a `site:` block), but the change needs an OpenSEO baseline, and OpenSEO's MCP was not signed in. Skipped (blocked).
- setup: ASO Atlas `list_tracked_apps` could not be read. The 2026-12-13 log says the store apps were already tracked.

So the run took the next part, Quick Reminder. Why an audit:
- store-listing: the app is live (last update 2017-04-19, outside the 28-day window) and the local folder exists, but the change needs an ASO Atlas baseline. ASO Atlas was not signed in. Skipped (blocked).
- site-page: no Search Console baseline, OpenSEO's MCP not signed in. Skipped (blocked).
- audit: allowed. No `CODE_AUDIT.md` in the app folder.
- The part `site` was not reached. Its only action needs OpenSEO.

The audit (`ios-code-audit` skill, three parallel passes, Critical checked by reading the cited lines). About 1,800 first-party Swift lines. Crashlytics and Fabric internals were left out. The sibling folder `QuickReminder kopia 3` was not opened.

- Simulator build (Debug, iOS 27, iPhone 18 Pro): every Swift file compiled, then the link failed because `Crashlytics.framework` has no simulator slice (§4.3). Unsigned generic iOS device build: BUILD SUCCEEDED. The app was not launched.
- Critical §5.1: after the last reminder is deleted, a reused empty row can still swipe into `alarmItems[0]`. Confirmed by reading the cell and the empty-row path. Not tapped, because the simulator did not link.
- High: no scene lifecycle, so a build from this SDK is the same shape that aborts at launch on iOS 27 (§4.1, not run); reminders still use `UILocalNotification` (§4.2, deprecated, still compiles); tapping a notification does not show the reminder unless the app is already active (§5.2); `saveData` deletes the archive before writing the new one (§5.3); the scheduled sound is an mp3, which the notification API does not play (§5.4); delete force-unwraps the row index (§5.5).
- A Fabric API key is in `Info.plist` (§6.1). The value is not in the report. Fabric shut down in 2020.
- Local `MARKETING_VERSION` is 1.1. The live App Store version in the wiki is 1.0.
- The report is in the app folder and not committed. No app code was changed and nothing was pushed from the app repo.

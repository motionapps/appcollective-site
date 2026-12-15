---
date: 2026-12-15
part: photos-in-maps
kind: audit
surface: "CODE_AUDIT.md in the app folder (Photo apps/photos-in-maps)"
metric:
source:
baseline:
change: "First code audit of Photos in Maps: 2 Critical, 9 High, 15 Medium, 18 Low (44 findings)."
because: "The app folder had no CODE_AUDIT.md. Color Rise, the first part in line, and the store listing and site page of Photos in Maps could not be changed today (see notes)."
check:
status: done
live_on:
check_on:
result:
runner: grok-bot
commit:
---
No check was due. The earlier records are all `done`.

Run started by hand from Grok Bot on the user's request ("run the next step of Better Flow"), not by the scheduled job. `git pull --rebase --autostash`: already up to date.

Tools today: OpenSEO answers on localhost:3001, but its MCP returns 401 and `cursor-agent mcp list` shows both `openseo` and `asoatlas` as `requires_authentication`. No store number and no Search Console number were read. Nothing was guessed.

Picked Color Rise first: parts with no record (color-rise, photos-in-maps, quick-reminder, site, sketch-bench, slog) tie as oldest, and Color Rise is first alphabetically. No action was allowed for it today:
- store-listing and audit: not allowed, the record has no `Local folder`.
- code-fix: no `CODE_AUDIT.md` to fix from.
- site-page: allowed by the rules (it has a `site:` block and a blog post), but the change needs an OpenSEO baseline, and OpenSEO's MCP was not signed in. Skipped (blocked).
- setup: Color Rise is live, but ASO Atlas `list_tracked_apps` could not be read (not signed in), so tracking was not checked.

So the run took the next part, Photos in Maps. Why an audit:
- store-listing: the app is live and the local folder exists, but the change needs an ASO Atlas baseline. ASO Atlas was not signed in. Skipped (blocked).
- site-page: no Search Console baseline, OpenSEO not signed in. Skipped (blocked).
- audit: allowed. No `CODE_AUDIT.md` in the app folder.
- setup (ASO Atlas tracking): not checked, ASO Atlas not signed in.

The audit (`ios-code-audit` skill, done inline: about 7,000 first-party Objective-C lines). GPUImage, MKStoreKit internals, Crashlytics, Fabric and Carthage were left out.

- Builds with Xcode 27: for the iOS 27 simulator every file compiles, then the link fails because `Crashlytics.framework` has no simulator slice (§4.2). For a generic iOS device, unsigned: BUILD SUCCEEDED. The app was not launched.
- Critical §4.1: no scene lifecycle, so a build from this SDK should abort at launch on iOS 27, like Pexture and My Private Diary §4.1. Inferred from the Info.plist, not run (see above).
- Critical §6.1: the App Store shared secret is in `MKStoreKitConfigs.plist`, tracked in git (Bitbucket remote) and copied into the app bundle. It should be rotated in App Store Connect. The value is not in the report.
- High: Restore Purchases never unlocks Pro (§5.1); opening the Pro view can start a purchase by itself (§5.2); a purchase from the editor is charged but never recorded (§5.3); Pro unlocks nothing, because the ads were removed (§5.4); `Info.plist` hard-codes version 1.67, so bumping `MARKETING_VERSION` does nothing and the live version is 1.6.7 (§5.5); `openURL:` does nothing on iOS 18+, so all outside links and the rate button are dead (§4.3); Facebook and Twitter share buttons can never work (§4.4); ATS is off (§6.2); dead Fabric SDK blocks the simulator build (§4.2).
- A store release of this app needs §4.1, §4.2 and §5.5 first.
- The report is in the app folder and not committed. No app code was changed and nothing was pushed from the app repo.

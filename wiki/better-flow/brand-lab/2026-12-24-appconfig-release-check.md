---
date: 2026-12-24
part: brand-lab
kind: code-fix
surface: "Campaign Master Release build phase (AppConfig placeholders)"
metric:
source: CODE_AUDIT.md §6.5
baseline:
change: "A Release build fails when AppConfig.swift is missing or still has YOUR_ placeholders."
because: "§6.5 is the first open High finding the run can fix alone. The open Criticals (§6.1, §6.2) need keys rotated and pushed history rewritten, which is for a human. Nothing failed the build when the gitignored AppConfig still had placeholder keys, so a Release archive could ship with a dead Pexels key."
check:
status: done
live_on:
check_on:
result:
runner: cursor
commit: 61296408
---
No check was due. Every earlier record is `done`.

`git pull --rebase --autostash`: already up to date.

Tools today: OpenSEO on localhost:3001 was down (connection refused). ASO Atlas needs a sign-in this session cannot do. `fastlane verify_auth` worked for climbing-grades, my-private-diary, photos-in-maps, sketch-bench, slog, brand-lab, pexture and collage-collection. Quick Reminder needed `scheme:"Quick Remind"`. Copy Quick's local folder is under `~/Documents` and this session cannot read it. No store number and no Search Console number were read. Nothing was guessed.

Picked Brand Lab after skipping the older parts:
- color-rise: no record, first alphabetically. No `Local folder`. Site page needs OpenSEO. Skipped (blocked).
- ravens-record: no record. Web only, so no store listing, audit or code fix. Site page needs OpenSEO. Skipped (blocked).
- site: no record. Its only action needs OpenSEO. Skipped (blocked).
- climbing-grades (2026-12-13): live 1.5 released 2026-12-14, inside 28 days, so store-listing is not allowed. Site page needs OpenSEO. Audit is 11 days old. Both High findings are marked fixed. No action allowed.
- copy-quick (2026-12-15): store-listing needs ASO Atlas; site-page needs OpenSEO; audit is 9 days old. A code-fix is allowed by the record, but `~/Documents/ReactPages/Copy4` cannot be read in this session. Skipped (blocked).
- my-private-diary (2026-12-15): 1.36 is already PREPARE_FOR_SUBMISSION. Store listing needs ASO Atlas. Site page needs OpenSEO. Audit is 9 days old. The working tree already contains fixes for every Critical and High finding, and Crashlytics still excludes arm64 from the simulator, so a code-fix cannot be built and launched there. Skipped (blocked).
- photos-in-maps (2026-12-15): 1.6.8 is already PREPARE_FOR_SUBMISSION. Store listing needs ASO Atlas. Site page needs OpenSEO. Audit is 9 days old. Crashlytics is device-only, so a code-fix cannot pass the simulator build. Skipped (blocked).
- quick-reminder (2026-12-16): 1.1 is already PREPARE_FOR_SUBMISSION. Store listing needs ASO Atlas. Site page needs OpenSEO. Audit is 8 days old. Crashlytics is device-only, so a code-fix cannot pass the simulator build. Skipped (blocked).
- sketch-bench (2026-12-18): 2.9.10 is already PREPARE_FOR_SUBMISSION. Store listing needs ASO Atlas. Site page needs OpenSEO. `libGPUImage.a` is device-only, so a code-fix cannot pass the simulator build. Skipped (blocked).
- slog (2026-12-20): 1.2.2 is already PREPARE_FOR_SUBMISSION. Store listing needs ASO Atlas. Site page needs OpenSEO. Crashlytics is device-only, so a code-fix cannot pass the simulator build. Skipped (blocked).

Brand Lab is next (2026-12-22). Why a code fix:
- store-listing: live 2.29 released 2026-12-23, inside 28 days. Skipped.
- site-page: OpenSEO was down. Skipped (blocked).
- audit: not allowed. `CODE_AUDIT.md` was updated 2026-12-22.
- code-fix: allowed. Open Criticals §6.1 and §6.2 need a human. §6.5 is the first open High the run can fix alone.

The fix:
- `scripts/check_appconfig_release.sh` runs first on the Campaign Master target. Debug exits immediately. Release stops if `AppConfig.swift` is missing or still contains `YOUR_` placeholders, and it does not print the values.
- Isolated checks: Debug passed, Release failed on the current placeholders, Release failed when the file was missing, and Release passed on a file with no placeholders.
- A Release device build failed on that check. A Debug simulator build succeeded. Launched on iPhone 18 Pro (iOS 27) to the template picker.
- Committed on the app repo's `master` as `61296408`, not pushed. `AppConfig.swift` stays gitignored. It ships with the next store release after 2.29.


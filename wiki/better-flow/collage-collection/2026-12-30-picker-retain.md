---
date: 2026-12-30
part: collage-collection
kind: code-fix
surface: "CollageViewController.m presentImagePicker"
metric:
source: CODE_AUDIT.md §3.1
baseline:
change: "The photo picker blocks use weakSelf, and the picker property is cleared when the picker finishes, so the editor is not kept alive."
because: "§3.1 is the first open High finding. The two Criticals are already marked fixed. The select block captured self strongly, so editor → imagePicker → block → editor kept every collage that got photos in memory."
check:
status: done
live_on:
check_on:
result:
runner: cursor
commit: 931a5e8
---
No check was due. Every earlier record is `done`.

`git pull --rebase --autostash`: already up to date.

Tools today:
- OpenSEO answers on localhost:3001, but its MCP needs a sign-in this session cannot do.
- ASO Atlas needs the same sign-in. Tracking was not re-checked. The 2026-12-13 log says the store apps were already tracked.
- `fastlane verify_auth` worked for brand-lab, climbing-grades, collage-collection, copy-quick (with `project:ios/CopyQuick.xcodeproj`), my-private-diary, pexture, photos-in-maps, quick-reminder (with `scheme:"Quick Remind"`), sketch-bench and slog (with `scheme:SLog`). Color Rise has no `Local folder`, so that lane could not run.

Picked Collage Collection after skipping the older parts:
- color-rise: no record, first alphabetically. No `Local folder`. Site page needs OpenSEO. Skipped (blocked).
- ravens-record: no record. Web only. Site page needs OpenSEO. Skipped (blocked).
- site: no record. Its only action needs OpenSEO. Skipped (blocked).
- climbing-grades (2026-12-13): live 1.5 released 2026-12-14, inside 28 days, so store-listing is not allowed. Site page needs OpenSEO. Audit is 17 days old with every finding fixed. No action allowed.
- my-private-diary (2026-12-15): 1.36 is REJECTED and not made by this run. A rejection needs a human. Site page needs OpenSEO. Audit is 15 days old. The Critical and High findings are already fixed in the app folder (commit `1fd2015`); `CODE_AUDIT.md` was not updated. No remaining code-fix.

Why a code fix for Collage Collection (2026-12-23):
- store-listing: 4.0.2 is WAITING_FOR_REVIEW and not made by this run. ASO Atlas needs a sign-in. Skipped (blocked).
- site-page: OpenSEO's MCP needs a sign-in. Skipped (blocked).
- audit: not allowed, `CODE_AUDIT.md` is 17 days old.
- code-fix: allowed. §5.1 and §5.2 are marked fixed. §3.1 is the first open High.

The fix:
- The select block and its photo-fetch block use `weakSelf`, with a strong local only while the block runs.
- Cancel and select clear `imagePicker` when the picker finishes.
- Photo slot assignment is unchanged, so §5.6 is still open.
- Debug simulator build succeeded. Launched on iPhone 18 Pro (iOS 27.0): the Categories screen appeared, with the existing local scene changes. The photo picker was not opened, and a leak was not measured.
- Committed on the app repo's `simulator-build` branch as `931a5e8`, not pushed. Unrelated uncommitted scene-lifecycle files were left alone. The audit report stays uncommitted in the app folder. It ships with the next store release after 4.0.1.
- 4.0.2 remains WAITING_FOR_REVIEW from an earlier submission outside Better Flow.

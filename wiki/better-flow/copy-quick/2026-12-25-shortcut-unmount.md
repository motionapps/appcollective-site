---
date: 2026-12-25
part: copy-quick
kind: code-fix
surface: "CopyPage.js unmount cleanup"
metric:
source: CODE_AUDIT.md §3.1
baseline:
change: "CopyPage cancels shortcut recording when it unmounts, so a macOS mode switch restores the hotkeys."
because: "§3.1 is the first open High finding. Unmount only cleared the copied timer. recordShortcut unregisters every hotkey, and cancelRecording ran only from save, close, and delete. Switching macOS mode unmounts CopyPage and left the hotkeys off."
check:
status: done
live_on:
check_on:
result:
runner: cursor
commit: 4e32f68
---
No check was due. Every earlier record is `done`.

`git pull --rebase --autostash`: already up to date.

Tools today: OpenSEO on localhost:3001 was down (connection refused). ASO Atlas needs a sign-in this session cannot do. `fastlane verify_auth` worked for climbing-grades, copy-quick (with `project:ios/CopyQuick.xcodeproj`), brand-lab, my-private-diary, photos-in-maps, pexture, sketch-bench, slog, collage-collection and quick-reminder. Copy Quick's local folder under `~/Documents/ReactPages/Copy4` was readable. No store number and no Search Console number were read. Nothing was guessed.

Picked Copy Quick after skipping the older parts:
- color-rise: no record, first alphabetically. No `Local folder`. Site page needs OpenSEO. Skipped (blocked).
- ravens-record: no record. Web only, so no store listing, audit or code fix. Site page needs OpenSEO. Skipped (blocked).
- site: no record. Its only action needs OpenSEO. Skipped (blocked).
- climbing-grades (2026-12-13): live 1.5 released 2026-12-14, inside 28 days, so store-listing is not allowed. Site page needs OpenSEO. Audit is 12 days old. Every finding is marked fixed. No action allowed.

Copy Quick is next (2026-12-15). Why a code fix:
- store-listing: live 1.4.5 released 2026-10-18, outside 28 days, but 1.4.6 is already PREPARE_FOR_SUBMISSION and this run did not make it. ASO Atlas was not signed in. Skipped (blocked).
- site-page: OpenSEO was down. Skipped (blocked).
- audit: not allowed. `CODE_AUDIT.md` is dated 2026-12-15.
- code-fix: allowed. No Critical findings. §3.1 is the first open High.

The fix:
- The `CopyPage` unmount cleanup now calls `AutoPaste.cancelRecording()`. A macOS mode switch unmounts the page, so that covers the mode change. On iOS the call is a no-op.
- Debug simulator build succeeded (`CopyQuick` workspace, iPhone 18 Pro). A launch on iOS 27 aborts: the app has no scene lifecycle, the same SDK requirement as other apps in this repo. That is unchanged and was not this finding.
- Installed and launched on the already-booted iPhone 16 Pro (iOS 18.6). Metro bundled `AppEntry.js`. The overview appeared, with New Page and the Unlimited button. The macOS recording path was not tapped.
- Committed on the app repo's `fastlane-metadata` branch as `4e32f68`, not pushed. Unrelated `fastlane/README.md` was left alone. The audit report stays uncommitted in the app folder. It ships with the next store release after 1.4.5.

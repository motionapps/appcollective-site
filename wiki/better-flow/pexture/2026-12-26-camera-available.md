---
date: 2026-12-26
part: pexture
kind: code-fix
surface: "PextureViewController.m photo chooser camera check"
metric:
source: CODE_AUDIT.md §5.3
baseline:
change: "Camera is offered only when the device has one, and the library picker is a popover on iPad."
because: "§5.3 is the first open High finding. The Camera action assigned UIImagePickerControllerSourceTypeCamera with no isSourceTypeAvailable: check, which raises NSInvalidArgumentException on a device with no camera."
check:
status: done
live_on:
check_on:
result:
runner: cursor
commit: f1c4ca1
---
No check was due. Every earlier record is `done`.

`git pull --rebase --autostash`: already up to date.

Tools today: OpenSEO on localhost:3001 was down (connection refused). ASO Atlas needs a sign-in this session cannot do. `fastlane verify_auth` worked for climbing-grades, copy-quick (with `project:ios/CopyQuick.xcodeproj`), brand-lab, my-private-diary, photos-in-maps, pexture, sketch-bench, slog (with `scheme:SLog`), collage-collection (with `scheme:"Collage Collection"`) and quick-reminder (with `scheme:"Quick Remind"`). No store number and no Search Console number were read. Nothing was guessed.

Picked Pexture after skipping the older parts:
- color-rise: no record, first alphabetically. No `Local folder`. Site page needs OpenSEO. Skipped (blocked).
- ravens-record: no record. Web only, so no store listing, audit or code fix. Site page needs OpenSEO. Skipped (blocked).
- site: no record. Its only action needs OpenSEO. Skipped (blocked).
- climbing-grades (2026-12-13): live 1.5 released 2026-12-14, inside 28 days, so store-listing is not allowed. Site page needs OpenSEO. Audit is 13 days old. Every finding is marked fixed. No action allowed.
- my-private-diary (2026-12-15): 1.36 is already PREPARE_FOR_SUBMISSION. Store listing needs ASO Atlas. Site page needs OpenSEO. Audit is 11 days old. The working tree already contains fixes for every Critical and High finding, and Crashlytics still excludes arm64 from the simulator, so a code-fix cannot be built and launched there. Skipped (blocked).
- photos-in-maps (2026-12-15): 1.6.8 is already PREPARE_FOR_SUBMISSION. Store listing needs ASO Atlas. Site page needs OpenSEO. Audit is 11 days old. Crashlytics is device-only, so a code-fix cannot pass the simulator build. Skipped (blocked).
- quick-reminder (2026-12-16): 1.1 is already PREPARE_FOR_SUBMISSION. Store listing needs ASO Atlas. Site page needs OpenSEO. Audit is 10 days old. Crashlytics is device-only, so a code-fix cannot pass the simulator build. Skipped (blocked).
- sketch-bench (2026-12-18): 2.9.10 is already PREPARE_FOR_SUBMISSION. Store listing needs ASO Atlas. Site page needs OpenSEO. `libGPUImage.a` is device-only, so a code-fix cannot pass the simulator build. Skipped (blocked).
- slog (2026-12-20): 1.2.2 is already PREPARE_FOR_SUBMISSION. Store listing needs ASO Atlas. Site page needs OpenSEO. Crashlytics is device-only, so a code-fix cannot pass the simulator build. Skipped (blocked).

Pexture is next (2026-12-22). Why a code fix:
- store-listing: live 1.57 released 2021-02-04, outside 28 days, but 1.58 is already PREPARE_FOR_SUBMISSION and this run did not make it. ASO Atlas was not signed in. Skipped (blocked).
- site-page: OpenSEO was down. Skipped (blocked).
- audit: not allowed. `CODE_AUDIT.md` is dated 2026-12-15.
- code-fix: allowed. §4.1, §4.2, §5.1 and §5.2 are marked fixed. §5.3 is the first open High.

The fix:
- Camera is added to the chooser only when `UIImagePickerController isSourceTypeAvailable:` is true, and the handler checks again before setting the camera source.
- The library picker is presented as a popover on iPad, anchored to the change-image button. Camera stays full screen.
- Debug simulator build succeeded. On iPhone 17 and iPhone 16 Pro the editor opened and the chooser appeared. Both simulators report a camera as available, so Camera stayed on the sheet. The unavailable path was not tapped. iPad Pro 13-inch launched to the size picker; the library popover was not tapped.
- A temporary auto-open of the editor was used only for that check, then removed. The shipping build was rebuilt and launched to the size picker.
- Committed on the app repo's `master` as `f1c4ca1`, not pushed. The file already had uncommitted ad-SDK edits; those were left uncommitted. The audit report stays uncommitted in the app folder. It ships with the next store release after 1.57.

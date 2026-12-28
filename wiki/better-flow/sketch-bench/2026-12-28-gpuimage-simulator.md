---
date: 2026-12-28
part: sketch-bench
kind: code-fix
surface: "GPUImage link in the Sketch bench target"
metric:
source: CODE_AUDIT.md §4.1
baseline:
change: "Link GPUImage as an XCFramework with a simulator slice, so the app builds and launches in the simulator."
because: "§5.1 is the first open High finding, but every later code fix has to pass a simulator build, and §4.1 blocked that link. The audit itself says to rebuild GPUImage before changing filter code. The Debug simulator build failed with libGPUImage.a built for iOS."
check:
status: done
live_on:
check_on:
result:
runner: cursor
commit: 355291e
---
No check was due. Every earlier record is `done`.

`git pull --rebase --autostash`: fast-forwarded 091e080..effcfa5.

Tools today:
- OpenSEO answers on localhost:3001, but its MCP needs a sign-in this session cannot do.
- ASO Atlas needs the same sign-in. Tracking was not re-checked. The 2026-12-13 log says the store apps were already tracked.
- `fastlane verify_auth` worked for brand-lab, climbing-grades, collage-collection, copy-quick (with `project:ios/CopyQuick.xcodeproj`), my-private-diary, pexture, photos-in-maps, quick-reminder (with `scheme:"Quick Remind"`), sketch-bench and slog (with `scheme:SLog`).

Picked Sketch Bench after skipping the older parts:
- color-rise: no record, first alphabetically. No `Local folder`. Site page needs OpenSEO. Skipped (blocked).
- ravens-record: no record. Web only. Site page needs OpenSEO. Skipped (blocked).
- site: no record. Its only action needs OpenSEO. Skipped (blocked).
- climbing-grades (2026-12-13): live 1.5, no editable version. 1.5 went live inside the last 28 days, so no store listing. Site page needs OpenSEO. Audit is 15 days old with every finding fixed. No action allowed.
- my-private-diary (2026-12-15): 1.36 is WAITING_FOR_REVIEW and not made by this run. Site page needs OpenSEO. Audit is 13 days old. The Critical and High findings are already fixed in the app folder (commit `1fd2015`); `CODE_AUDIT.md` was not updated. No remaining code-fix.

Why a code fix for Sketch Bench (2026-12-18):
- store-listing: 2.9.10 is PREPARE_FOR_SUBMISSION and not made by this run. ASO Atlas needs a sign-in. Skipped (blocked).
- site-page: OpenSEO's MCP needs a sign-in. Skipped (blocked).
- audit: not allowed, `CODE_AUDIT.md` is 10 days old.
- code-fix: allowed. No Critical findings. §5.1 is the first open High, but it cannot be built and launched in the simulator until §4.1 is fixed.

The fix:
- Before the change, the Debug simulator build compiled, then `ld` rejected `libGPUImage.a` (`built for 'iOS'`).
- `libGPUImage.a` is replaced in the target by `GPUImage.xcframework` with ios-arm64 and ios-arm64-simulator slices. The library is the one Collage Collection already uses. The Sketch Bench GPUImage headers match that library and were left as they are. The old `.a` stays on disk, unlinked.
- Debug simulator build succeeded. Launched on iPhone 18 Pro (iOS 27.0): the start screen appeared, with Choose a photo, Camera and Open bench. A photo was not picked and a filter was not applied.
- Committed on the app repo's `master` as `355291e`, not pushed. Unrelated uncommitted edits (deployment target, version, other source files) were left uncommitted. The audit report stays uncommitted in the app folder. It ships with the next store release after 2.9.9.

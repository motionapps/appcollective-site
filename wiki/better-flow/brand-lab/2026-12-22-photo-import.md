---
date: 2026-12-22
part: brand-lab
kind: code-fix
surface: AssetsPickerViewController.swift, local photo import
metric:
source: CODE_AUDIT.md §7.1
baseline:
change: "Request local photos asynchronously within 1920 × 1920 pixels and keep the selected order."
because: "Tapping Done requested up to six full-resolution photos synchronously on the main thread. An iCloud download could block the picker. The regression test confirmed synchronous requests before the fix."
check:
status: done
live_on:
check_on:
result:
runner: codex
commit: 996f5a8b
---
Brand Lab was requested for this run. All 13 previous records were done. No check or revert was due. The open Critical findings require credential rotation and repository history work. Of the open High findings, §7.1 affects the editor directly and was reproducible in the simulator.

The picker waits for final images and ignores duplicate and stale callbacks. Cancel stops pending PhotoKit requests. A failed import keeps the picker open for retry.

In a temporary iPhone 17 simulator on iOS 27, a PhotoKit check imported six generated 4032 × 3024 photos as 1920 × 1440 images. The main queue ran before completion. Separate tests simulated out-of-order results, previews, duplicate callbacks, cancellation and retry. No live iCloud download was tested.

Fastlane confirmed live 2.27 and no editable version. OpenSEO returned HTTP 401 and ASO Atlas tools were unavailable, so site and listing metrics were blocked. Tracking was last confirmed in the December 13 record.

The fix stays on the local code-audit-2026-10 branch for a future release. Existing uncommitted changes were present during testing and excluded from the commit.

Debug built and launched to the template picker. XCTest reported 24 passes and one optional named-template test skipped, including successful square, standard and story exports. The full xcodebuild process stalled after the suite passed and was stopped. A separate run of the 21 non-export tests exited successfully.

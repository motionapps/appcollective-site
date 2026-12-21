---
date: 2026-12-21
part: collage-collection
kind: code-fix
surface: CollageViewController.m cancelButtonPressed
metric:
source: CODE_AUDIT.md §5.1
baseline:
change: "Restore the background directly on Cancel and bounds-check photo indices."
because: "The first open Critical finding reproduced as an NSRangeException with background tag 6 and three photos."
check:
status: done
live_on:
check_on:
result:
runner: codex
commit: 1e8077d
---

All 11 previous records were done. The nine audit reports match the recorded severity counts. Both Brand Lab commits and their audit updates exist locally. No checks due.

OpenSEO responded locally but Search Console and ASO Atlas MCP tools were unavailable. Tracking could not be rechecked. Color Rise lacks a local folder and the site needs search data. Both High findings for Climbing Grades are marked fixed. Collage Collection was next.

The isolated Objective-C test used the actual cancel method with stand-in views. Background, photo, negative and out-of-range cases passed after the fix. Debug built and launched to Categories on iOS 27 with the existing local scene changes. The full filter UI was not exercised. The audit was updated locally. The controller commit stays on simulator-build for the next release.

Fastlane confirmed live 4.0.1 and rejected 4.0.2. This was an existing submission outside Better Flow. Review the rejection in App Store Connect before resubmitting.

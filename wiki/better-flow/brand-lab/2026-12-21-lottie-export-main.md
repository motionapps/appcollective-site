---
date: 2026-12-21
part: brand-lab
kind: code-fix
surface: "LottieExportService.swift (per-frame Lottie export)"
metric:
source:
baseline:
change: "Lottie export now sets progress, updates the video snapshot and renders the layer on the main thread (CODE_AUDIT.md §3.1, High)."
because: "§3.1 is the first open High finding the run can fix alone. The open Criticals (§6.1, §6.2) need keys rotated and pushed history rewritten, which is for a human. Off-main CALayer writes race Core Animation and can tear frames or crash during export."
check:
status: done
live_on:
check_on:
result:
runner: cursor
commit: 34853070
---
No check was due. Every earlier record is `done`.

`git pull --rebase --autostash`: already up to date.

Tools today: OpenSEO answers on localhost:3001 (health ok, Search Console configured), but its MCP sign-in only works in the Cursor desktop app, which this session cannot do. ASO Atlas needs the same sign-in. `fastlane verify_auth app:brand-lab` worked: live 2.27, no editable version, local MARKETING_VERSION 2.28. No store number and no Search Console number were read. Nothing was guessed.

Picked Brand Lab because the parts with no record (color-rise, site) tie as oldest, and Color Rise is first alphabetically. No action was allowed for Color Rise:
- store-listing and audit: not allowed, the record has no `Local folder`.
- code-fix: no `CODE_AUDIT.md`.
- site-page: allowed by the rules (it has a `site:` block), but the change needs an OpenSEO baseline, and OpenSEO's MCP was not signed in. Skipped (blocked).
- setup: ASO Atlas `list_tracked_apps` could not be read. The 2026-12-13 log says the store apps were already tracked.

The part `site` is next. Its only action needs OpenSEO. Skipped (blocked).

So the run took Brand Lab, the oldest remaining part (2026-12-13), first alphabetically among brand-lab, climbing-grades and collage-collection. Why a code fix:
- store-listing: the app is live (2.27, no editable version) and the local folder exists, but the change needs an ASO Atlas baseline. ASO Atlas was not signed in. Skipped (blocked).
- site-page: no Search Console baseline, OpenSEO's MCP not signed in. Skipped (blocked).
- audit: not allowed. `CODE_AUDIT.md` is dated 2026-12-13, which is less than 90 days ago.
- code-fix: allowed. Open Criticals §6.1 and §6.2 need a human. §3.1 is the first open High the run can fix alone.
- setup: not re-checked, ASO Atlas not signed in.

The fix:
- Per-frame progress, video snapshot and `layer.render` now run in one main-thread step. The writer queue only builds the pixel buffer and appends it, and returns when the input is not ready instead of sleeping. One image generator is reused per clip. The last-frame guard from §5.2 is kept.
- Built for the iOS simulator (Debug, iPhone 18 Pro): BUILD SUCCEEDED. Launched on iPhone 17 (iOS 27); the template picker appeared.
- Committed on the app repo's `code-audit-2026-10` branch as `34853070`, not pushed. It ships with the next store release after 2.27.
- The app folder already had unrelated uncommitted work (privacy manifest, fastlane metadata). Those files were left alone.

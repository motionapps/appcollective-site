---
date: 2026-12-23
part: collage-collection
kind: code-fix
surface: CollageViewController.m normalButtonPressed
metric:
source: CODE_AUDIT.md §5.2
baseline:
change: "Store each sticker's original image and bounds-check Normal so a sticker filter can be reset."
because: "§5.2 is the first open Critical finding. Noteboard and Blackboard stickers get tags 7 and up, and Normal indexed the 7-entry originalImageOutlets array past its end."
check:
status: done
live_on:
check_on:
result:
runner: cursor
commit: df92b4a
---
No check was due. Every earlier record is `done`.

`git pull --rebase --autostash`: fast-forwarded 9badfbc..dded470 (Brand Lab 2.28 live, plus the 2026-12-22 photo-import record).

Tools today: OpenSEO answers on localhost:3001, but its MCP needs a sign-in this session cannot do. ASO Atlas needs the same sign-in. `fastlane verify_auth` worked for brand-lab, climbing-grades, my-private-diary, photos-in-maps, sketch-bench, slog, collage-collection and pexture. Copy Quick's local folder is under `~/Documents` and this session cannot read it. No store number and no Search Console number were read. Nothing was guessed.

Picked Collage Collection after skipping the older parts:
- color-rise: no record, first alphabetically. No `Local folder`. Site page needs OpenSEO. Skipped (blocked).
- site: no record. Its only action needs OpenSEO. Skipped (blocked).
- climbing-grades (2026-12-13): live 1.5 released 2026-12-14, inside 28 days, so store-listing is not allowed. Site page needs OpenSEO. Audit is 10 days old. Both High findings are marked fixed. No action allowed.
- copy-quick (2026-12-15): store-listing needs ASO Atlas; site-page needs OpenSEO; audit is 8 days old. A code-fix is allowed by the record, but `~/Documents/ReactPages/Copy4` cannot be read in this session. Skipped (blocked).
- my-private-diary (2026-12-15): 1.36 is already PREPARE_FOR_SUBMISSION. Store listing needs ASO Atlas. Site page needs OpenSEO. Audit is 8 days old. The working tree already contains fixes for every Critical and High finding; `CODE_AUDIT.md` was not updated. No remaining code-fix.
- photos-in-maps (2026-12-15): 1.6.8 is already PREPARE_FOR_SUBMISSION. Store listing needs ASO Atlas. Site page needs OpenSEO. Audit is 8 days old. Code-fix of §4.1 is the highest finding the run can do, but the required simulator build still fails: Crashlytics is linked for iOS, not the simulator (§4.2). Skipped (blocked).
- quick-reminder (2026-12-16): store-listing needs ASO Atlas; site-page needs OpenSEO; audit is 7 days old. Crashlytics is device-only, so a code-fix cannot pass the simulator build. Skipped (blocked).
- sketch-bench (2026-12-18): 2.9.10 is already PREPARE_FOR_SUBMISSION. Store listing needs ASO Atlas. Site page needs OpenSEO. `libGPUImage.a` is device-only, so a code-fix cannot pass the simulator build. Skipped (blocked).
- slog (2026-12-20): 1.2.2 is already PREPARE_FOR_SUBMISSION. Store listing needs ASO Atlas. Site page needs OpenSEO. Crashlytics is device-only, so a code-fix cannot pass the simulator build. Skipped (blocked).

Collage Collection is next (2026-12-21). Why a code fix:
- store-listing: 4.0.2 is REJECTED and this run did not make it. ASO Atlas was not signed in. Skipped (blocked).
- site-page: OpenSEO's MCP not signed in. Skipped (blocked).
- audit: not allowed. `CODE_AUDIT.md` is dated 2026-12-13.
- code-fix: allowed. §5.1 is marked fixed. §5.2 is the first open Critical.

The fix:
- Adding a sticker now appends its original image to `originalImageOutlets`.
- Normal and the filter slider look up that original with a bounds check, and fall back to the current image if the original is missing.
- Isolated lookup cases passed: sticker index 7, photo slot, background slot, out of range, negative, and the missing-original fallback.
- Debug simulator build succeeded. Launched on iPhone 18 Pro (iOS 27) to Categories, with the existing local scene changes. The Noteboard sticker → Filters → Normal path was not tapped.
- Committed on the app repo's `simulator-build` branch as `df92b4a`, not pushed. Unrelated uncommitted scene-lifecycle files were left alone. The audit report stays uncommitted in the app folder. It ships with the next store release after 4.0.1.
- 4.0.2 remains REJECTED from an earlier submission outside Better Flow.

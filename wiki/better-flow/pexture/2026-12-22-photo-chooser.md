---
date: 2026-12-22
part: pexture
kind: code-fix
surface: "PextureViewController.m viewDidAppear photo chooser"
metric:
source: CODE_AUDIT.md §5.2
baseline:
change: "The photo chooser opens on the first appearance and from the change-image button only."
because: "§5.2 is the first open High finding. viewDidAppear always called setupImagePickerSheet, so dismissing the camera, the library or help opened the chooser again over the current edit."
check:
status: done
live_on:
check_on:
result:
runner: cursor
commit: 8a8cea9
---
No check was due. Every earlier record is `done`.

`git pull --rebase --autostash`: already up to date.

Tools today: OpenSEO answers on localhost:3001, but its MCP sign-in only works in the Cursor desktop app, which this session cannot do. ASO Atlas needs the same sign-in. `fastlane verify_auth` worked for climbing-grades, my-private-diary, pexture and photos-in-maps. Copy Quick's local folder is under `~/Documents` and this session cannot read it. No store number and no Search Console number were read. Nothing was guessed.

Picked Pexture after skipping the older parts:
- color-rise: no record, first alphabetically. No `Local folder`. Site page needs OpenSEO. Skipped (blocked).
- site: no record. Its only action needs OpenSEO. Skipped (blocked).
- climbing-grades (2026-12-13): live 1.5 released 2026-12-14, inside 28 days, so store-listing is not allowed. Site page needs OpenSEO. Audit is 9 days old. Both High findings are marked fixed. No action allowed.
- copy-quick (2026-12-15): store-listing needs ASO Atlas; site-page needs OpenSEO; audit is 7 days old. A code-fix is allowed by the record, but `~/Documents/ReactPages/Copy4` cannot be read in this session. Skipped (blocked).
- my-private-diary (2026-12-15): 1.36 is already PREPARE_FOR_SUBMISSION. Store listing needs ASO Atlas. Site page needs OpenSEO. Audit is 7 days old. The working tree already contains fixes for every Critical and High finding; `CODE_AUDIT.md` was not updated. No remaining code-fix.

Pexture is next (2026-12-15). Why a code fix:
- store-listing: 1.58 is already PREPARE_FOR_SUBMISSION and this run did not make it. ASO Atlas was not signed in. Skipped (blocked).
- site-page: OpenSEO's MCP not signed in. Skipped (blocked).
- audit: not allowed. `CODE_AUDIT.md` is dated 2026-12-15.
- code-fix: allowed. §4.1, §4.2 and §5.1 are marked fixed. §5.2 is the first open High.

The fix:
- `viewDidAppear:` opens the chooser only once. The change-image button still opens it.
- Debug simulator build succeeded. On iPhone 18 Pro (iOS 27) the editor opened, the chooser appeared, and after it was dismissed it did not come back. The change-image button was not tapped: simulator HID taps did not reach the app.
- A temporary test hook and a temporary auto-dismiss were used only for that check, then removed. The shipping build was rebuilt and launched to the size picker.
- Committed on the app repo's `master` as `8a8cea9`, not pushed. The file already had uncommitted ad-SDK edits; those were left uncommitted. The audit report stays uncommitted in the app folder. It ships with the next store release after 1.57.

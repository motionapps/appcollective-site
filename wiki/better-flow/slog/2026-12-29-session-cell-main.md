---
date: 2026-12-29
part: slog
kind: code-fix
surface: "OldSessionCell.m setImagePath"
metric:
source: CODE_AUDIT.md §3.1
baseline:
change: "Session list cells load the profile image off the main queue, then set contentMode, clipsToBounds and the image on the main queue, and ignore a stale result if the cell was reused."
because: "§3.1 is the first open High finding. The two Criticals are already marked fixed. A background queue wrote UIKit properties on profilePicture, and a reused cell could keep an older image."
check:
status: done
live_on:
check_on:
result:
runner: cursor
commit:
---
No check was due. Every earlier record is `done`.

`git pull --rebase --autostash`: fast-forwarded 5df239e..764e973.

Tools today:
- OpenSEO answers on localhost:3001, but its MCP needs a sign-in this session cannot do.
- ASO Atlas needs the same sign-in. Tracking was not re-checked. The 2026-12-13 log says the store apps were already tracked.
- `fastlane verify_auth` worked for climbing-grades, my-private-diary and slog (with `scheme:SLog`).

Picked SLog after skipping the older parts:
- color-rise: no record, first alphabetically. No `Local folder`. Site page needs OpenSEO. Skipped (blocked).
- ravens-record: no record. Web only. Site page needs OpenSEO. Skipped (blocked).
- site: no record. Its only action needs OpenSEO. Skipped (blocked).
- climbing-grades (2026-12-13): live 1.5, no editable version. 1.5 went live inside the last 28 days, so no store listing. Site page needs OpenSEO. Audit is 16 days old with every finding fixed. No action allowed.
- my-private-diary (2026-12-15): 1.36 is WAITING_FOR_REVIEW and not made by this run. Site page needs OpenSEO. Audit is 14 days old. The Critical and High findings are already fixed in the app folder (commit `1fd2015`); `CODE_AUDIT.md` was not updated. No remaining code-fix.

Why a code fix for SLog (2026-12-20):
- store-listing: 1.2.2 is PREPARE_FOR_SUBMISSION and not made by this run. ASO Atlas needs a sign-in. Skipped (blocked).
- site-page: OpenSEO's MCP needs a sign-in. Skipped (blocked).
- audit: not allowed, `CODE_AUDIT.md` is 9 days old.
- code-fix: allowed. §5.1 and §5.2 are marked fixed. §3.1 is the first open High.

The fix:
- The background queue only loads and scales the image.
- `contentMode`, `clipsToBounds` and the image are set on the main queue.
- A generation counter drops the result if `setImagePath:` ran again on the reused cell.
- Debug simulator build succeeded. Launched on iPhone 18 Pro (iOS 27.0): the Create Session screen appeared. The sessions list was not opened.
- The app repo is on `master` at the 2014 commit, with a large staged rewrite. This change was left uncommitted with that work, and nothing was pushed. The audit report stays uncommitted in the app folder. It ships with the next store release after 1.2.1.

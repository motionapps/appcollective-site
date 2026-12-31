---
date: 2026-12-31
part: brand-lab
kind: code-fix
surface: "Templates.m template methods"
metric:
source: CODE_AUDIT.md §9.6
baseline:
change: "Split the template methods out of Templates.m into theme category files, and left the dispatch and shared helpers in Templates.m."
because: "§9.6 is the first open High finding the run can fix alone. The open Criticals (§6.1, §6.2) need keys rotated and pushed history rewritten, which is for a human. Templates.m was 5,573 lines of hand-copied template methods."
check:
status: done
live_on:
check_on:
result:
runner: cursor
commit: 45f836a7
---
No check was due. Every earlier record is `done`.

`git pull --rebase --autostash`: already up to date.

Tools today:
- OpenSEO answers on localhost:3001, but its MCP returns 401 and needs a sign-in this session cannot do.
- ASO Atlas needs the same sign-in. Tracking was not re-checked. The 2026-12-13 log says the store apps were already tracked.
- `fastlane verify_auth` worked for brand-lab, climbing-grades, collage-collection, copy-quick (with `project:ios/CopyQuick.xcodeproj`), my-private-diary, pexture, photos-in-maps, quick-reminder (with `scheme:"Quick Remind"`), sketch-bench and slog (with `scheme:SLog`). Color Rise has no `Local folder`, so that lane could not run.

Picked Brand Lab after skipping the older parts:
- color-rise: no record, first alphabetically. No `Local folder`. Site page needs OpenSEO. Skipped (blocked).
- ravens-record: no record. Web only. Site page needs OpenSEO. Skipped (blocked).
- site: no record. Its only action needs OpenSEO. Skipped (blocked).
- climbing-grades (2026-12-13): live 1.5 released 2026-12-14, inside 28 days, so store-listing is not allowed. Site page needs OpenSEO. Audit is 18 days old with every finding fixed. No action allowed.
- my-private-diary (2026-12-15): 1.36 is REJECTED and not made by this run. A rejection needs a human. Site page needs OpenSEO. Audit is 4 days old. The Critical and High findings are already fixed in the app folder (commit `1fd2015`); `CODE_AUDIT.md` was not updated. No remaining code-fix.

Why a code fix for Brand Lab (2026-12-24):
- store-listing: live 2.29 released 2026-12-23, inside 28 days. Skipped.
- site-page: OpenSEO's MCP needs a sign-in. Skipped (blocked).
- audit: not allowed, `CODE_AUDIT.md` is 7 days old.
- code-fix: allowed. Open Criticals §6.1 and §6.2 need a human. §9.6 is the first open High the run can fix alone.

The fix:
- `Templates.m` keeps `getAnimationsFor:`, the shared helpers, and the selector dispatch. It is 685 lines.
- 75 template methods moved into `Templates+Christmas.m`, `Templates+NewYear.m`, `Templates+Halloween.m`, `Templates+Love.m`, `Templates+Music.m`, `Templates+Outdoors.m`, `Templates+Shapes.m` and `Templates+Misc.m`.
- `Templates+Internal.h` declares the helpers and the methods one category calls on another.
- The methods themselves are still hand-copied. The audit's later step, templates as data, was left open.
- Debug simulator build succeeded. Launched on iPhone 18 Pro (iOS 27.0): the template picker appeared, with Choose a template. A template was not opened.
- First commit `705e906f` recorded the shortened `Templates.m` and the project file. The category files were added in `45f836a7`. Both are on the app repo's `master`, not pushed. Unrelated uncommitted work in the app folder was left alone. The audit report stays uncommitted in the app folder. It ships with the next store release after 2.29.

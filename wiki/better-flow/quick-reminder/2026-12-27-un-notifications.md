---
date: 2026-12-27
part: quick-reminder
kind: code-fix
surface: "Reminder permission, scheduling, cancel and saved fields"
metric:
source: CODE_AUDIT.md §4.2
baseline:
change: "Reminders ask, schedule and cancel through UNUserNotificationCenter, and each saved reminder keeps its own id and fire date."
because: "§4.2 is the first open High finding. Due and tapped reminders already arrived through UNUserNotificationCenter, but permission, scheduling, cancel and the archive still used UILocalNotification."
check:
status: done
live_on:
check_on:
result:
runner: cursor
commit:
---
Second run of the day, started by hand. The first was photos-in-maps. No check was due: every earlier record is `done`.

`git pull --rebase --autostash`: fast-forwarded 866b1ac..8bc0e36.

Tools today:
- OpenSEO answers on localhost:3001, but its MCP returns 401 and needs a sign-in this session cannot do.
- ASO Atlas needs the same sign-in. Tracking was not re-checked. The 2026-12-27 morning record says all ten iOS store apps are tracked.
- `fastlane verify_auth` worked for climbing-grades, my-private-diary and quick-reminder (with `scheme:"Quick Remind"`).

Picked Quick Reminder after skipping the older parts:
- color-rise: no record. No `Local folder`. Site page needs OpenSEO. Skipped (blocked).
- ravens-record: no record. Web only. Site page needs OpenSEO. Skipped (blocked).
- site: no record. Its only action needs OpenSEO. Skipped (blocked).
- climbing-grades (2026-12-13): live 1.5, no editable version. 1.5 went live inside the last 28 days, so no store listing. Site page needs OpenSEO. Audit is 14 days old with every finding fixed. No action allowed.
- my-private-diary (2026-12-15): 1.36 is PREPARE_FOR_SUBMISSION and not made by this run. Site page needs OpenSEO. Audit is 12 days old. The Critical and High findings are already fixed in the app folder (commit `1fd2015`); `CODE_AUDIT.md` was not updated. No remaining code-fix.

Why a code fix for Quick Reminder (2026-12-16):
- store-listing: 1.1 is PREPARE_FOR_SUBMISSION and not made by this run. ASO Atlas needs a sign-in. Skipped (blocked).
- site-page: OpenSEO's MCP needs a sign-in. Skipped (blocked).
- audit: not allowed, `CODE_AUDIT.md` is 11 days old.
- code-fix: allowed. §5.1, §4.1, §4.3, §5.3 and §5.5 are marked fixed. §4.2 is the first open High.

The fix:
- Launch asks for notification permission with `UNUserNotificationCenter`.
- Saving cancels pending requests and schedules each ON reminder by its stable id, with a calendar trigger for the computed fire date.
- `AlarmItem` stores `fireDate` and `id`. An old archive still reads the fire date from its `UILocalNotification`.
- The empty list cancels pending requests through the same helper.
- The scheduled sound name is still the mp3 from §5.4. That finding was left alone.
- Debug simulator build succeeded. Three unit tests passed, including a new archive round-trip. Launched on iPhone 18 Pro (iOS 27.0): the empty list appeared, with the notification permission prompt. Allow was not tapped. A reminder was not created or fired.
- The app folder is not a git repository, so nothing was committed there. The audit report stays in the app folder. It ships with the next store release after 1.0.

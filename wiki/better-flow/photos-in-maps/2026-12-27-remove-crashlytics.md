---
date: 2026-12-27
part: photos-in-maps
kind: code-fix
surface: "Fabric and Crashlytics in the Photos in Maps target"
metric:
source: CODE_AUDIT.md §4.2
baseline:
change: "Removed the Fabric and Crashlytics links, imports and Answers calls, so the app builds for the simulator."
because: "§4.2 is an open High finding. Crashlytics has no simulator slice, so the simulator link failed, and that blocked every other code fix for this app. Fabric shut down in 2020."
check:
status: done
live_on:
check_on:
result:
runner: claude
commit: 772b618
---
Started by hand. No check was due: every earlier record is `done`.

`git pull --rebase --autostash`: fast-forwarded dded470..866b1ac.

Tools today:
- OpenSEO on localhost:3001 was down (connection refused).
- ASO Atlas worked. All ten iOS store apps in the wiki are tracked, so no setup was needed. For Climbing Grades it has sales but no impressions, page views or conversion: advanced analytics is not set up for the account (an Admin key in ASO Atlas, Settings > Integrations).
- `fastlane verify_auth` worked for all ten apps with a local folder, after setting `LANG=en_US.UTF-8`. Without a UTF-8 locale the Fastfile stops when it reads the app record.

Picked Photos in Maps after skipping the older parts:
- color-rise: no record. No `Local folder`. Site page needs OpenSEO. Skipped (blocked).
- ravens-record: no record. Web only. Site page needs OpenSEO. Skipped (blocked).
- site: no record. Its only action needs OpenSEO. Skipped (blocked).
- climbing-grades (2026-12-13): 1.5 went live inside the last 28 days, so no store listing. Site page needs OpenSEO. Audit is 14 days old with every finding fixed. No action allowed.
- my-private-diary (2026-12-15): 1.36 is PREPARE_FOR_SUBMISSION and not made by this run. Site page needs OpenSEO. Audit is 12 days old. Per the 2026-12-26 record the working tree already holds uncommitted fixes for every Critical and High finding; the uncommitted changes are still there. Skipped (blocked).

Why a code fix for Photos in Maps (2026-12-15):
- store-listing: 1.6.8 is PREPARE_FOR_SUBMISSION and not made by this run. Skipped (blocked).
- site-page: OpenSEO was down. Skipped (blocked).
- audit: not allowed, `CODE_AUDIT.md` is 12 days old.
- code-fix: allowed. The two Criticals rank higher, but could not go first: §4.1 (scene lifecycle) could not be built and checked in the simulator until §4.2 was fixed, and §6.1 (shared secret) needs a human to rotate it in App Store Connect. Earlier runs skipped the app because of §4.2.

The fix:
- 35 lines removed in 7 files, none added.
- The simulator build failed at the Crashlytics link before the change and succeeds after it. An unsigned Release build for a device succeeds too.
- iOS 18.6 (iPhone 16 Pro): launches to Continents. The map editor, share and Pro views were not tapped.
- iOS 27.0 (iPhone 18 Pro): exits at launch with "UIScene life cycle is required for apps built with this SDK". That is §4.1, now confirmed. 1.6.8 should not ship from this SDK before §4.1 is fixed.
- §5.16 (nil country name in a share event) went away with the call.
- Left alone: the unlinked `Fabric.framework` and `Crashlytics.framework` folders, the Fabric key in `Info.plist` (§6.3) and the uncompiled share controller (§9.1).
- Committed on the app repo's `master` as `772b618`, not pushed. The files already had other uncommitted edits; those were left uncommitted. The audit report stays uncommitted in the app folder.

`npm test`: 211 pass, 2 fail. Both fail on an untouched checkout of 866b1ac too, and this run left them alone: "unexpected .agents" at the root (tests/site.test.mjs:425) and Climbing Grades' `OSS readiness: In progress`, which the schema test does not accept (tests/wiki.test.mjs:41).

Update, later on 2026-12-27: on request, outside the daily run:
- §4.1 fixed (`4911e6d`): the app launches through a scene delegate. Checked on iPhone 18 Pro and iPad Air on iOS 27.0, and iPhone 16e on iOS 18.6: all reach Continents. On the iPad, partial grey boxes show behind the maps; not investigated, and not compared with the version before the change.
- §6.1 partly fixed (`b4ee30e`): the shared secret is out of the plist and the built app. It is needed only for auto-renewing subscriptions, and the config lists one non-subscription product. No purchase was tested. A human still has to rotate it in App Store Connect: it is in git history and in released versions.
- Both commits are on the app repo's `master`, not pushed.
- Both `npm test` failures fixed: the root-folder list now knows the tracked project folders, and Climbing Grades' `OSS readiness` went from `In progress` to `Cleaning`, the schema's in-between value. 213 pass.
- OpenSEO: the OrbStack engine had been stopped since 2026-12-23. Started; localhost:3001 answers. Its MCP endpoint returns 401 until someone signs in.

Update, later still on 2026-12-27, on request:
- §5.1 to §5.3 fixed (`5a21670`): the whole app records a purchase, restore unlocks Pro, and only the Buy button starts a payment. Four unit tests pass. No real purchase was tested.
- `4e0d6e4`: the Facebook share message used `UIAlertView`, which crashes in a scene-based app. It came to light after §4.1 was fixed.

Next for this app: a human decides what Pro gives (§5.4, it unlocks nothing today), then the hard-coded version (§5.5), before 1.6.8 ships.

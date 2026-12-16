---
name: ios-appstore-release
description: Ship a new App Store version of any iOS app in the collective — test it in the simulator, set release notes in every App Store language, archive and upload the binary via the shared fastlane setup in this repo and an App Store Connect API key. Trigger whenever the user asks to release/ship/upload a new iOS version of an app, bump an app's version, update App Store release notes, or push a build to App Store Connect/TestFlight. The user must name the app.
---

# iOS App Store release (any app in the collective)

One fastlane setup in `fastlane/` of this repo serves every iOS app. Every
lane takes `app:<slug>`, the folder name under `wiki/apps/`. The lanes find
the Xcode project through the record's `Local folder` property and read the
scheme, bundle id, `MARKETING_VERSION` and Catalyst flag from the project.
Nothing is written into the app folders except what you change on purpose
(the version bump). Build output goes to `build/<slug>/` (git-ignored).

## 1. Which app?

The user must name the app. If they didn't, ask. Map the name to a slug with
`ls wiki/apps/` and check the record has `Platform: [ iOS ]`. Never guess
between two apps.

## Prerequisites

- API key: `~/.appstoreconnect/lo-op.env` (`ASC_KEY_ID`, `ASC_ISSUER_ID`) and
  `~/.appstoreconnect/private_keys/AuthKey_<KEY_ID>.p8`. It's one Team Key
  (Admin role) for the whole account. Never copy it into a repo.
- Always start with:

```bash
FASTLANE_SKIP_UPDATE_CHECK=1 FASTLANE_HIDE_CHANGELOG=1 fastlane verify_auth app:<slug>
```

It prints the detected project/scheme/bundle id/version, the live and
editable App Store versions, release-note coverage per language, and builds
already uploaded for the editable version. Read it before doing anything:
an editable version may already exist with notes, so you shouldn't overwrite them.

## 2. Test locally first (simulator)

```bash
cd "<Local folder>"
xcodebuild -project X.xcodeproj -scheme X -configuration Debug \
  -destination 'id=<booted sim udid>' -derivedDataPath <scratchpad>/dd build
xcrun simctl install <udid> <dd>/Build/Products/Debug-iphonesimulator/X.app
xcrun simctl launch <udid> <bundle id>
```

Find a booted simulator with `xcrun simctl list devices booted`. Take a
screenshot with `xcrun simctl io <udid> screenshot <file>` to confirm it runs.

## 3. Version bump (only if the user wants a new version)

Edit `MARKETING_VERSION` in the app's `project.pbxproj` for the app target and
any targets that ship inside it, such as a watch app (they must match). Don't
touch the test targets or any signing keys. Run `plutil -lint` afterwards. Check
the git status of the app folder first and tell the user about uncommitted work.

## 4. Release notes

```bash
fastlane release_notes app:<slug> notes:"- Bugfixes"   # default text is "- Bugfixes"
```

Creates the editable version (or renames it to the local `MARKETING_VERSION`,
or to `version:`) and writes the same text to every language that already
exists on App Store Connect, straight through the API. It never uploads
descriptions, keywords, marketing URLs or screenshots. Skip this step if
`verify_auth` shows the right notes already.

It also runs `store_info`, which sets in every language the support URL
(`https://appcollective.dev`), the marketing URL (the app's own page,
`https://appcollective.dev/apps/<slug>/`) and the copyright
(`<year> App Collective`). Run it on its own with `fastlane store_info app:<slug>`,
or for every iOS app with `fastlane store_info_all`. It only changes an
editable version, including one waiting for review. When the local project
can't be detected it matches the App Store Connect app by name.

Before submitting, App Store Connect may also ask for the age rating
questionnaire or App Privacy answers (`upload_build` answers export
compliance itself). Fill these in through
App Store Connect in Chrome (claude-in-chrome), truthfully for what the app does.

## 5. Build and upload

```bash
fastlane upload_build app:<slug>            # build number = latest on ASC + 1
fastlane upload_build app:<slug> build:5    # force one
```

Run it with `run_in_background: true`. It takes 10–15 minutes: after the
upload it waits for Apple to process the build, then answers export compliance
("no non-exempt encryption"), so the build never shows "Missing Compliance".
An answer already given is kept. If processing takes over 30 minutes the lane
stops with an error; answer later with
`fastlane export_compliance app:<slug> build:<n>`. The build number
is passed as `CURRENT_PROJECT_VERSION=<n>` to xcodebuild, so the app's
Info.plists must use `$(CURRENT_PROJECT_VERSION)` / `$(MARKETING_VERSION)`.
Check that for an app the first time it's released this way.

`fastlane release app:<slug> notes:"..."` does steps 4 and 5 together.

## 6. Verify and record

Run `verify_auth` again. The build goes `PROCESSING` → `VALID` after a few
minutes. Nothing submits for review. Attaching the build and submitting are
manual steps in App Store Connect unless the user explicitly asks.

When the version is live, update `App Store version` in the app's wiki record and
log it in `wiki/pages/log.md`.

## Overrides and gotchas

- `project:"Name.xcodeproj"` / `scheme:"Name"` when the folder has more than
  one project or no scheme is named after the project.
- Apps with `SUPPORTS_MACCATALYST = YES` get `catalyst_platform: "ios"` on
  `gym` automatically. Without it gym archives fine but silently skips the
  export ("Could not find ipa file").
- Do not hardcode `CODE_SIGN_IDENTITY = "Apple Distribution"` in a project.
  Signing is automatic: the API key is handed to xcodebuild
  (`-allowProvisioningUpdates -authenticationKey*`), which fetches the
  distribution cert and profile itself.
- Drive everything through the lanes, not ad-hoc `fastlane run`.
- lo-op (Brand Lab) still has its own older fastlane setup in its folder. It
  works with this one too, but don't run both on the same version at once.
- On failure, `grep -i error` the output. The real reason is usually a few
  lines above "fastlane finished with errors".

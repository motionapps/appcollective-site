---
date: 2026-12-15
part: copy-quick
kind: audit
surface: "CODE_AUDIT.md in the app folder (ReactPages/Copy4)"
metric:
source:
baseline:
change: "First code audit of Copy Quick: 0 Critical, 2 High, 9 Medium, 9 Low (20 findings)."
because: "The app folder had no CODE_AUDIT.md. The store listing and site page could not be changed today (see notes)."
check:
status: done
live_on:
check_on:
result:
runner: cursor
commit:
---
No check was due. The three earlier records (brand-lab, climbing-grades, collage-collection) are `done`.

Tools today: OpenSEO on localhost:3001 was down (connection refused). ASO Atlas needs a sign-in in the Cursor desktop app, which this session cannot do, so no store number was read and tracking was not re-checked. The 2026-12-13 log says the remaining store apps were already tracked.

Picked Copy Quick because no part had a record yet except brand-lab, climbing-grades and collage-collection (all 2026-12-13), so the rest tied and Color Rise is first alphabetically. Color Rise has no `Local folder`, so a store listing and an audit are not allowed, and its site page needs OpenSEO. Copy Quick is next.

Why an audit today:
- store-listing: the app is live (last update 2026-10-18, outside the 28-day window) and the local folder exists, but the change needs an ASO Atlas baseline. ASO Atlas was down. Skipped (blocked), so no number was guessed.
- site-page: OpenSEO was down. Skipped (blocked).
- audit: allowed. No `CODE_AUDIT.md` in the app folder.

The audit (`ios-code-audit` skill, three parallel passes, High findings checked by hand). The app is Expo / React Native, not SwiftUI, so the passes read the first-party JavaScript and the native shell, and left Pods, node_modules, vendor and the screenshot tool out.

- High §3.1: recording a Custom Paste shortcut unregisters every hotkey, and switching macOS mode unmounts the page without cancelling the recording.
- High §6.1: the Mac app sets `NSAllowsArbitraryLoads` to true. The iOS app has it false.
- Medium: page saves can keep an older snapshot (§3.3); StoreKit callbacks are not on the main queue (§3.2); a stored page is not checked for `textItems` (§5.1); the Android release type uses the debug keystore (§6.2); free-tier caps are only in the buttons (§5.2).
- Considered and not filed as bugs: leaving the snippet on the clipboard when Accessibility is off (the file says that is the copy-only path); the grant-only `CopyQuickUnlimited` cache (documented); `noop-file.swift` (the Xcode target needs it).
- iOS simulator build (Debug, generic destination): BUILD SUCCEEDED. 171 unique warnings, all in Pods or React Native; none in `ios/CopyQuick`.
- The report is in the app folder and not committed. Nothing was pushed from the app repo.

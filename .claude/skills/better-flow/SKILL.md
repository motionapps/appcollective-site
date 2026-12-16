---
name: better-flow
description: The daily continuous-improvement run for App Collective. Checks earlier changes whose check date has come, then picks the one part (an app, or the site) that was improved longest ago and makes exactly one measured change to it (App Store listing, its page on appcollective.dev, a code audit or a code fix), records a baseline and a check date, and deploys it (push the site, or build, upload and submit an App Store version). Use when the scheduled job runs it, or when the user says "better flow", "run the daily improvement" or "what did better-flow change".
---

# Better Flow: one measured improvement a day

Every run does two things, in this order:

1. **Close the loop:** settle the earlier changes that are due.
2. **Make one change:** to one part, with a number from before and a date to look again.

The data lives in `wiki/better-flow/`. It is not published to Notion. Read
`AGENTS.md` and `wiki/pages/schema.md` first. Their rules apply here too.
The run may be done by Claude Code or by the Cursor CLI, so it uses only
what this file names: shell, files, git, the fastlane lanes in `fastlane/`,
and the ASO Atlas and OpenSEO MCP tools.

## Files

```
wiki/better-flow/
  config.yml                 settings (below)
  <part>/                    one folder per part: an app slug from wiki/apps/, or "site"
    YYYY-MM-DD-<short>.md    one change record per change
```

`config.yml`:

```yaml
weekend_use_claude: false   # read by scripts/better-flow.sh, not by you
cursor_model: grok-4.7-high # read by scripts/better-flow.sh, not by you
check_after_days: 28        # days between going live and the check
exclude: []                 # parts the run must skip, e.g. [slog]
```

### Change record

One file per change, never deleted. A wrong or reverted change is closed
with its reason. Front matter:

```yaml
---
date: 2026-12-14                # the day of the run
part: climbing-grades
kind: store-listing             # store-listing | site-page | site | audit | code-fix | revert | setup
surface: App Store subtitle (en-US)   # exactly what was changed
metric: store conversion rate, product page views → downloads, 28 days
source: ASO Atlas get_performance_series (app_id 6533)
baseline: { value: 3.1%, sample: 1240 page views, window: 2026-11-16..2026-12-13 }
change: "Subtitle: 'Convert boulder grades' → 'V-scale, Font & YDS converter'"
because: "Ranks 40+ for 'bouldering grades' (popularity 38); the subtitle has none of the grade-system names users search for."
check: "Conversion ≥ 3.4% and rank for 'bouldering grades' ≤ 20 over the 28 days after it goes live."
status: waiting-for-review      # live | waiting-for-review | rejected | failed | blocked | checked | done
live_on:                        # date it went live; empty until then
check_on:                       # live_on + check_after_days
result:                         # filled when checked
#  value: 3.6%
#  sample: 1310 page views
#  window: 2026-12-17..2027-01-13
#  delta: +16%
#  verdict: improved            # improved | no-change | worse | inconclusive
#  why: "..."
runner: cursor                  # cursor | claude
commit: abc1234                 # site commit, or app repo commit for code
---
Free notes: what the audit found, what else was considered, links.
```

Write the `check` line **before** making the change. Kinds with no metric
(`audit`, `code-fix`, `setup`) leave `metric`, `baseline`, `check`, `check_on`
and `result` empty and end in `status: done`.

## Step 0: start

- `git pull --rebase --autostash`. Stop the run if that fails, and do nothing else.
- Read `wiki/better-flow/config.yml` and every change record. They are the
  history: what was tried for each part, and what worked.
- Note what the tools can reach today: OpenSEO (it runs locally on
  `localhost:3001` and may be down), ASO Atlas, and the App Store Connect key
  (`fastlane verify_auth app:<slug>`). A step that needs a tool that is down
  is skipped and the reason is written down. Never guess a number.

## Step 1: close the loop (every run, all parts)

For each record:

- **`waiting-for-review`:** run `fastlane verify_auth app:<slug>`.
  - Live → set `status: live`, `live_on` = the release date, and `check_on`.
  - Rejected → set `status: rejected` and copy the reason into the notes.
    The part is then skipped until a human sets the record to `done`.
- **`live` with `check_on` ≤ today:** read the same metric from the same
  source, over the same length of window, starting at `live_on`. Fill in `result`:
  - **improved:** the metric moved the right way by **≥ 10 %** relative, and
    both windows have enough data: **≥ 100** product page views, or **≥ 50**
    search impressions for a page.
  - **worse:** it moved the wrong way by ≥ 10 % with enough data. The next
    action for this part must be a `revert` of that surface (Step 3).
  - **no-change:** less than 10 % either way, with enough data.
  - **inconclusive:** not enough data. Say so; never call it a win.
  - `why`: one or two sentences. Name what else changed in the same window,
    such as another change to the same part, a season or a store feature.
  - Set `status: checked`.

Commit these updates together with today's change (Step 5).

## Step 2: pick today's part

Parts = every folder in `wiki/apps/` + `site`, minus `exclude`, minus parts
with a `rejected` record.

Pick the part whose newest change record is the oldest. A part with no
records counts as oldest. On a tie, go alphabetically. A part with an open
check is still picked; it just can't change the surface under check (Step 3).

## Step 3: pick the action for that part

**First, setup (doesn't count as the day's change).** If the app has a live
App Store listing (see its record) but isn't tracked in ASO Atlas
(`list_tracked_apps`), track it with `track_app` and write a `setup` record.

**Then choose one action.** Rules:

- A `revert` that is owed comes first.
- After that, use the kind this part had **least recently** among those
  allowed. Never used counts as least recent.

| Kind | Allowed when | What you do |
|---|---|---|
| `revert` | a check for this part ended `worse` | Put the surface back the way it was. Ships like the original kind. Measured like a new change. |
| `store-listing` | iOS app, live on the App Store, `Local folder` exists, no store-listing check open, and no store release in the last 28 days | Change **one** of: subtitle, keyword field, promotional text, description opening, screenshot order. Base it on ASO Atlas data: `get_app_performance`, `get_performance_series`, `app_ranking_keywords`, `get_app_optimizer`. Read `get_keyword_history` first, and never re-try a keyword that was dropped. Ship it (Step 4B). |
| `site-page` | the app has a page on the site (a `site:` block) and no site-page check open | Audit its page `/apps/<slug>/` and its blog post: title, description, h1, internal links, schema, the primary keyword. Use OpenSEO (`get_search_console_performance`, `get_ranked_keywords`, `get_keyword_metrics`) and the page's earlier records. Change **one** thing in the record's `site:` block or the post in `src/posts.mjs`. Ship it (Step 4A). |
| `site` | part is `site` and no site check open | The same for the home page and the shared pages (`/apps/`, `/blog/`, `/manifesto/`, …) and the technical files (sitemap, `llms.txt`, schema, internal linking). |
| `audit` | iOS app with a `Local folder`, and no `CODE_AUDIT.md` there newer than 90 days | Run the `ios-code-audit` skill (`.claude/skills/ios-code-audit/SKILL.md`) on the app folder. The report stays in the app folder. Write an `audit` record with the counts per severity. |
| `code-fix` | the app's `CODE_AUDIT.md` has an unfixed Critical or High finding | Fix **that one** finding, the highest first. Build in the simulator (see `ios-appstore-release` §2). Commit in the app's own git repo, if it has one; don't push it. Mark the finding fixed in `CODE_AUDIT.md`. It ships with the app's next store release. |

If no action is allowed for this part, take the next part in Step 2's order.

**Choosing what to change:**

- Read all earlier records for the part. Don't repeat a change that ended
  `no-change` or `worse`. Build on what `improved`.
- Pick the change with the most evidence behind it, and write that evidence
  in `because`.
- Exactly one change per run, so the check can tell what caused what.

## Step 4: ship

### A. Site (`site-page`, `site`)

1. Make the change in `wiki/apps/<slug>/index.md` (`site:` block),
   `src/posts.mjs` or `src/build.mjs`. Write or update the test in `tests/`
   first, as AGENTS.md asks.
2. `npm test`. If it fails, see Failures.
3. The commit and push in Step 5 are the deploy: GitHub Pages serves `main`.
   Set `status: live`, `live_on` = today and `check_on`.
4. With OpenSEO up, submit the changed URL with `submit_indexnow_urls`.

### B. App Store (`store-listing`, `revert` of one, plus waiting code fixes)

Follow `.claude/skills/ios-appstore-release/SKILL.md` with these choices:

1. `fastlane verify_auth app:<slug>`. If a version is already editable or in
   review that this run didn't make, stop and record `blocked`.
2. Bump `MARKETING_VERSION` (patch +1), and build and run it in the simulator.
3. `fastlane release_notes app:<slug> notes:"<one line on what's new>"`.
4. `fastlane listing app:<slug> locale:<locale> <field>:"<value>"` sets the
   one changed field. Fields: `subtitle`, `keywords`, `promotional_text`,
   `description`. For screenshot order, follow the release skill's fastlane
   setup and change only that.
5. `fastlane upload_build app:<slug>` (10–15 min, answers export compliance), then
   `fastlane submit_review app:<slug>`. It waits until the build is valid,
   attaches it and submits for review.
6. Set `status: waiting-for-review`. Step 1 of a later run sets `live_on`.
   Update `App Store version` in the app record when it goes live.

## Step 5: record and commit

- Write the change record in `wiki/better-flow/<part>/`.
- Add one line to `wiki/pages/log.md`:
  `- **YYYY-MM-DD** — Better Flow: <part>: <change> (<kind>, check on <date>). Checked: <part> <verdict> (<delta>), …`
- Stage **only** the files this run changed (`git add <paths>`, never `git add -A`).
  Commit as `Better Flow: <part>: <short change>`, then push. If the push
  fails, rebase once and retry. If it still fails, record it under Failures.
- Never run `npm run wiki:publish`.

## Failures

Every failure ends the run the same way: put back what the run touched,
write what happened in a record, and commit the record. Never leave a
half-made change behind.

| What failed | What to do |
|---|---|
| `git pull` | Stop. Change nothing. |
| `npm test` after a site change | Restore the files this run edited (`git restore <paths>`). Write the record with `status: failed`, plus the failing test and the error. |
| Simulator build, archive or upload | Restore the app folder files this run changed (version bump, code). Don't submit. `status: failed` with the error lines (`grep -i error`). |
| Submit for review | The build is uploaded. Leave it, and record `status: failed` with the API error. The next run for this app tries `submit_review` again before anything else. |
| A metric source is down | Do an action that doesn't need it, or take the next part. Write a `blocked` line in the log. |
| Anything that needs a human (agreements, App Privacy answers, a rejection) | `status: blocked`, with what's needed, in one sentence in the log. |

At most one change attempt per run. Never retry a failed change the same day.

## Never

- More than one change per run, or a change without a baseline when the metric exists.
- Change anything that isn't named in the record: no extra clean-ups.
- Commit files the run didn't touch, push app repos, or publish to Notion.
- Put secrets, personal data or user data in a record.
- Mark a result `improved` on too little data.

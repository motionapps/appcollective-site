# App Collective

The LLM wiki lives in this repository, in `wiki/`. Those files are the source of truth (decided 2026-12-12). Edit them here.

- `wiki/index.md`: the home page. `wiki/pages/*.md`: one file per wiki page (Schema, Vision, Governance, Playbook, Marketing, Roadmap, Decision Log, Log, Sources, …).
- `wiki/apps/<slug>/index.md`: one record per app, with its images next to it. `properties` mirror the Notion Apps database (see `APP_SCHEMA` in `src/wiki.mjs`). An optional `site:` block holds the text for appcollective.dev.
- Follow `wiki/pages/schema.md`: log every change in `wiki/pages/log.md`; only humans make decisions (`wiki/pages/decision-log.md`).

## Notion is a published copy

Notion (https://app.notion.com/p/4331f59942fe8157a261c07bf6d30271) is a reading copy built from `wiki/`, one way only: local → Notion.

- Publish only when someone asks to update the wiki: `npm run wiki:publish`. It needs `NOTION_TOKEN` in a git-ignored `.env`. If the token is missing, stop and say so. Never invent one.
- Never run the publish as part of `npm run build` or `npm test`.
- Never edit Notion by hand. Anything changed there is overwritten on the next publish. Apps rows with no local record are moved to the Notion trash.

## The site

This folder is also the site for appcollective.dev. `src/build.mjs` builds it from the same wiki records. Blog posts are in `src/posts.mjs`. An app is on the site only when its record has a `site:` block and a post. `npm test` builds the site and runs the tests. Write the tests first.

If there is any doubt about scope or approach, ask before editing.

## Better Flow

A daily improvement run: `.claude/skills/better-flow/SKILL.md`, started by `scripts/better-flow.sh`. Its records are in `wiki/better-flow/`, which is not published to Notion.

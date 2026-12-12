---
title: Schema — How this wiki works
icon: "📐"
notion_id: 4331f599-42fe-819b-865e-e4139a481e89
---
Rules the LLM follows when it maintains this wiki. Humans may change these rules; the LLM may not without a Decision Log entry.

## Where the wiki lives

- **Source of truth:** the `wiki/` folder in the appcollective git repo. Pages are Markdown files; each app is one record in `wiki/apps/<slug>/index.md` with its images next to it.
- **Notion is a reading copy.** It is published one way, local → Notion, only when someone asks to update the wiki (`npm run wiki:publish`). Edits made in Notion are overwritten on the next publish.
- **appcollective.dev is built from the same records.** An app appears on the site only when its record has site text and a blog post.

## Three layers

1. **Sources** (raw, immutable): notes, transcripts, links, READMEs, chat dumps. Pasted into *Sources* as-is. Never edited after filing.
2. **Wiki pages** (synthesised): Vision, Governance, Playbook, Marketing, Roadmap and one record per app in **Apps**. The LLM writes and rewrites these.
3. **Schema** (this page): conventions and workflows.

## Operations

- **Ingest** — when a new source arrives: read it, file it under Sources, update every wiki page it affects, flag contradictions with existing pages, append an entry to *Log*.
- **Query** — answer questions from wiki pages first, cite the page. If the answer is valuable and missing, write it back into the wiki.
- **Lint** — periodically: find stale facts, orphan pages, apps missing fields, open questions that have been answered, contradictions. Report in *Log*.
- **Publish** — only on request ("update the wiki"): run `npm run wiki:publish` to copy the local files to Notion. Never part of the site build.

## Conventions

- English. Short pages, one topic each. Link pages, don't copy text.
- Facts vs. ideas: anything not decided is marked **Open question** or **Proposal**. Only the *Decision Log* records decisions, and only humans make them.
- Every app has exactly one record in **Apps**; its page body follows the App template below. Its properties mirror the Notion Apps database.
- Never put secrets, keys, customer data or personal data in the wiki.
- Dates as YYYY-MM-DD.

## App page template

- **Pitch** (one sentence)
- **What it does**
- **Tech stack**
- **State** (what works, what is missing)
- **Open-source readiness** (IP, secrets, licence, README)
- **Distribution** (stores, site, channels)
- **Open questions**

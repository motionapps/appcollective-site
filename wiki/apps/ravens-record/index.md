---
icon: "🪶"
properties:
  Name: Raven’s Record
  Pitch: Follow a character through the last episode you watched.
  Platform: [Web]
  Stack: React, TypeScript, Node.js, SQLite
  Stage: Working build
  Local folder: ReactPages/ravens-record-wiki
  OSS readiness: Not started
  Licence: TBD
  IP cleared: Needs check
site:
  icon: book
  category: EntertainmentApplication
  os: Web
  stack: [React, TypeScript, Node.js, SQLite]
  title: "Raven’s Record and Friends | TV character guides by episode"
  description: Preview Story Atlas, with Raven’s Record, a Game of Thrones wiki, and Across the Hall, a Friends season one character guide. Save progress for each show.
  h1: Two series, two ways to catch up
  lede: "Story Atlas is an unofficial fan project. This local prototype brings together a Game of Thrones wiki and a Friends character guide. Each remembers where you stopped."
  what:
    - In Raven’s Record, choose a Game of Thrones episode or open the scene reader for a more precise stopping point. Search for a name, revisit a conversation or follow a journey across the map.
    - In Across the Hall, follow any of the six friends through all 24 episodes of Friends season one. Catch up on Rachel’s working life or switch to Monica to see the same stretch of the season from her perspective.
    - The server filters the story before it reaches your browser. Move back an episode and the search results, character histories and map move back with you.
    - These independent guides have no studio affiliation or endorsement.
  dataCredit:
    label: Jeffrey Lancaster’s Game of Thrones dataset (contains spoilers)
    url: https://github.com/jeffreylancaster/game-of-thrones
  who: First-time viewers keeping track of unfamiliar faces, friends watching at different speeds and anyone picking up a season after a long break.
  faq:
    - - Can I use Raven’s Record online yet?
      - The reader runs locally during development. This page is a preview. Follow the release for news about public access.
    - - What does the Friends guide cover?
      - Selected moments for six characters in season one. Choose a completed episode, then use Follow to save someone for next time.
    - - Can I stop halfway through a Game of Thrones episode?
      - Yes. In Your progress, select the last scene you finished. The first visit assumes you have finished the pilot.
    - - Is every entry safe from spoilers?
      - The reader filters entries by when the show reveals them. Written summaries still need review and fan comments can give things away.
    - - Does the map show filming locations?
      - No. It follows characters through the fictional world of the TV series. Locations are approximate.
---
## Pitch

A fan companion that answers questions using what a viewer has seen so far.

## What it does

Search people and shared scenes, read recaps, bookmark characters and replay journeys up to a selected scene.

## Tech stack

React and TypeScript reader, Node.js server, story engine and SQLite discussions.

## State

Story Atlas and Across the Hall are working names. The local library covers 73 Game of Thrones episodes and 24 Friends episodes. The guides wait for a selection. The full scene reader assumes the pilot is complete on first use. Written history and summaries need review. Fan discussions are unmoderated.

## Open-source readiness

README present. The preview credits the dataset. Notify Jeffrey Lancaster on publication as requested in his README. Review underlying rights in the 17 tracked art files, imported data, histories and recaps before publishing the reader or repository. Check naming and secrets before release. Licence undecided. Keep private subtitles and discussions out of distribution.

## Rights review, 2026-12-22

- The preview and guides use original commentary and plain text references to the series. No screenshots, story files, subtitles, dialogue or logos. The name describes the subject. Check branding against [EU trade mark regulation, Article 14](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32017R1001) before promotion. No trademark clearance search completed.
- [Lancaster’s reuse statement](https://github.com/jeffreylancaster/game-of-thrones#use-licensing-attribution) covers his contribution. Keep a separate licence inventory for third-party content. Do not promise that a code licence covers everything in the repository.
- **Proposal** — Before publishing the full reader, have Swedish IP counsel review the closest character likenesses and sample longer summaries alongside their sources. Replace or clear uncertain material. See PRV on [AI images](https://www.prv.se/en/copyright/for-users/copyright-on-ai-images/) and [written works](https://www.prv.se/en/copyright/for-users/copyright-for-written-works/).

## Distribution

App Collective preview and three articles. The interactive library and scene reader remain private. See Sources for the local repository.

## Open questions

- Should first visits start before the pilot?
- Which content can ship with the engine, and should discussions wait for moderation?

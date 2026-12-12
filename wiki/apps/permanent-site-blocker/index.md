---
notion_id: 4331f599-42fe-810a-96ee-e1d609d93127
icon: "🚫"
properties:
  Name: Permanent Site Blocker
  Pitch: Chrome extension that permanently blocks sites and filters explicit image search results.
  Platform: [Chrome extension]
  Stack: Chrome Manifest V3, declarativeNetRequest, Jev (TypeSafe) image check
  Stage: Working build
  Local folder: ReactPages/chrome-ext-website-blocker
  OSS readiness: Not started
  Licence: TBD
  IP cleared: Needs check
site:
  icon: block
  category: BrowserApplication
  os: Google Chrome
  stack:
    - Chrome Manifest V3
    - declarativeNetRequest
    - Jev (TypeSafe) image check
  title: "Block Websites on Chrome for Good: Permanent Site Blocker"
  description: A Chrome extension that permanently blocks websites and filters explicit image search results. Built on Manifest V3 and going open source.
  h1: "Permanent Site Blocker: block websites on Chrome, for good"
  lede: Pick the sites that steal your time or your peace. They stay blocked. Explicit image results get filtered too.
  what:
    - Desktop Chrome has no built-in list for blocking sites, so if you want to block websites on Chrome you need an extension or managed policies. Permanent Site Blocker is that extension, made to keep blocks in place.
    - It uses Chrome's Manifest V3 declarativeNetRequest API, so blocking rules run inside the browser instead of reading your traffic. A separate image check filters explicit results out of image search.
  who: People who want a distraction-free or porn-free browser, parents setting up a family computer, and extension developers who want a working Manifest V3 example.
  faq:
    - - How do I block websites on Chrome?
      - Chrome on desktop has no built-in blocklist. Install a blocking extension such as Permanent Site Blocker, add the sites, and they are blocked in every tab.
    - - Does it work with Manifest V3?
      - Yes. It is built on Manifest V3 and uses the declarativeNetRequest API.
    - - Can it block adult content in image search?
      - Yes. Besides blocking whole sites, it filters explicit results out of image search.
    - - Is Permanent Site Blocker open source?
      - It is being prepared for release in the open, so anyone will be able to check exactly what it blocks and how.
---
## Pitch

Permanently block websites and their subdomains, and censor Google Images and Facebook searches with explicit search words or nude images.

## What it does

- Blocks the sites you list, including their subdomains, with Chrome's declarativeNetRequest rules.
- Filters explicit results out of image search, using a Jev (TypeSafe) image check.

## State

Version 1.2.1, Manifest V3. No README and no git remote found.

## Open-source readiness

- Needs a README
- Image check uses Jev: contributors need a way to run without the founder's key

## Open questions

- Is it on the Chrome Web Store?
- No screenshots: it is not on the Chrome Web Store (checked 2026-12-12) and its local folder has no images. Its site page has none for now.

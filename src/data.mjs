// Content for appcollective.dev.
// App data comes from the local wiki in wiki/ (the source of truth; Notion is a published copy).
// Target keywords come from OpenSEO research (US / English, 2026-12-11).

import { loadWiki } from "./wiki.mjs";

export const SITE = {
  name: "App Collective",
  origin: "https://appcollective.dev",
  discord: "https://discord.gg/aQc9RDKyxM",
  tagline: "Real apps, opened up and run together.",
};

// Line icons, 24×24, stroke = currentColor (Solar-style linear treatment).
const ICON = {
  search: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="m20 20-4.8-4.8"/><path d="M8 10.5h5M10.5 8v5" opacity=".5"/>',
  mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21M8.5 21h7"/>',
  block: '<circle cx="12" cy="12" r="8.5"/><path d="m6 18 12-12"/>',
  bike: '<circle cx="6" cy="15.5" r="3.5"/><circle cx="18" cy="15.5" r="3.5"/><path d="M6 15.5 9.5 8h6l2.5 7.5M9.5 8 8.5 5.5H7M12 15.5l3.5-7.5"/>',
  receipt: '<path d="M6 3h12v18l-3-2-3 2-3-2-3 2z"/><path d="M9 8h6M9 11.5h6M9 15h3"/>',
  chart: '<path d="M4 20h16"/><path d="M7 16v-4M12 16V7M17 16v-7"/>',
  map: '<path d="m3 6.5 6-2.5 6 2.5 6-2.5v13.5l-6 2.5-6-2.5-6 2.5z"/><path d="M9 4v13.5M15 6.5V20"/>',
  play: '<rect x="3" y="4" width="18" height="16" rx="3"/><path d="m10 9 5 3-5 3z"/>',
  copy: '<rect x="8" y="8" width="12" height="12" rx="2.5"/><path d="M16 8V6.5A2.5 2.5 0 0 0 13.5 4h-7A2.5 2.5 0 0 0 4 6.5v7A2.5 2.5 0 0 0 6.5 16H8"/>',
  pencil: '<path d="m4 20 1-4.5L15.5 5a2.1 2.1 0 0 1 3 3L8 18.5z"/><path d="m13.5 7 3 3M4 20h6"/>',
  book: '<path d="M5 4.5A1.5 1.5 0 0 1 6.5 3H19v15H6.5A1.5 1.5 0 0 0 5 19.5z"/><path d="M5 19.5A1.5 1.5 0 0 0 6.5 21H19M9 7.5h6"/>',
  bell: '<path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15z"/><path d="M10 20.5h4"/>',
  globe: '<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.5 2.5 3.5 5.3 3.5 8.5s-1 6-3.5 8.5c-2.5-2.5-3.5-5.3-3.5-8.5s1-6 3.5-8.5"/>',
  mountain: '<path d="m3 19 6.5-11 4 6.5 2.5-3.5L21 19z"/><path d="m8 10.5 1.5 1.5 1.5-1.5"/>',
  text: '<path d="M5 6V4.5h14V6M12 4.5v15M9 19.5h6"/>',
  grid: '<rect x="3.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="13.5" width="7" height="7" rx="1.5"/>',
  palette: '<path d="M12 3.5a8.5 8.5 0 0 0 0 17c1.2 0 1.8-.9 1.4-1.9-.5-1.2.3-2.3 1.6-2.3h1.7a3.8 3.8 0 0 0 3.8-3.8C20.5 7.6 16.7 3.5 12 3.5"/><circle cx="7.5" cy="11" r="1"/><circle cx="10.5" cy="7.5" r="1"/><circle cx="15" cy="8" r="1"/>',
};
export const icon = (name, size = 24) =>
  `<svg class="icon" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON[name]}</svg>`;

const SOURCE_STATUS = "Not public yet. Being prepared for release.";
const LICENCE = "To be decided (MIT or AGPL-3.0)";

// Apps come from the local wiki (wiki/apps/<slug>/index.md). Only records with a `site:` block
// are on the site. Screenshots live next to each record and are copied to assets/apps/ by the build.
export const APPS = loadWiki()
  .apps.filter((a) => a.site)
  .map((a) => ({
    slug: a.slug,
    name: a.site.name || a.props.Name,
    pitch: a.props.Pitch,
    platforms: a.props.Platform,
    stage: a.props.Stage,
    ...a.site,
    source: SOURCE_STATUS,
    licence: LICENCE,
    shots: a.screenshots.length
      ? { w: a.screenshot_size[0], h: a.screenshot_size[1], dir: a.dir, files: a.screenshots.map((s) => s.file), items: a.screenshots.map((s) => [s.alt, s.caption]) }
      : null,
  }));

export const STEPS = [
  ["01", "Adopt", "A working app joins the collective. Not an idea or a whitepaper: software people can run today."],
  ["02", "Open", "The code is cleaned up, licensed and published, with a README and first issues for new contributors."],
  ["03", "Grow together", "Members maintain, market and improve the apps, and decide together where each one goes next."],
];

export const PRINCIPLES = [
  ["Open by default", "Code, roadmap and decisions are public."],
  ["Real apps, not promises", "We start with working software, not a whitepaper."],
  ["Contributors steer", "The people who build and use the apps decide where they go."],
  ["Useful before profitable", "Value to users first. Revenue, if any, funds the collective."],
  ["Progressive decentralisation", "Start with a founder steward, hand over power as the community grows."],
];

// Loads the local App Collective wiki (wiki/). These files are the source of truth:
// the site build reads them, and `npm run wiki:publish` copies them one way to Notion.
//
// wiki/index.md                 home page (front matter: title, icon, notion_id, apps_data_source)
// wiki/pages/<key>.md           one file per wiki page (front matter: title, icon, notion_id, parent)
// wiki/apps/<slug>/index.md     one record per app (front matter: notion_id, icon, properties,
//                               screenshots, optional site), images next to it
import { readFileSync, readdirSync, existsSync, writeFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { parse, parseDocument } from "yaml";

export const WIKI = join(dirname(fileURLToPath(import.meta.url)), "..", "wiki");

// Mirrors the Notion "Apps" data source (read 2026-12-12). Keys are the Notion property names.
export const APP_SCHEMA = {
  "Name": { type: "title" },
  "Pitch": { type: "rich_text" },
  "Platform": { type: "multi_select", options: ["iOS", "Android", "macOS", "Web", "Chrome extension", "Node/CLI"] },
  "Stack": { type: "rich_text" },
  "Stage": { type: "select", options: ["Prototype", "Working build", "In store"] },
  "Release status": { type: "select", options: ["No store", "No build", "Build processed", "Update in progress", "Live"] },
  "App Store version": { type: "rich_text" },
  "Play version": { type: "rich_text" },
  "Web version": { type: "rich_text" },
  "Next version": { type: "rich_text" },
  "Current repo": { type: "url" },
  "Local folder": { type: "rich_text" },
  "OSS readiness": { type: "status", options: ["Not started", "Cleaning", "Ready", "Public"] },
  "Licence": { type: "select", options: ["TBD", "MIT", "AGPL-3.0", "Apache-2.0"] },
  "IP cleared": { type: "select", options: ["Yes", "Needs check", "No"] },
  "Last updated": { type: "date" },
  "Notes": { type: "rich_text" },
};

const FM = /^---\n([\s\S]*?)\n---\n?([\s\S]*)$/;
export function readDoc(file) {
  const m = readFileSync(file, "utf8").match(FM);
  if (!m) throw new Error(`${file}: missing front matter`);
  return { meta: parse(m[1]) || {}, body: m[2].trim() + "\n" };
}

// Used by the publisher to store a Notion id it just created. Keeps comments and key order.
export function setNotionId(file, id) {
  const raw = readFileSync(file, "utf8");
  const m = raw.match(FM);
  const doc = parseDocument(m[1]);
  doc.set("notion_id", id);
  writeFileSync(file, `---\n${String(doc).trimEnd()}\n---\n${m[2]}`);
}

export function loadWiki() {
  const index = readDoc(join(WIKI, "index.md"));
  const pagesDir = join(WIKI, "pages");
  const pages = readdirSync(pagesDir)
    .filter((f) => f.endsWith(".md"))
    .sort()
    .map((f) => {
      const { meta, body } = readDoc(join(pagesDir, f));
      return { key: f.slice(0, -3), file: join(pagesDir, f), parent: "index", ...meta, body };
    });
  const appsDir = join(WIKI, "apps");
  const apps = readdirSync(appsDir)
    .filter((d) => existsSync(join(appsDir, d, "index.md")))
    .sort()
    .map((slug) => {
      const file = join(appsDir, slug, "index.md");
      const { meta, body } = readDoc(file);
      return { slug, file, dir: join(appsDir, slug), props: meta.properties || {}, screenshots: meta.screenshots || [], ...meta, body };
    });
  return { index: { key: "index", file: join(WIKI, "index.md"), ...index.meta, body: index.body }, pages, apps };
}

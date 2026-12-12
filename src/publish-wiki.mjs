// Publishes the local wiki (wiki/) to Notion, one way: local → Notion.
// Run only when someone asks to update the wiki:  npm run wiki:publish
// Never part of the site build or the tests.
//
// Needs NOTION_TOKEN (an internal integration token) in the environment or in a git-ignored .env.
// The integration must have read, update and insert content capabilities, and the
// "App Collective Wiki" page must be shared with it.
//
// What it does:
// - every page in wiki/index.md and wiki/pages/: sets title and icon, replaces the body
//   (child pages and inline databases are kept), creates the page if it has no notion_id yet
// - every app in wiki/apps/: matches its Apps row by notion_id (or Name), overwrites all properties
//   and the body, uploads its screenshots, creates the row if missing
// - every Apps row without a local record is moved to the Notion trash (restorable)
// - ids of pages and rows it creates are written back into the local front matter
import { readFileSync } from "node:fs";
import { join, relative } from "node:path";
import { loadWiki, setNotionId, APP_SCHEMA, WIKI } from "./wiki.mjs";
import { mdToBlocks, richText } from "./notion-blocks.mjs";

const API = "https://api.notion.com/v1";
const VERSION = "2025-09-03";
const TOKEN = process.env.NOTION_TOKEN;

if (!TOKEN) {
  console.error(`NOTION_TOKEN is missing, so nothing was published.

To publish the wiki to Notion:
  1. Create an internal integration at https://www.notion.so/profile/integrations
     with read content, update content and insert content capabilities.
  2. In Notion, open "App Collective Wiki" → ••• → Connections → add the integration.
  3. Put the token in .env (git-ignored) as NOTION_TOKEN=..., then run npm run wiki:publish again.`);
  process.exit(1);
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let calls = 0;
async function api(method, path, body, { raw } = {}) {
  for (let attempt = 0; ; attempt++) {
    await sleep(340); // stay under Notion's ~3 requests/second
    calls++;
    const res = await fetch(path.startsWith("http") ? path : API + path, {
      method,
      headers: {
        Authorization: `Bearer ${TOKEN}`,
        "Notion-Version": VERSION,
        ...(raw ? {} : { "Content-Type": "application/json" }),
      },
      body: raw || (body ? JSON.stringify(body) : undefined),
    });
    if ((res.status === 429 || res.status >= 500) && attempt < 5) {
      await sleep((Number(res.headers.get("retry-after")) || 2 ** attempt) * 1000);
      continue;
    }
    const json = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(`${method} ${path} → ${res.status} ${json.code || ""}: ${json.message || ""}`);
    return json;
  }
}

async function listChildren(id) {
  const out = [];
  let cursor;
  do {
    const r = await api("GET", `/blocks/${id}/children?page_size=100${cursor ? `&start_cursor=${cursor}` : ""}`);
    out.push(...r.results);
    cursor = r.has_more ? r.next_cursor : null;
  } while (cursor);
  return out;
}

const KEEP = new Set(["child_page", "child_database"]);
async function replaceBody(pageId, blocks) {
  for (const b of await listChildren(pageId)) if (!KEEP.has(b.type)) await api("DELETE", `/blocks/${b.id}`);
  let after = null;
  for (let i = 0; i < blocks.length; i += 100) {
    const r = await api("PATCH", `/blocks/${pageId}/children`, {
      children: blocks.slice(i, i + 100),
      position: after ? { type: "after_block", after_block: { id: after } } : { type: "start" },
    });
    after = r.results[r.results.length - 1].id;
  }
}

async function uploadImage(file, alt) {
  const name = file.split("/").pop();
  const up = await api("POST", "/file_uploads", { filename: name, content_type: "image/webp" });
  const form = new FormData();
  form.append("file", new Blob([readFileSync(file)], { type: "image/webp" }), name);
  await api("POST", `/file_uploads/${up.id}/send`, null, { raw: form });
  return { object: "block", type: "image", image: { type: "file_upload", file_upload: { id: up.id }, caption: richText(alt || "") } };
}

const icon = (e) => (e ? { type: "emoji", emoji: e } : null);
const title = (t) => [{ type: "text", text: { content: t } }];

function appProperties(props) {
  const out = {};
  for (const [key, spec] of Object.entries(APP_SCHEMA)) {
    const v = props[key];
    const empty = v == null || v === "" || (Array.isArray(v) && !v.length);
    if (spec.type === "title") out[key] = { title: title(String(v)) };
    else if (spec.type === "rich_text") out[key] = { rich_text: empty ? [] : richText(String(v)) };
    else if (spec.type === "multi_select") out[key] = { multi_select: (v || []).map((name) => ({ name })) };
    else if (spec.type === "select") out[key] = { select: empty ? null : { name: v } };
    else if (spec.type === "status") out[key] = empty ? undefined : { status: { name: v } };
    else if (spec.type === "url") out[key] = { url: empty ? null : String(v) };
    else if (spec.type === "date") out[key] = { date: empty ? null : { start: String(v) } };
    if (out[key] === undefined) delete out[key];
  }
  return out;
}

const rel = (f) => relative(join(WIKI, ".."), f);
const wiki = loadWiki();
const done = { pages: [], created: [], apps: [], archived: [] };

await api("GET", "/users/me"); // fails fast on a bad token

// ---------------------------------------------------------------- pages
const byKey = { index: wiki.index, ...Object.fromEntries(wiki.pages.map((p) => [p.key, p])) };
const depth = (p) => (p.key === "index" ? 0 : 1 + depth(byKey[p.parent]));
for (const page of [wiki.index, ...wiki.pages].sort((a, b) => depth(a) - depth(b))) {
  if (!page.notion_id) {
    const parent = byKey[page.parent]?.notion_id;
    if (!parent) throw new Error(`${rel(page.file)}: parent "${page.parent}" has no notion_id`);
    const r = await api("POST", "/pages", { parent: { page_id: parent }, properties: { title: { title: title(page.title) } }, icon: icon(page.icon) });
    page.notion_id = r.id;
    setNotionId(page.file, r.id);
    done.created.push(rel(page.file));
  } else {
    await api("PATCH", `/pages/${page.notion_id}`, { properties: { title: { title: title(page.title) } }, icon: icon(page.icon) });
  }
  await replaceBody(page.notion_id, mdToBlocks(page.body));
  done.pages.push(page.title);
  console.log(`page  ${page.title}`);
}

// ---------------------------------------------------------------- apps
const ds = wiki.index.apps_data_source;
const rows = [];
let cursor;
do {
  const r = await api("POST", `/data_sources/${ds}/query`, { page_size: 100, ...(cursor ? { start_cursor: cursor } : {}) });
  rows.push(...r.results);
  cursor = r.has_more ? r.next_cursor : null;
} while (cursor);
const rowName = (r) => (r.properties.Name?.title || []).map((t) => t.plain_text).join("");
const norm = (id) => (id || "").replace(/-/g, "");
const matched = new Set();

for (const app of wiki.apps) {
  let row = rows.find((r) => norm(r.id) === norm(app.notion_id)) || rows.find((r) => rowName(r) === app.props.Name);
  const properties = appProperties(app.props);
  if (row) {
    await api("PATCH", `/pages/${row.id}`, { properties, icon: icon(app.icon) });
  } else {
    row = await api("POST", "/pages", { parent: { type: "data_source_id", data_source_id: ds }, properties, icon: icon(app.icon) });
    done.created.push(rel(app.file));
  }
  if (norm(row.id) !== norm(app.notion_id)) setNotionId(app.file, row.id);
  matched.add(norm(row.id));

  const blocks = mdToBlocks(app.body);
  if (app.screenshots.length) {
    blocks.push(...mdToBlocks("## Screenshots"));
    for (const s of app.screenshots) blocks.push(await uploadImage(join(app.dir, s.file), s.alt));
  }
  await replaceBody(row.id, blocks);
  done.apps.push(app.props.Name);
  console.log(`app   ${app.props.Name}${app.screenshots.length ? ` (${app.screenshots.length} screenshots)` : ""}`);
}

for (const r of rows)
  if (!matched.has(norm(r.id))) {
    await api("PATCH", `/pages/${r.id}`, { in_trash: true });
    done.archived.push(rowName(r));
    console.log(`trash ${rowName(r)}`);
  }

console.log(`
Published ${done.pages.length} pages and ${done.apps.length} apps to Notion in ${calls} API calls.
Moved to trash: ${done.archived.join(", ") || "none"}.
Created: ${done.created.join(", ") || "none"}${done.created.length ? " (ids written back; commit those files)" : ""}.`);

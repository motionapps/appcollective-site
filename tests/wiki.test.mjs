// Tests for the local wiki (wiki/), the source of truth for App Collective.
// Notion is a one-way copy built from these files by `npm run wiki:publish`.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync, statSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { loadWiki, APP_SCHEMA } from "../src/wiki.mjs";
import { mdToBlocks } from "../src/notion-blocks.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const wiki = loadWiki();

// Roster decided by the founder on 2026-12-12.
const ROSTER = [
  "borderland-map", "brand-lab", "climbing-grades", "collage-collection", "color-rise", "copy-quick", "my-private-diary",
  "permanent-site-blocker", "pexture", "photos-in-maps", "quick-reminder", "ravens-record", "sketch-bench", "slog",
];
const ON_SITE = ["borderland-map", "brand-lab", "climbing-grades", "collage-collection", "color-rise", "copy-quick", "my-private-diary", "permanent-site-blocker", "pexture", "photos-in-maps", "quick-reminder", "ravens-record", "sketch-bench", "slog"];
const PAGES = ["schema", "vision", "governance", "playbook", "marketing", "roadmap", "decision-log", "log", "sources", "light-paper", "hermodex"];

describe("wiki: apps", () => {
  test("one record per app in the roster, nothing else", () => {
    assert.deepEqual(wiki.apps.map((a) => a.slug).sort(), ROSTER);
  });
  test("only apps with a site block are on the site", () => {
    assert.deepEqual(wiki.apps.filter((a) => a.site).map((a) => a.slug).sort(), ON_SITE);
  });
  for (const slug of ROSTER) {
    test(`${slug} mirrors the Notion Apps schema`, () => {
      const a = wiki.apps.find((x) => x.slug === slug);
      assert.ok(a, "record exists");
      assert.ok(a.props.Name, "Name");
      assert.ok(a.props.Pitch, "Pitch");
      for (const [key, value] of Object.entries(a.props)) {
        const spec = APP_SCHEMA[key];
        assert.ok(spec, `unknown property "${key}"`);
        if (value == null || value === "") continue;
        if (spec.options && spec.type === "multi_select")
          for (const v of value) assert.ok(spec.options.includes(v), `${key}: ${v}`);
        else if (spec.options) assert.ok(spec.options.includes(value), `${key}: ${value}`);
        if (spec.type === "date") assert.match(String(value), /^\d{4}-\d{2}-\d{2}$/, key);
      }
      for (const h of ["## Pitch", "## What it does", "## Open questions"]) assert.ok(a.body.includes(h), `body has ${h}`);
    });
    test(`${slug} screenshots exist next to the record`, () => {
      const a = wiki.apps.find((x) => x.slug === slug);
      for (const s of a.screenshots) {
        const f = join(ROOT, "wiki/apps", slug, s.file);
        assert.ok(existsSync(f), s.file);
        assert.ok(statSync(f).size < 100 * 1024, `${s.file} over 100 KB`);
        assert.ok(s.alt && s.alt.length >= 20, `${s.file} alt`);
      }
    });
  }
  test("site apps carry the copy the site needs", () => {
    for (const a of wiki.apps.filter((x) => x.site))
      for (const k of ["icon", "category", "os", "title", "description", "h1", "lede", "what", "who", "faq", "stack"])
        assert.ok(a.site[k], `${a.slug} site.${k}`);
  });
});

describe("wiki: pages", () => {
  test("every wiki page is a local file with a title", () => {
    assert.ok(wiki.index.title, "index title");
    assert.deepEqual(wiki.pages.map((p) => p.key).sort(), [...PAGES].sort());
    for (const p of wiki.pages) assert.ok(p.title && p.body.trim(), p.key);
  });
  test("every page parent exists", () => {
    const keys = new Set(["index", ...wiki.pages.map((p) => p.key)]);
    for (const p of wiki.pages) assert.ok(keys.has(p.parent), `${p.key} → ${p.parent}`);
  });
  test("the Decision Log records the move to a local wiki and the new roster", () => {
    const d = wiki.pages.find((p) => p.key === "decision-log").body;
    assert.match(d, /2026-12-12[^\n]*local/i);
    assert.match(d, /2026-12-12[^\n]*Pexture/);
  });
  test("no secrets in the wiki", () => {
    const all = [wiki.index.body, ...wiki.pages.map((p) => p.body), ...wiki.apps.map((a) => a.body)].join("\n");
    assert.doesNotMatch(all, /sk-ant-|ntn_|secret_[A-Za-z0-9]{20,}|AKIA[0-9A-Z]{16}/);
  });
});

describe("markdown → Notion blocks", () => {
  const md = [
    "## Heading",
    "",
    "Text with **bold**, *italic*, `code` and a [link](https://example.com).",
    "",
    "- one",
    "  - nested",
    "- [ ] todo",
    "- [x] done",
    "",
    "1. first",
    "",
    "> 💡 A callout",
    "",
    "| A | B |",
    "| --- | --- |",
    "| 1 | 2 |",
  ].join("\n");
  const blocks = mdToBlocks(md);
  test("block types", () => {
    assert.deepEqual(blocks.map((b) => b.type), ["heading_2", "paragraph", "bulleted_list_item", "to_do", "to_do", "numbered_list_item", "callout", "table"]);
  });
  test("inline formatting and links", () => {
    const rt = blocks[1].paragraph.rich_text;
    assert.ok(rt.find((t) => t.text.content === "bold" && t.annotations.bold));
    assert.ok(rt.find((t) => t.text.content === "italic" && t.annotations.italic));
    assert.ok(rt.find((t) => t.text.content === "code" && t.annotations.code));
    assert.ok(rt.find((t) => t.text.content === "link" && t.text.link.url === "https://example.com"));
  });
  test("nesting, checkboxes, callout icon and table cells", () => {
    assert.equal(blocks[2].bulleted_list_item.children[0].bulleted_list_item.rich_text[0].text.content, "nested");
    assert.equal(blocks[3].to_do.checked, false);
    assert.equal(blocks[4].to_do.checked, true);
    assert.equal(blocks[6].callout.icon.emoji, "💡");
    assert.equal(blocks[7].table.table_width, 2);
    assert.equal(blocks[7].table.children.length, 2);
    assert.equal(blocks[7].table.children[1].table_row.cells[1][0].text.content, "2");
  });
  test("long text is split under Notion's 2000-character limit", () => {
    const [b] = mdToBlocks("x".repeat(4500));
    assert.ok(b.paragraph.rich_text.every((t) => t.text.content.length <= 2000));
    assert.equal(b.paragraph.rich_text.map((t) => t.text.content).join("").length, 4500);
  });
  test("every wiki file converts", () => {
    for (const p of [wiki.index, ...wiki.pages, ...wiki.apps]) assert.ok(mdToBlocks(p.body).length > 0, p.key || p.slug);
  });
});

describe("publishing is on request only", () => {
  const pkg = JSON.parse(readFileSync(join(ROOT, "package.json"), "utf8"));
  test("build and test never publish", () => {
    for (const k of ["build", "test", "dev"]) assert.doesNotMatch(pkg.scripts[k], /publish|notion/i, k);
    for (const f of ["src/build.mjs", "src/data.mjs", "src/wiki.mjs"])
      assert.doesNotMatch(readFileSync(join(ROOT, f), "utf8"), /publish-wiki|api\.notion\.com/, f);
  });
  test("there is an explicit publish script", () => {
    assert.match(pkg.scripts["wiki:publish"], /src\/publish-wiki\.mjs/);
  });
  test(".env is git-ignored", () => {
    assert.match(readFileSync(join(ROOT, ".gitignore"), "utf8"), /^\.env$/m);
  });
});

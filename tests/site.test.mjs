// Acceptance tests for appcollective.dev.
// Run `npm test` (builds first). These describe what the site must do;
// the build in src/ exists to make them pass.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync, readdirSync, statSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const ORIGIN = "https://appcollective.dev";
const read = (p) => readFileSync(join(ROOT, p), "utf8");

// ---------- the spec ----------
// Apps on the site: wiki records (wiki/apps/) that have a `site:` block. Roster decided 2026-12-12.
const APPS = {
  "ravens-record": "game of thrones wiki",
  "permanent-site-blocker": "block websites on chrome",
  "borderland-map": "the borderland",
  "brand-lab": "story video",
  "copy-quick": "copy and paste",
  "sketch-bench": "photo to sketch",
  // Added 2026-12-12; keywords from OpenSEO research (US/en, 2026-12-12).
  "my-private-diary": "private diary app",
  "quick-reminder": "reminder app",
  "photos-in-maps": "photo map",
  "climbing-grades": "climbing grades",
  "pexture": "text on photo",
  "collage-collection": "collage app",
  "color-rise": "coloring app",
  "slog": "sex tracking app",
};
// App Store screenshots shown on app pages (only apps with a store listing).
const SHOTS = {
  "copy-quick": 2, "sketch-bench": 3, "brand-lab": 4, "borderland-map": 1,
  "my-private-diary": 4, "quick-reminder": 4, "photos-in-maps": 4, "climbing-grades": 4,
  "pexture": 2, "collage-collection": 4, "color-rise": 3, "slog": 4,
};
// Main guide per app: [post slug, target keyword from OpenSEO research, US/en, 2026-12-11].
const POSTS = {
  "ravens-record": ["game-of-thrones-character-guide", "game of thrones character guide"],
  "permanent-site-blocker": ["how-to-block-websites-on-chrome", "how to block websites on chrome"],
  "borderland-map": ["borderland-festival-map", "borderland festival"],
  "brand-lab": ["story-video-maker-guide", "story video maker"],
  "copy-quick": ["clipboard-manager-iphone", "clipboard manager"],
  "sketch-bench": ["turn-photo-into-sketch", "turn a photo into a sketch"],
  // Added 2026-12-12 (OpenSEO, US/en, 2026-12-12).
  "my-private-diary": ["how-to-start-a-journal", "how to start a journal"],
  "quick-reminder": ["how-to-set-a-reminder-on-iphone", "how to set a reminder on iphone"],
  "photos-in-maps": ["country-outline-photo", "country outline"],
  "climbing-grades": ["bouldering-grades", "bouldering grades"],
  "pexture": ["how-to-add-text-to-a-photo-on-iphone", "how to add text to a photo on iphone"],
  "collage-collection": ["how-to-make-a-collage-on-iphone", "how to make a collage on iphone"],
  "color-rise": ["photo-to-coloring-page", "photo to coloring page"],
  "slog": ["how-often-do-couples-have-sex", "how often do couples have sex"],
};
// Posts about the collective itself, not one app: [post slug]: [keyword, page the post points to].
const COLLECTIVE_POSTS = {
  "dao-for-apps": ["dao for apps", "/governance/"],
  "how-to-grow-an-app-together": ["how to grow an app", "/contribute/"],
};
const guides = [...Object.entries(POSTS),
  ["ravens-record", ["friends-season-one-characters", "friends season one characters"]],
  ["ravens-record", ["game-of-thrones-map-by-episode", "game of thrones map by episode"]],
];
const PAGES = {
  "/": "open source apps",
  "/blog/": "blog",
  ...Object.fromEntries(guides.map(([, [p, k]]) => [`/blog/${p}/`, k])),
  ...Object.fromEntries(Object.entries(COLLECTIVE_POSTS).map(([p, [k]]) => [`/blog/${p}/`, k])),
  ...Object.fromEntries(Object.entries(APPS).map(([s, k]) => [`/apps/${s}/`, k])),
  "/apps/": "open source apps",
  "/manifesto/": "indie apps",
  "/governance/": "dao",
  "/contribute/": "contribute to open source",
  "/privacy/": "privacy policy",
  "/privacy/slog/": "slog",
  "/privacy/photo-apps/": "pexture",
};
// Built but hidden for now (2026-12-12): not linked, not in the sitemap or llms.txt, noindex.
const HIDDEN = ["/brand/"];
// Removed from the collective 2026-12-12 (plus older exclusions).
const REMOVED = { "hita": "Hita", "speech-to-text": "SpeechToText", "snapbike": "SnapBike", "bokio-automation": "Bokio", "meta-ads": "meta-ads" };
const REMOVED_POSTS = ["how-to-find-files-on-mac", "how-to-transcribe-voice-memos", "bike-repair-cost", "automate-bookkeeping-bokio", "meta-marketing-api-guide"];
// In the wiki but not on the site until they have site text and a post.
const WIKI_ONLY = [];
const EXCLUDED = [...Object.values(REMOVED), "Breathing App", "Breathwork", "Barcode Scanner", "kategoribilder", "anytype", "find-skill", "inleverans", "skyltskapare", "butikskollen"];
const THEMES = ["lumen", "nomadra", "blend"];
const TOKENS = ["--bg", "--surface", "--ink", "--ink-soft", "--line", "--accent", "--accent-strong", "--on-accent", "--font-display", "--font-body", "--font-label", "--r-card", "--r-control", "--dot"];

const fileFor = (path) => (path.endsWith("/") ? `${path}index.html` : path).replace(/^\//, "");
const html = Object.fromEntries(
  Object.keys(PAGES).map((p) => [p, existsSync(join(ROOT, fileFor(p))) ? read(fileFor(p)) : ""])
);

// ---------- tiny HTML helpers (we control the markup) ----------
const all = (s, re) => [...s.matchAll(re)];
const meta = (s, attr, name) =>
  (s.match(new RegExp(`<meta[^>]+${attr}="${name}"[^>]*content="([^"]*)"`, "i")) || [])[1];
const title = (s) => (s.match(/<title>([^<]*)<\/title>/) || [])[1] || "";
const text = (s) =>
  s.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, " ").replace(/<[^>]+>/g, " ").replace(/&amp;/g, "&").replace(/\s+/g, " ");
const jsonld = (s) =>
  all(s, /<script type="application\/ld\+json">([\s\S]*?)<\/script>/g).map((m) => JSON.parse(m[1]));
const types = (s) => jsonld(s).flatMap((j) => (j["@graph"] || [j]).map((n) => n["@type"]));
const decode = (v) => v.replace(/&amp;/g, "&").replace(/&#39;/g, "'").replace(/&quot;/g, '"');

// ---------- colour helpers ----------
const hexToRgb = (h) => {
  h = h.replace("#", "");
  if (h.length === 3) h = [...h].map((c) => c + c).join("");
  return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16));
};
const lum = (rgb) => {
  const [r, g, b] = rgb.map((v) => {
    v /= 255;
    return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const contrast = (a, b) => {
  const [x, y] = [lum(hexToRgb(a)), lum(hexToRgb(b))].sort((p, q) => q - p);
  return (x + 0.05) / (y + 0.05);
};
const css = existsSync(join(ROOT, "assets/site.css")) ? read("assets/site.css") : "";
const themeBlock = (t) => (css.match(new RegExp(`\\[data-theme="${t}"\\]\\s*\\{([^}]*)\\}`)) || [])[1] || "";
const token = (t, name) => (themeBlock(t).match(new RegExp(`${name}:\\s*([^;]+);`)) || [])[1]?.trim();

// =====================================================================

describe("pages exist", () => {
  for (const p of [...Object.keys(PAGES), "/404.html"]) {
    test(p, () => assert.ok(existsSync(join(ROOT, fileFor(p))), `missing ${fileFor(p)}`));
  }
});

describe("on-page SEO", () => {
  const titles = new Set();
  const descs = new Set();
  for (const [p, kw] of Object.entries(PAGES)) {
    test(p, () => {
      const s = html[p];
      assert.match(s, /^<!DOCTYPE html>/i);
      assert.match(s, /<html lang="en"/);
      assert.match(s, /<meta name="viewport" content="width=device-width, initial-scale=1">/);
      const t = decode(title(s));
      assert.ok(t.length >= 25 && t.length <= 65, `title length ${t.length}: ${t}`);
      assert.ok(!titles.has(t), `duplicate title ${t}`);
      titles.add(t);
      const d = decode(meta(s, "name", "description") || "");
      assert.ok(d.length >= 70 && d.length <= 160, `description length ${d.length}: ${d}`);
      assert.ok(!descs.has(d), "duplicate description");
      descs.add(d);
      assert.equal(all(s, /<h1[\s>]/g).length, 1, "exactly one h1");
      assert.match(s, new RegExp(`<link rel="canonical" href="${ORIGIN}${p}">`));
      for (const og of ["og:title", "og:description", "og:url", "og:image", "og:type", "og:site_name"])
        assert.ok(meta(s, "property", og), `missing ${og}`);
      assert.equal(meta(s, "property", "og:url"), ORIGIN + p);
      assert.equal(meta(s, "name", "twitter:card"), "summary_large_image");
      assert.match(s, /<link rel="icon"/);
      // primary keyword in title/h1/description AND in the body copy
      const h1 = text((s.match(/<h1[^>]*>([\s\S]*?)<\/h1>/) || [])[1] || "");
      const head = `${t} ${h1} ${d}`.toLowerCase();
      assert.ok(head.includes(kw), `keyword "${kw}" not in title/h1/description`);
      assert.ok(text(s).toLowerCase().includes(kw), `keyword "${kw}" not in body`);
      assert.ok(jsonld(s).length >= 1, "no JSON-LD");
    });
  }
  test("404 is noindex", () => assert.match(read("404.html"), /<meta name="robots" content="noindex">/));
});

describe("structured data", () => {
  test("home: Organization, WebSite and an ItemList of all apps", () => {
    const s = html["/"];
    const ts = types(s);
    for (const t of ["Organization", "WebSite", "ItemList"]) assert.ok(ts.includes(t), `missing ${t}`);
    const list = jsonld(s).flatMap((j) => j["@graph"] || [j]).find((n) => n["@type"] === "ItemList");
    assert.equal(list.itemListElement.length, Object.keys(APPS).length);
  });
  for (const slug of Object.keys(APPS)) {
    test(`/apps/${slug}/: SoftwareApplication, BreadcrumbList, FAQPage`, () => {
      const nodes = jsonld(html[`/apps/${slug}/`]).flatMap((j) => j["@graph"] || [j]);
      const app = nodes.find((n) => n["@type"] === "SoftwareApplication");
      assert.ok(app, "no SoftwareApplication");
      for (const k of ["name", "description", "operatingSystem", "applicationCategory", "url"]) assert.ok(app[k], `app.${k}`);
      assert.ok(nodes.find((n) => n["@type"] === "BreadcrumbList"));
      const faq = nodes.find((n) => n["@type"] === "FAQPage");
      assert.ok(faq && faq.mainEntity.length >= 3, "FAQPage with ≥3 questions");
    });
  }
});

describe("content rules from the wiki", () => {
  test("home links to every app page", () => {
    for (const slug of Object.keys(APPS)) assert.match(html["/"], new RegExp(`href="/apps/${slug}/"`));
  });
  test("excluded apps never appear", () => {
    for (const [p, s] of Object.entries(html))
      for (const name of EXCLUDED) assert.ok(!s.toLowerCase().includes(name.toLowerCase()), `${name} on ${p}`);
  });
  test("removed and wiki-only apps have no pages, posts or images", () => {
    for (const slug of [...Object.keys(REMOVED), ...WIKI_ONLY]) {
      assert.ok(!existsSync(join(ROOT, "apps", slug)), `apps/${slug}`);
      assert.ok(!existsSync(join(ROOT, "assets/apps", slug)), `assets/apps/${slug}`);
    }
    for (const post of REMOVED_POSTS) assert.ok(!existsSync(join(ROOT, "blog", post)), `blog/${post}`);
  });
  test("no links to private repos and no invented store badges", () => {
    for (const [p, s] of Object.entries(html)) {
      assert.doesNotMatch(s, /github\.com\/motionapps|bitbucket\.org|oojojjeoo/, p);
      assert.doesNotMatch(s, /apps\.apple\.com|play\.google\.com|chromewebstore/, p);
    }
  });
  test("no token sale is promised", () => {
    for (const [p, s] of Object.entries(html)) assert.doesNotMatch(text(s), /buy (our |the )?tokens?|token sale (is|starts|opens)/i, p);
  });
  test("app pages show stage, platforms and stack", () => {
    for (const slug of Object.keys(APPS)) {
      const s = html[`/apps/${slug}/`];
      for (const label of ["Stage", "Platforms", "Built with", "Source"]) assert.match(s, new RegExp(`>${label}<`), `${slug} ${label}`);
    }
  });
  test("each app page links to two other apps (internal linking)", () => {
    for (const slug of Object.keys(APPS)) {
      const others = all(html[`/apps/${slug}/`], /href="\/apps\/([a-z-]+)\/"/g).map((m) => m[1]).filter((x) => x !== slug);
      assert.ok(new Set(others).size >= 2, slug);
    }
  });
});

describe("app screenshots from the App Store", () => {
  for (const slug of Object.keys(APPS)) {
    const n = SHOTS[slug] || 0;
    test(`/apps/${slug}/ shows ${n} screenshot(s)`, () => {
      const s = html[`/apps/${slug}/`];
      const imgs = all(s, /<img[^>]*>/g).map((m) => m[0]);
      assert.equal(imgs.length, n, `${slug} img count`);
      if (!n) return assert.doesNotMatch(s, /id="screenshots"/);
      assert.match(s, /<section class="section" id="screenshots"/);
      for (const img of imgs) {
        const src = (img.match(/src="([^"]+)"/) || [])[1];
        assert.match(src, new RegExp(`^/assets/apps/${slug}/\\d+\\.webp$`), src);
        assert.ok(existsSync(join(ROOT, src.slice(1))), `missing ${src}`);
        assert.ok(statSync(join(ROOT, src.slice(1))).size < 100 * 1024, `${src} over 100 KB`);
        assert.match(img, /width="\d+" height="\d+"/, "explicit size (no CLS)");
        assert.match(img, /loading="lazy"/);
        const alt = (img.match(/alt="([^"]*)"/) || [])[1] || "";
        assert.ok(alt.length >= 20, `alt too short: ${alt}`);
      }
      const app = jsonld(s).flatMap((j) => j["@graph"] || [j]).find((n) => n["@type"] === "SoftwareApplication");
      assert.equal(app.screenshot.length, n, "SoftwareApplication.screenshot");
    });
  }
});

describe("blog: app guides", () => {
  test("nav links to the blog on every page", () => {
    for (const [p, s] of Object.entries(html)) assert.match(s, /<nav class="nav-links"[\s\S]*?href="\/blog\/"/, p);
  });
  test("blog index links every post and has a Blog/ItemList schema", () => {
    const s = html["/blog/"];
    for (const [, [post]] of guides) assert.match(s, new RegExp(`href="/blog/${post}/"`), post);
    assert.ok(types(s).includes("Blog"), "Blog schema");
  });
  for (const [slug, [post, kw]] of guides) {
    const path = `/blog/${post}/`;
    test(`${path}`, () => {
      const s = html[path];
      const nodes = jsonld(s).flatMap((j) => j["@graph"] || [j]);
      const bp = nodes.find((n) => n["@type"] === "BlogPosting");
      assert.ok(bp, "BlogPosting");
      for (const k of ["headline", "description", "datePublished", "dateModified", "author", "publisher", "mainEntityOfPage", "about", "keywords"]) assert.ok(bp[k], `BlogPosting.${k}`);
      assert.ok(bp.headline.length <= 110, "headline ≤ 110 chars");
      assert.equal(bp.about.url, `${ORIGIN}/apps/${slug}/`);
      assert.ok(nodes.find((n) => n["@type"] === "BreadcrumbList"), "breadcrumbs");
      assert.ok(nodes.find((n) => n["@type"] === "FAQPage"), "FAQ");
      assert.equal(meta(s, "property", "og:type"), "article");
      const words = text((s.match(/<article[\s\S]*?<\/article>/) || [""])[0]).split(" ").filter(Boolean).length;
      assert.ok(words >= 800, `only ${words} words`);
      assert.ok(all(s, /<article[\s\S]*?<\/article>/g).length === 1, "one article");
      assert.ok(all(s, /<h2[\s>]/g).length >= 4, "≥4 h2 sections");
      assert.ok(all(s, /<h2[^>]*>([\s\S]*?)<\/h2>/g).some((m) => text(m[1]).toLowerCase().includes(kw.split(" ").slice(-2).join(" "))), "keyword phrase in an h2");
      const first = text((s.match(/<article[\s\S]*?<p[^>]*>([\s\S]*?)<\/p>/) || [])[1] || "").toLowerCase();
      assert.ok(first.includes(kw), `keyword not in first paragraph: ${first.slice(0, 120)}`);
      assert.match(s, new RegExp(`<article[\\s\\S]*href="/apps/${slug}/"[\\s\\S]*</article>`), "post links to its app");
      assert.match(html[`/apps/${slug}/`], new RegExp(`href="${path}"`), "app page links to its post");
    });
  }
});

describe("blog: posts about the collective", () => {
  for (const [post, [kw, target]] of Object.entries(COLLECTIVE_POSTS)) {
    const path = `/blog/${post}/`;
    test(path, () => {
      const s = html[path];
      const article = (s.match(/<article[\s\S]*?<\/article>/) || [""])[0];
      const nodes = jsonld(s).flatMap((j) => j["@graph"] || [j]);
      const bp = nodes.find((n) => n["@type"] === "BlogPosting");
      assert.ok(bp, "BlogPosting");
      assert.equal(bp.about["@type"], "Organization");
      assert.ok(nodes.find((n) => n["@type"] === "FAQPage"), "FAQ");
      assert.equal(meta(s, "property", "og:type"), "article");
      assert.ok(text(article).split(" ").filter(Boolean).length >= 800, "≥800 words");
      const first = text((article.match(/<p[^>]*>([\s\S]*?)<\/p>/) || [])[1] || "").toLowerCase();
      assert.ok(first.includes(kw), "keyword in first paragraph");
      assert.ok(article.includes(`href="${target}"`), `links to ${target}`);
      assert.match(s, /href="https:\/\/discord\.gg\//, "Discord call to action");
      assert.match(html["/blog/"], new RegExp(`href="${path}"`), "on the blog index");
      assert.doesNotMatch(s, /undefined/);
    });
  }
  test("the DAO post says plainly that there is no DAO or token yet", () => {
    const t = text(html["/blog/dao-for-apps/"]);
    assert.match(t, /not a DAO yet/i);
    assert.match(t, /there is no token/i);
  });
});

describe("crawlability", () => {
  const sitemap = existsSync(join(ROOT, "sitemap.xml")) ? read("sitemap.xml") : "";
  test("sitemap lists every indexable page and nothing else", () => {
    const locs = all(sitemap, /<loc>([^<]+)<\/loc>/g).map((m) => m[1]).sort();
    assert.deepEqual(locs, Object.keys(PAGES).map((p) => ORIGIN + p).sort());
  });
  test("robots.txt allows crawling and points at the sitemap", () => {
    const r = read("robots.txt");
    assert.match(r, /User-agent: \*/);
    assert.doesNotMatch(r, /Disallow: \/\s*$/m);
    assert.match(r, new RegExp(`Sitemap: ${ORIGIN}/sitemap.xml`));
  });
  test("llms.txt describes the site and links every page", () => {
    const l = read("llms.txt");
    assert.match(l, /^# App Collective/);
    for (const p of Object.keys(PAGES)) assert.ok(l.includes(ORIGIN + p), p);
  });
  test(".nojekyll and CNAME are present", () => {
    assert.ok(existsSync(join(ROOT, ".nojekyll")));
    assert.equal(read("CNAME").trim(), "appcollective.dev");
  });
  test("every internal link and anchor resolves", () => {
    for (const [p, s] of Object.entries({ ...html, "/404.html": read("404.html") })) {
      for (const [, href] of all(s, /href="([^"]+)"/g)) {
        if (/^(https?:|mailto:)/.test(href)) continue;
        const [path, hash] = href.split("#");
        const target = path ? path : p;
        if (path) {
          const f = path.endsWith("/") ? `${path}index.html` : path;
          assert.ok(existsSync(join(ROOT, f.replace(/^\//, ""))), `${p} → ${href}`);
        }
        if (hash) {
          const doc = path ? read(fileFor(target)) : s;
          assert.match(doc, new RegExp(`id="${hash}"`), `${p} → #${hash}`);
        }
      }
    }
  });
  test("og image exists", () => assert.ok(existsSync(join(ROOT, "assets/og.png"))));
});

describe("themes: dark (LUMEN), light (Nomadra) and blend", () => {
  for (const t of THEMES) {
    test(`${t} defines every token`, () => {
      for (const k of TOKENS) assert.ok(token(t, k), `${t} ${k}`);
    });
    test(`${t} meets WCAG AA contrast`, () => {
      const c = (a, b) => contrast(token(t, a), token(t, b));
      assert.ok(c("--ink", "--bg") >= 7, `ink/bg ${c("--ink", "--bg")}`);
      assert.ok(c("--ink-soft", "--bg") >= 4.5, `soft/bg ${c("--ink-soft", "--bg")}`);
      assert.ok(c("--ink", "--surface") >= 4.5, "ink/surface");
      assert.ok(c("--ink-soft", "--surface") >= 4.5, `soft/surface ${c("--ink-soft", "--surface")}`);
      assert.ok(c("--on-accent", "--accent-strong") >= 4.5, `button ${c("--on-accent", "--accent-strong")}`);
      assert.ok(c("--accent-strong", "--bg") >= 4.5, `link ${c("--accent-strong", "--bg")}`);
    });
  }
  test("design-file signatures are kept", () => {
    assert.equal(token("lumen", "--accent"), "#3bff8e");
    assert.equal(token("lumen", "--bg"), "#020806");
    assert.equal(token("nomadra", "--accent"), "#e35c3a");
    assert.equal(token("nomadra", "--ink"), "#202a5b");
    assert.match(token("lumen", "--font-display"), /Space Grotesk/);
    assert.match(token("nomadra", "--font-display"), /Poppins/);
  });
  // Decided 2026-12-12: the site uses Blend only. The switch code stays, but the switch is not shown.
  test("every page uses the Blend theme and shows no theme switch", () => {
    for (const [p, s] of Object.entries(html)) {
      assert.match(s, /<html lang="en" data-theme="blend"/, `${p} not blend`);
      assert.doesNotMatch(s.split("</head>")[0], /localStorage/, `${p} still reads a saved theme`);
      assert.doesNotMatch(s, /data-set-theme=/, `${p} shows the theme switch`);
    }
  });
});

describe("design system", () => {
  test("spacing scale sits on the 4px grid", () => {
    const space = all(css, /--space-[\w-]+:\s*(\d+)px/g).map((m) => +m[1]);
    assert.ok(space.length >= 8, "at least 8 spacing steps");
    for (const v of space) assert.equal(v % 4, 0, `${v}px is off-grid`);
  });
  test("motion respects prefers-reduced-motion", () => {
    assert.match(css, /@media \(prefers-reduced-motion: reduce\)/);
    assert.match(read("assets/site.js"), /prefers-reduced-motion/);
  });
  test("brand page documents the system", () => {
    const s = read("brand/index.html");
    for (const id of ["colour", "typography", "spacing", "radii", "elevation", "components", "motion", "voice", "dos-and-donts"])
      assert.match(s, new RegExp(`id="${id}"`), id);
    for (const t of THEMES) assert.match(s, new RegExp(t, "i"));
  });
  test("accessibility basics on every page", () => {
    for (const [p, s] of Object.entries(html)) {
      assert.match(s, /<a class="skip" href="#main">/, `${p} skip link`);
      assert.match(s, /<main id="main"/, `${p} main`);
      for (const [img] of all(s, /<img[^>]*>/g)) assert.match(img, /alt="/, `${p} img alt`);
      for (const [, attrs] of all(s, /<canvas([^>]*)>/g)) assert.match(attrs, /aria-hidden="true"/, `${p} canvas`);
    }
  });
});

describe("performance budget", () => {
  const size = (f) => statSync(join(ROOT, f)).size;
  test("CSS + JS under 60 KB, no third-party scripts", () => {
    assert.ok(size("assets/site.css") + size("assets/site.js") < 60 * 1024);
    for (const [p, s] of Object.entries(html)) assert.doesNotMatch(s, /<script[^>]+src="https?:/, p);
  });
  test("each HTML page under 60 KB", () => {
    for (const p of Object.keys(PAGES)) assert.ok(size(fileFor(p)) < 60 * 1024, p);
  });
  test("no leftover build artefacts at the root", () => {
    const allowed = new Set(["index.html", "404.html", "sitemap.xml", "robots.txt", "llms.txt", "app-ads.txt", "CNAME", "AGENTS.md", "package.json", "README.md", ".nojekyll", ".gitignore", ".git", ".DS_Store", "apps", "manifesto", "governance", "contribute", "brand", "assets", "src", "tests", "webpage", "blog", "privacy", "wiki", "node_modules", "package-lock.json", ".env", "App Collevtive Light paper.txt", "appcollective.code-workspace", ".agents", ".claude", "build", "fastlane", "scripts", "skills-lock.json", "x"]);
    for (const f of readdirSync(ROOT)) assert.ok(allowed.has(f), `unexpected ${f}`);
  });
});

describe("privacy policy", () => {
  test("has a part for each app that links to it from the App Store", () => {
    for (const slug of ["my-private-diary", "quick-reminder"]) assert.match(html["/privacy/"], new RegExp(`id="${slug}"`), slug);
  });
  test("SLog has its own page, because it shows ads", () => {
    assert.match(html["/privacy/slog/"], /Google AdMob/);
    assert.match(html["/privacy/"], /href="\/privacy\/slog\/"/);
    assert.match(html["/privacy/slog/"], /SLog also deletes the photos you added/);
  });
  test("SLog's page names Google's ad partners", () => {
    assert.match(html["/privacy/slog/"], /ad partners/);
  });
  test("the photo apps have their own page, because they show ads", () => {
    assert.match(html["/privacy/photo-apps/"], /Collage Collection/);
    assert.match(html["/privacy/photo-apps/"], /Pexture/);
    assert.match(html["/privacy/photo-apps/"], /Google AdMob/);
    assert.match(html["/privacy/"], /href="\/privacy\/photo-apps\/"/);
  });
  test("is linked from the footer of every page", () => {
    for (const [p, s] of Object.entries(html)) assert.match(s, /<footer[\s\S]*href="\/privacy\/"/, p);
  });
});

test("app-ads.txt has the AdMob line that verifies our apps", () => {
  assert.equal(read("app-ads.txt").trim(), "google.com, pub-4460484467532204, DIRECT, f08c47fec0942fa0");
});

describe("hidden pages", () => {
  for (const p of HIDDEN) {
    test(`${p} is built but hidden`, () => {
      const s = read(fileFor(p));
      assert.match(s, /<meta name="robots" content="noindex">/);
      for (const [q, page] of Object.entries(html)) assert.doesNotMatch(page, new RegExp(`href="${p}"`), `${q} links to ${p}`);
      assert.ok(!read("sitemap.xml").includes(`${ORIGIN}${p}`), "in sitemap");
      assert.ok(!read("llms.txt").includes(`${ORIGIN}${p}`), "in llms.txt");
    });
  }
});

test("Raven’s Record describes a preview and gives each guide a unique anchor", () => {
  const page = html["/apps/ravens-record/"];
  assert.match(page, /local prototype/i);
  assert.doesNotMatch(page, /localhost|as shown in the App Store/);
  const ids = all(page, / id="([^"]+)"/g).map(m => m[1]);
  assert.equal(new Set(ids).size, ids.length);
});

test("Raven’s Record credits the data and keeps the preview independent and text-only", () => {
  const page = html["/apps/ravens-record/"];
  assert.match(page, /unofficial fan project/i);
  assert.match(page, /href="https:\/\/github.com\/jeffreylancaster\/game-of-thrones"/);
  for (const path of ["/apps/ravens-record/", ...guides.filter(([app]) => app === "ravens-record").map(([, [slug]]) => `/blog/${slug}/`)]) {
    assert.doesNotMatch(html[path], /<(?:img|audio|video|iframe)\b|\.srt\b|\.vtt\b|series\.json/i);
  }
});

test("the series preview distinguishes episode and scene coverage", () => {
  const page = text(html["/apps/ravens-record/"]);
  assert.match(page, /Friends/);
  assert.match(page, /24 episodes/);
  assert.match(page, /Raven’s Record/);
  assert.match(page, /Story Atlas/);
  assert.match(page, /Across the Hall/);
});

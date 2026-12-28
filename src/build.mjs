// Static site generator for appcollective.dev. Writes HTML to the repo root (served by GitHub Pages).
// Usage: node src/build.mjs
import { writeFileSync, mkdirSync, readFileSync, rmSync, copyFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { SITE, APPS, STEPS, PRINCIPLES, icon } from "./data.mjs";
import { POSTS } from "./posts.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const TODAY = new Date().toISOString().slice(0, 10);
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const url = (p) => SITE.origin + p;
const out = (path, content) => {
  const file = join(ROOT, path.endsWith("/") ? `${path}index.html` : path);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, content);
};
const NUM = ["Zero", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten", "Eleven", "Twelve", "Thirteen", "Fourteen"];
const count = NUM[APPS.length] || String(APPS.length);
const ld = (obj) => `<script type="application/ld+json">${JSON.stringify(obj).replace(/</g, "\\u003c")}</script>`;
const ORG = { "@type": "Organization", "@id": `${SITE.origin}/#org`, name: SITE.name, url: `${SITE.origin}/`, logo: `${SITE.origin}/assets/favicon.svg`, sameAs: [SITE.discord] };
const crumbs = (items) => ({
  "@type": "BreadcrumbList",
  itemListElement: items.map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: url(path) })),
});
const faqLd = (faq) => ({ "@type": "FAQPage", mainEntity: faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) });
const graph = (...nodes) => ld({ "@context": "https://schema.org", "@graph": nodes });
const arrow = '<svg class="icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
const arrowUp = '<svg class="icon arrow" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"/></svg>';
const MARK = `<svg class="mark" width="28" height="28" viewBox="0 0 28 28" aria-hidden="true">${[0, 1, 2]
  .flatMap((r) => [0, 1, 2].map((c) => `<circle cx="${5 + c * 9}" cy="${5 + r * 9}" r="${r === c ? 3.2 : 2.4}" fill="currentColor" opacity="${r === c ? 1 : 0.35}"/>`))
  .join("")}</svg>`;

const NAV = [
  ["Apps", "/apps/"],
  ["Blog", "/blog/"],
  ["Manifesto", "/manifesto/"],
  ["Governance", "/governance/"],
  ["Contribute", "/contribute/"],
];
// Hidden for now (2026-12-12): the brand page is still built at /brand/, but it is not linked,
// not in the sitemap or llms.txt, and is noindex. Add ["Brand", "/brand/"] to NAV to show it again.
const BRAND_HIDDEN = true;
// The site uses Blend only (2026-12-12). Set to true to show the Dark / Light / Blend switch again.
const THEME_SWITCH = false;
const THEME = "blend";
const THEMES = [
  ["lumen", "Dark"],
  ["nomadra", "Light"],
  ["blend", "Blend"],
];

// ---------------------------------------------------------------- layout
function layout({ path, title, description, body, schema, ogType = "website", noindex = false }) {
  const current = (p) => (path === p || (p !== "/" && path.startsWith(p)) ? ' aria-current="page"' : "");
  return `<!DOCTYPE html>
<html lang="en"${THEME_SWITCH ? "" : ` data-theme="${THEME}"`}>
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
${noindex ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${url(path)}">`}
<meta property="og:type" content="${ogType}">
<meta property="og:site_name" content="${SITE.name}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${url(path)}">
<meta property="og:image" content="${SITE.origin}/assets/og.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="${THEME_SWITCH ? "#020806" : "#0a0e22"}">
<link rel="icon" href="/assets/favicon.svg" type="image/svg+xml">
${THEME_SWITCH ? `<script>(function(){var t;try{t=localStorage.getItem('ac-theme')}catch(e){}if(t!=='lumen'&&t!=='nomadra'&&t!=='blend'){t=matchMedia('(prefers-color-scheme: light)').matches?'nomadra':'lumen'}document.documentElement.setAttribute('data-theme',t);document.documentElement.className='js'})()</script>` : `<script>document.documentElement.className='js'</script>`}
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600&family=Space+Grotesk:wght@300;400;500&family=Spline+Sans+Mono:wght@300;400;500&display=swap">
<link rel="stylesheet" href="/assets/site.css">
${schema}
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<canvas class="field" aria-hidden="true"></canvas><div class="field-fade" aria-hidden="true"></div>
<header class="nav">
  <div class="wrap">
    <a class="brand" href="/">${MARK}<span>App Collective</span></a>
    <button class="menu-btn btn btn-ghost btn-sm" aria-expanded="false" aria-controls="nav-links">Menu</button>
    <nav class="nav-links" id="nav-links" aria-label="Main">
      ${NAV.map(([n, p]) => `<a href="${p}"${current(p)}>${n}</a>`).join("\n      ")}
    </nav>
    <div class="nav-tools">
${THEME_SWITCH ? `      <div class="theme-switch" role="group" aria-label="Colour theme">
        ${THEMES.map(([t, n]) => `<button type="button" data-set-theme="${t}" aria-pressed="false">${n}</button>`).join("")}
      </div>` : ""}
      <a class="btn btn-primary btn-sm" href="${SITE.discord}">Join</a>
    </div>
  </div>
</header>
<main id="main">
${body}
</main>
<footer class="footer">
  <div class="wrap">
    <div class="footer-grid">
      <div>
        <a class="brand" href="/">${MARK}<span>App Collective</span></a>
        <p class="muted" style="margin-top:var(--space-4);max-width:34ch">${esc(SITE.tagline)} Open-source apps for iOS, Android, macOS, the web and Chrome.</p>
      </div>
      <div><h4>Apps</h4><ul>${APPS.slice(0, 5).map((a) => `<li><a href="/apps/${a.slug}/">${esc(a.name)}</a></li>`).join("")}</ul></div>
      <div><h4>More apps</h4><ul>${APPS.slice(5).map((a) => `<li><a href="/apps/${a.slug}/">${esc(a.name)}</a></li>`).join("")}</ul></div>
      <div><h4>Collective</h4><ul>${NAV.slice(1).map(([n, p]) => `<li><a href="${p}">${n}</a></li>`).join("")}<li><a href="/privacy/">Privacy policy</a></li><li><a href="${SITE.discord}">Discord</a></li></ul></div>
    </div>
    <div class="fine"><span>App Collective · appcollective.dev</span><span>Built in the open.</span></div>
  </div>
</footer>
<script src="/assets/site.js" defer></script>
</body>
</html>
`;
}

// ---------------------------------------------------------------- pieces
const tags = (list) => `<div class="tags">${list.map((t) => `<span class="tag">${esc(t)}</span>`).join("")}</div>`;
const stage = (s) => `<span class="stage ${s === "In store" ? "live" : "build"}">${s === "In store" ? "Live in store" : esc(s)}</span>`;
const appCard = (a, i = 0) => `
      <a class="app-card" href="/apps/${a.slug}/" data-reveal style="--i:${i % 4}" data-platforms="${esc(a.platforms.join("|"))}">
        <div class="shell"><div class="card">
          <div class="app-top"><span class="glyph">${icon(a.icon)}</span>${arrowUp}</div>
          <h3>${esc(a.name)}</h3>
          <p>${esc(a.pitch)}</p>
          ${stage(a.stage)}
          ${tags(a.platforms)}
        </div></div>
      </a>`;
const lines = (...ls) => `<span class="reveal-lines">${ls.map((l) => `<span class="line"><span>${l}</span></span>`).join("")}</span>`;
const ctaBand = (title, text, primary = ["Join the Discord", SITE.discord], secondary = ["How to contribute", "/contribute/"]) => `
<section class="section">
  <div class="wrap band-cta" data-reveal>
    <div class="shell"><div class="card">
      <div><span class="label">Join</span><h2 style="margin-top:var(--space-4)">${title}</h2><p>${text}</p></div>
      <div class="cta-row"><a class="btn btn-primary" href="${primary[1]}">${primary[0]} ${arrow}</a><a class="btn btn-ghost" href="${secondary[1]}">${secondary[0]}</a></div>
    </div></div>
  </div>
</section>`;
const faqBlock = (faq, heading = "Questions") => `
<section class="section" id="faq">
  <div class="wrap split">
    <div class="head"><span class="label">FAQ</span><h2>${heading}</h2></div>
    <div class="faq">${faq.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join("")}</div>
  </div>
</section>`;
const PLATFORMS = [...new Set(APPS.flatMap((a) => a.platforms))];
const LIVE = APPS.filter((a) => a.stage === "In store").length;

// ---------------------------------------------------------------- home
function home() {
  const body = `
<section class="hero">
  <div class="wrap">
    <span class="label">Open-source app collective</span>
    <h1>${lines(`${count} real apps.`, "<em>Opened up.</em>", "Run together.")}</h1>
    <p class="lede" data-reveal>App Collective takes working apps, from a festival map to a photo sketch app, and releases them as open source apps. Members maintain them, market them and decide together where they go next.</p>
    <div class="cta-row" data-reveal style="--i:1">
      <a class="btn btn-primary" href="${SITE.discord}">Join the Discord ${arrow}</a>
      <a class="btn btn-ghost" href="#apps">See the apps</a>
    </div>
  </div>
  <div class="wrap" style="margin-top:var(--space-20)">
    <div class="stats" data-reveal>
      <div class="stat"><b>${APPS.length}</b><span>Working apps</span></div>
      <div class="stat"><b>${PLATFORMS.length}</b><span>Platforms</span></div>
      <div class="stat"><b>${LIVE}</b><span>Live in app stores</span></div>
      <div class="stat"><b>2024</b><span>Community since</span></div>
    </div>
  </div>
</section>

<section class="section" id="apps">
  <div class="wrap">
    <div class="head-row">
      <div class="head"><span class="label">The apps</span><h2>Every one of them already runs.</h2><p>Phones, desktops and the browser. Each app has its own page with what it does, how it's built and how to help.</p></div>
      <a class="btn btn-ghost" href="/apps/">All apps ${arrow}</a>
    </div>
    <div class="app-grid">${APPS.map(appCard).join("")}
    </div>
  </div>
</section>

<section class="section" id="how">
  <div class="wrap">
    <div class="head"><span class="label">How it works</span><h2>Good software stalls when one person runs out of time.</h2><p>The collective keeps it moving. Many small apps under one roof get the attention none of them gets alone.</p></div>
    <div class="steps">${STEPS.map(([n, t, p], i) => `
      <div class="step shell" data-reveal style="--i:${i}"><div class="card"><span class="step-n">${n}</span><h3>${t}</h3><p>${p}</p></div></div>`).join("")}
    </div>
  </div>
</section>

<section class="section" id="board">
  <div class="wrap">
    <div class="head"><span class="label">Release board</span><h2>From private repo to public project.</h2><p>Every app goes through the same open-sourcing playbook: clean up, add a licence and README, then publish. Follow along here.</p></div>
    <div class="board-wrap" data-reveal>
      <table class="board">
        <thead><tr><th scope="col">App</th><th scope="col">Platforms</th><th scope="col">Stage</th><th scope="col">Open-source release</th><th scope="col">Licence</th></tr></thead>
        <tbody>${APPS.map((a) => `
          <tr><td><a href="/apps/${a.slug}/">${esc(a.name)}</a></td><td class="muted">${esc(a.platforms.join(", "))}</td><td>${stage(a.stage)}</td><td><span class="bar"><i style="width:0%"></i></span><span class="muted">Queued</span></td><td class="muted">TBD</td></tr>`).join("")}
        </tbody>
      </table>
    </div>
  </div>
</section>

<section class="section" id="governance">
  <div class="wrap split">
    <div class="head"><span class="label">Governance</span><h2>Steered by the people who build and use the apps.</h2><p>We start with a founder steward and an open roadmap, and hand over decisions as the community grows. The details are worked out in the open.</p><div class="cta-row" style="margin-top:var(--space-4)"><a class="btn btn-ghost" href="/governance/">How governance works ${arrow}</a></div></div>
    <ul class="list">${PRINCIPLES.map(([t, p], i) => `<li data-reveal style="--i:${i}"><span class="n">0${i + 1}</span><div><b>${t}</b><p>${p}</p></div></li>`).join("")}</ul>
  </div>
</section>
${ctaBand("Come build with us.", "Pick an app you would use, fix something that bugs you, or bring an idea. The conversation starts on Discord.")}`;
  const schema = graph(
    ORG,
    { "@type": "WebSite", "@id": `${SITE.origin}/#site`, url: `${SITE.origin}/`, name: SITE.name, publisher: { "@id": `${SITE.origin}/#org` } },
    {
      "@type": "ItemList",
      name: "App Collective apps",
      itemListElement: APPS.map((a, i) => ({ "@type": "ListItem", position: i + 1, url: url(`/apps/${a.slug}/`), name: a.name })),
    }
  );
  out("/", layout({
    path: "/",
    title: "App Collective: Open Source Apps, Built and Run Together",
    description: `${APPS.length} working apps for iOS, Android, macOS, the web and Chrome, released as open source apps and run by a member-led collective.`,
    body, schema,
  }));
}

// ---------------------------------------------------------------- /apps/
function appsIndex() {
  const body = `
<section class="page-hero">
  <div class="wrap">
    <span class="label">All apps</span>
    <h1>Open source apps for iOS, Android, Mac and Chrome</h1>
    <p class="lede">${APPS.length} apps that already work, on their way to being open source. Filter by platform, then open an app to see what it does, how it's built and how to help.</p>
  </div>
</section>
<section class="section" style="padding-top:0">
  <div class="wrap">
    <div class="filters" role="group" aria-label="Filter by platform">
      <button class="chip" type="button" data-filter="all" aria-pressed="true">All</button>
      ${PLATFORMS.map((p) => `<button class="chip" type="button" data-filter="${esc(p)}" aria-pressed="false">${esc(p)}</button>`).join("\n      ")}
    </div>
    <div class="app-grid">${APPS.map(appCard).join("")}
    </div>
  </div>
</section>
${ctaBand("Missing an app?", "Tell us what you'd like to see, or which of these you want to help open up first.")}`;
  out("/apps/", layout({
    path: "/apps/",
    title: "Open Source Apps for iOS, Android, Mac & Chrome",
    description: "Browse App Collective's open source apps: a Chrome site blocker, a festival map, a story video maker, a snippet app and a photo to sketch app.",
    body,
    schema: graph(ORG, crumbs([["Home", "/"], ["Apps", "/apps/"]]), {
      "@type": "CollectionPage", name: "App Collective apps", url: url("/apps/"),
      mainEntity: { "@type": "ItemList", itemListElement: APPS.map((a, i) => ({ "@type": "ListItem", position: i + 1, url: url(`/apps/${a.slug}/`), name: a.name })) },
    }),
  }));
}

// ---------------------------------------------------------------- /apps/<slug>/
const postsFor = (slug) => POSTS.filter((p) => p.app === slug);
const appBySlug = (slug) => APPS.find((a) => a.slug === slug);
const shotsBlock = (a) => `
<section class="section" id="screenshots">
  <div class="wrap">
    <div class="head"><span class="label">Screenshots</span><h2>${esc(a.name)}, as shown in the App Store</h2></div>
    <div class="shots">${a.shots.items.map(([alt, cap], k) => `
      <figure class="shot" data-reveal style="--i:${k % 4}"><img src="/assets/apps/${a.slug}/${k + 1}.webp" width="${a.shots.w}" height="${a.shots.h}" loading="lazy" decoding="async" alt="${esc(alt)}"><figcaption>${esc(cap)}</figcaption></figure>`).join("")}
    </div>
  </div>
</section>`;
const postTeaser = (p, i) => `
<section class="section" id="${i ? `guide-${p.slug}` : "guide"}">
  <div class="wrap split">
    <div class="head"><span class="label">From the blog</span><h2>${esc(p.h1)}</h2></div>
    <div class="prose"><p>${esc(p.description)}</p><p><a class="btn btn-ghost" href="/blog/${p.slug}/">Read the guide ${arrow}</a></p></div>
  </div>
</section>`;

function appPage(a, i) {
  const related = [APPS[(i + 1) % APPS.length], APPS[(i + 2) % APPS.length], APPS[(i + APPS.length - 1) % APPS.length]];
  const path = `/apps/${a.slug}/`;
  const body = `
<section class="page-hero">
  <div class="wrap">
    <nav aria-label="Breadcrumb"><ol class="crumbs" style="list-style:none;margin:0;padding:0;display:flex"><li><a href="/">Home</a></li><li><a href="/apps/">Apps</a></li><li aria-current="page">${esc(a.name)}</li></ol></nav>
    <div class="app-hero" style="margin-top:var(--space-10)">
      <div>
        <span class="glyph glyph-lg">${icon(a.icon, 36)}</span>
        <h1>${esc(a.h1)}</h1>
        <p class="lede">${esc(a.lede)}</p>
        <div class="cta-row" style="margin-top:var(--space-8)">
          <a class="btn btn-primary" href="${SITE.discord}">Follow the release ${arrow}</a>
          <a class="btn btn-ghost" href="/contribute/">Help build it</a>
        </div>
      </div>
      <div class="shell" data-reveal><div class="card">
        <dl class="spec">
          <div><dt>Stage</dt><dd>${stage(a.stage)}</dd></div>
          <div><dt>Platforms</dt><dd>${esc(a.platforms.join(", "))}</dd></div>
          <div><dt>Built with</dt><dd>${esc(a.stack.join(", "))}</dd></div>
          <div><dt>Source</dt><dd>${esc(a.source)}</dd></div>
          <div><dt>Licence</dt><dd>${esc(a.licence)}</dd></div>
        </dl>
      </div></div>
    </div>
  </div>
</section>
<section class="section" id="what">
  <div class="wrap split">
    <div class="head"><span class="label">What it does</span><h2>${esc(a.pitch)}</h2></div>
    <div class="prose">${a.what.map((p) => `<p>${esc(p)}</p>`).join("")}${a.dataCredit ? `<p>Story data from <a href="${esc(a.dataCredit.url)}">${esc(a.dataCredit.label)}</a>.</p>` : ""}</div>
  </div>
</section>
${a.shots ? shotsBlock(a) : ""}
<section class="section" id="who">
  <div class="wrap split">
    <div class="head"><span class="label">Who it's for</span><h2>Made for people who need it, open for people who want to improve it.</h2></div>
    <div class="prose"><p>${esc(a.who)}</p></div>
  </div>
</section>
<section class="section" id="stack">
  <div class="wrap split">
    <div class="head"><span class="label">How it's built</span><h2>The stack</h2><p>When the code is public, every part of this will be readable, forkable and open to pull requests.</p></div>
    <ul class="list">${a.stack.map((s, k) => `<li><span class="n">${String(k + 1).padStart(2, "0")}</span><div><b>${esc(s)}</b></div></li>`).join("")}</ul>
  </div>
</section>
${postsFor(a.slug).map(postTeaser).join("")}
${faqBlock(a.faq, `About ${esc(a.name)}`)}
<section class="section" id="more">
  <div class="wrap">
    <div class="head"><span class="label">More from the collective</span><h2>Other apps you might like</h2></div>
    <div class="app-grid">${related.map(appCard).join("")}</div>
  </div>
</section>
${ctaBand(`Help open up ${esc(a.name)}.`, "Join the Discord to follow the release, pick up a first issue, or tell us what the app should do next.")}`;
  out(path, layout({
    path, title: a.title, description: a.description, body, ogType: "article",
    schema: graph(
      ORG,
      {
        "@type": "SoftwareApplication", name: a.name, description: a.description, url: url(path),
        operatingSystem: a.os, applicationCategory: a.category, author: { "@id": `${SITE.origin}/#org` },
        keywords: a.stack.join(", "),
        ...(a.shots ? { screenshot: a.shots.items.map((_, k) => `${SITE.origin}/assets/apps/${a.slug}/${k + 1}.webp`) } : {}),
      },
      crumbs([["Home", "/"], ["Apps", "/apps/"], [a.name, path]]),
      faqLd(a.faq)
    ),
  }));
}

// ---------------------------------------------------------------- /manifesto/
function manifesto() {
  const body = `
<section class="page-hero">
  <div class="wrap">
    <span class="label">Manifesto</span>
    <h1>Indie apps are better together</h1>
    <p class="lede">Indie developers build good apps that never find users or revenue. We think the fix is to pool them.</p>
  </div>
</section>
<section class="section" id="problem">
  <div class="wrap split">
    <div class="head"><span class="label">The problem</span><h2>Good apps, slowly rotting in private repos.</h2></div>
    <div class="prose"><p>Most indie apps are too small to market, too small to maintain and too small to fund on their own. They ship, get a few users, and then sit in a private repository while their maker moves on.</p><p>The code still works. The ideas are still good. What is missing is people, attention and time.</p></div>
  </div>
</section>
<section class="section" id="idea">
  <div class="wrap split">
    <div class="head"><span class="label">The idea</span><h2>Pool them.</h2></div>
    <div class="prose"><p>App Collective adopts working apps, opens their source and gives them a shared home: <strong>shared marketing, shared maintenance and shared decisions.</strong></p><p>Many small apps under one roof can get the attention none of them gets alone. A contributor who comes for one app may stay for another. A launch for one app brings visitors to all of them.</p></div>
  </div>
</section>
<section class="section" id="principles">
  <div class="wrap split">
    <div class="head"><span class="label">Principles</span><h2>What we hold to</h2><p>Proposed principles, open for discussion with the community.</p></div>
    <ul class="list">${PRINCIPLES.map(([t, p], i) => `<li data-reveal style="--i:${i}"><span class="n">0${i + 1}</span><div><b>${t}</b><p>${p}</p></div></li>`).join("")}</ul>
  </div>
</section>
<section class="section" id="success">
  <div class="wrap split">
    <div class="head"><span class="label">In twelve months</span><h2>What success looks like</h2></div>
    <ul class="list">
      <li><span class="n">01</span><div><b>Every founding app public</b><p>On GitHub, with a licence and a README.</p></div></li>
      <li><span class="n">02</span><div><b>One page per app</b><p>Here on appcollective.dev.</p></div></li>
      <li><span class="n">03</span><div><b>Outside contributors</b><p>A first group of people from outside with merged pull requests.</p></div></li>
      <li><span class="n">04</span><div><b>A governance model</b><p>Chosen together and written down.</p></div></li>
    </ul>
  </div>
</section>
${ctaBand("Believe in this too?", "Join the Discord and help shape the collective from the start.")}`;
  out("/manifesto/", layout({
    path: "/manifesto/",
    title: "Manifesto: Why Indie Apps Belong Together | App Collective",
    description: "Indie apps are too small to market, maintain or fund alone. App Collective pools working apps, opens their source and runs them together.",
    body,
    schema: graph(ORG, crumbs([["Home", "/"], ["Manifesto", "/manifesto/"]]), { "@type": "AboutPage", name: "App Collective manifesto", url: url("/manifesto/") }),
  }));
}

// ---------------------------------------------------------------- /governance/
const GOV_FAQ = [
  ["What is a DAO?", "A DAO (decentralised autonomous organisation) is a group whose members make decisions together under rules that everyone can read, often with votes recorded on a blockchain."],
  ["Is App Collective a DAO today?", "Not yet. It starts with a founder steward and an open roadmap, and moves toward member voting as the community grows."],
  ["Is there a token?", "No. Whether a token is needed at all is still an open question. The current plan is that any token would be earned by contributing or airdropped, never sold."],
  ["Who owns the apps?", "Today the apps are published by the founder's company. The plan is to move them into a legal entity owned by the collective, once tax and legal advice is in."],
  ["How can I have a say now?", "Join the Discord. Proposals for features, new apps and changes to how the collective works are discussed there in the open."],
];
function governance() {
  const stages = [
    ["Now", "Founder steward, open roadmap", "The founder makes the calls. Anyone can propose on Discord and GitHub, and every decision is written down with its reasons."],
    ["Next", "Member signals", "Contributors earn a vote by contributing. Votes are held off-chain and the steward carries out the result."],
    ["Later", "A DAO with a legal wrapper", "Votes become binding. A legal entity owned by the collective holds the apps and any funds, so members are not personally liable."],
  ];
  const body = `
<section class="page-hero">
  <div class="wrap">
    <span class="label">Governance</span>
    <h1>Governance: how App Collective grows into a DAO</h1>
    <p class="lede">The people who build and use the apps should decide where they go. We get there step by step, and only as fast as the community grows.</p>
  </div>
</section>
<section class="section" id="what-is-a-dao">
  <div class="wrap split">
    <div class="head"><span class="label">The basics</span><h2>What is a DAO?</h2></div>
    <div class="prose"><p>A <strong>DAO</strong>, or decentralised autonomous organisation, is a group that makes decisions together under rules everyone can read. Often the votes and the treasury live on a blockchain, so anyone can check what was decided and where the money went.</p><p>DAO governance can be powerful, but it brings legal, tax and practical risks, and it only works when there is a real community to govern. That is why we start small.</p></div>
  </div>
</section>
<section class="section" id="path">
  <div class="wrap">
    <div class="head"><span class="label">Progressive decentralisation</span><h2>Three stages</h2><p>Power moves from the founder to the members as the community proves it is ready.</p></div>
    <div class="steps">${stages.map(([n, t, p], i) => `
      <div class="step shell" data-reveal style="--i:${i}"><div class="card"><span class="label plain">${n}</span><h3>${t}</h3><p>${p}</p></div></div>`).join("")}
    </div>
  </div>
</section>
<section class="section" id="status">
  <div class="wrap split">
    <div class="head"><span class="label">Where we are</span><h2>Plans so far, and what's still open</h2><p>Nothing here is legal or financial advice, and plans can change as the community grows.</p></div>
    <ul class="list">
      <li><span class="n">PLAN</span><div><b>Open source first</b><p>The apps are released as open source first, then handed over to the collective.</p></div></li>
      <li><span class="n">PLAN</span><div><b>A DAO LLC as the legal home</b><p>The current plan is a Wyoming DAO LLC, moving to a nonprofit DUNA once there are 100 or more members. This waits on advice from a Swedish tax adviser.</p></div></li>
      <li><span class="n">PLAN</span><div><b>No token sale</b><p>If a token is ever used, it is earned by contributing or airdropped. It is not sold.</p></div></li>
      <li><span class="n">OPEN</span><div><b>Is a token needed at all?</b><p>Membership could simply be earned by contributing.</p></div></li>
      <li><span class="n">OPEN</span><div><b>Licence policy</b><p>MIT for maximum reuse, or AGPL-3.0 to keep forks open.</p></div></li>
    </ul>
  </div>
</section>
${faqBlock(GOV_FAQ, "Governance questions")}
${ctaBand("Have a say from day one.", "The governance model is being written now. Join the Discord and help write it.")}`;
  out("/governance/", layout({
    path: "/governance/",
    title: "Governance: How App Collective Grows into a DAO",
    description: "What a DAO is, and how App Collective moves from a founder steward to member voting step by step, with no token sale. Plans so far and open questions.",
    body,
    schema: graph(ORG, crumbs([["Home", "/"], ["Governance", "/governance/"]]), faqLd(GOV_FAQ)),
  }));
}

// ---------------------------------------------------------------- /contribute/
const CONTRIB_FAQ = [
  ["How do I contribute to open source for the first time?", "Pick an app you use or find interesting, read its README, and start with an issue labelled as a good first issue. Ask in Discord if you get stuck: small questions are welcome."],
  ["Do I need to be a developer?", "No. Design, testing, bug reports, writing, translations and marketing are all real contributions."],
  ["Are the repositories public yet?", "Not yet. The apps are being cleaned up and opened one by one. Join the Discord to hear when each one goes public."],
  ["Can I bring my own app?", "Tell us about it in Discord. How outside apps join the collective, and on what terms, is still being decided."],
];
function contribute() {
  const ways = [
    ["Code", "Fix bugs, add features and port apps to new platforms. Swift, TypeScript, React Native and Chrome extensions are all in the mix."],
    ["Design", "Icons, screens, onboarding and store pages. Every app needs a second pair of eyes."],
    ["Testing", "Run the apps, break them, and write clear bug reports."],
    ["Docs and translations", "READMEs, setup guides and translations make every app easier to join."],
    ["Marketing", "Tell the story: launch posts, videos, screenshots and community threads."],
    ["Ideas", "Propose what an app should do next, or which app should be opened up first."],
  ];
  const steps = [
    ["01", "Join the Discord", "Say hi and tell us what you're into."],
    ["02", "Pick an app", "Choose one you'd use yourself. That makes the work fun."],
    ["03", "Take a good first issue", "Each public repo labels small, well-described tasks for newcomers."],
    ["04", "Open a pull request", "We review it together, merge it, and you're part of the collective."],
  ];
  const body = `
<section class="page-hero">
  <div class="wrap">
    <span class="label">Contribute</span>
    <h1>Contribute to open source apps people actually use</h1>
    <p class="lede">Real apps, some already in app stores, with room for first-timers and experienced developers alike. Code is only one way to help.</p>
  </div>
</section>
<section class="section" id="ways">
  <div class="wrap">
    <div class="head"><span class="label">Ways to help</span><h2>Bring what you're good at.</h2></div>
    <div class="steps" style="grid-template-columns:repeat(auto-fill,minmax(min(100%,300px),1fr))">${ways.map(([t, p], i) => `
      <div class="step shell" data-reveal style="--i:${i % 3}"><div class="card"><h3>${t}</h3><p>${p}</p></div></div>`).join("")}
    </div>
  </div>
</section>
<section class="section" id="start">
  <div class="wrap split">
    <div class="head"><span class="label">Getting started</span><h2>How to contribute to open source here, in four steps</h2><p>New to open source? Good. These steps are made for you.</p></div>
    <ul class="list">${steps.map(([n, t, p]) => `<li><span class="n">${n}</span><div><b>${t}</b><p>${p}</p></div></li>`).join("")}</ul>
  </div>
</section>
<section class="section" id="pick">
  <div class="wrap">
    <div class="head"><span class="label">Pick an app</span><h2>Where will you start?</h2></div>
    <div class="app-grid">${APPS.map(appCard).join("")}</div>
  </div>
</section>
${faqBlock(CONTRIB_FAQ, "Contributing questions")}
${ctaBand("Your first pull request starts here.", "Join the Discord and tell us which app you'd like to work on.", ["Join the Discord", SITE.discord], ["Read the manifesto", "/manifesto/"])}`;
  out("/contribute/", layout({
    path: "/contribute/",
    title: "Contribute to Open Source: Help Build Real Apps",
    description: "How to contribute to open source at App Collective: code, design, testing, docs and marketing on real iOS, Android, Mac and Chrome apps.",
    body,
    schema: graph(ORG, crumbs([["Home", "/"], ["Contribute", "/contribute/"]]), faqLd(CONTRIB_FAQ)),
  }));
}

// ---------------------------------------------------------------- /brand/
function brand() {
  const css = readFileSync(join(ROOT, "assets/site.css"), "utf8");
  const block = (t) => (css.match(new RegExp(`\\[data-theme="${t}"\\]\\s*\\{([^}]*)\\}`)) || [])[1] || "";
  const tok = (t, k) => (block(t).match(new RegExp(`${k}:\\s*([^;]+);`)) || [])[1]?.trim();
  const spaces = [...css.matchAll(/--space-(\d+):\s*(\d+)px/g)].map((m) => [m[1], +m[2]]);
  const COLOR_ROLES = [
    ["--bg", "Background"], ["--surface", "Surface"], ["--ink", "Text"], ["--ink-soft", "Secondary text"],
    ["--accent", "Accent"], ["--accent-strong", "Action / link"], ["--on-accent", "Text on action"], ["--accent-2", "Support accent"],
  ];
  const THEME_INFO = {
    lumen: ["LUMEN · Dark", "Technical and calm. Near-black field, signal-green accent, Space Grotesk display over Spline Sans Mono. Sharp 2px corners."],
    nomadra: ["Nomadra · Light", "Warm and friendly. White canvas, coral accent, navy ink, Poppins throughout. Soft 16px glass cards and deep, coloured shadows."],
    blend: ["Blend", "LUMEN's dark structure and dot field with Nomadra's coral warmth. Space Grotesk display, Poppins body, mono labels, rounded cards and pill controls."],
  };
  const swatches = (t) => `<div class="swatches">${COLOR_ROLES.map(([k, n]) => `<div class="swatch"><i style="background:var(${k})"></i><div><b>${n}</b><span>${k}<br>${tok(t, k)}</span></div></div>`).join("")}</div>`;
  const body = `
<section class="page-hero">
  <div class="wrap">
    <span class="label">Brand guidelines</span>
    <h1>The App Collective brand guidelines</h1>
    <p class="lede">One set of tokens, three themes. Everything on this page is rendered live from the same CSS the site uses, so it never drifts out of date.</p>
  </div>
</section>

<section class="section" id="colour">
  <div class="wrap">
    <div class="head"><span class="label">01 · Colour</span><h2>Three themes, one system</h2><p>Every colour is a semantic token. Components only use roles like <code>--ink</code> or <code>--accent-strong</code>, never raw hex, so the same markup works in every theme. All text pairs pass WCAG AA (body text against the background passes AAA); this is checked by the test suite.</p></div>
    <div class="theme-trio">${["lumen", "nomadra", "blend"].map((t) => `
      <div class="preview" data-theme="${t}">
        <span class="label">${THEME_INFO[t][0]}</span>
        <h3>${count} real apps.</h3>
        <p style="color:var(--ink-soft)">${THEME_INFO[t][1]}</p>
        <div class="cta-row"><span class="btn btn-primary btn-sm">Primary</span><span class="btn btn-ghost btn-sm">Ghost</span></div>
      </div>`).join("")}
    </div>
    ${["lumen", "nomadra", "blend"].map((t) => `<h3 style="margin:var(--space-12) 0 var(--space-4)">${THEME_INFO[t][0]}</h3><div class="preview" data-theme="${t}" style="padding:var(--space-4)">${swatches(t)}</div>`).join("")}
    <h3 style="margin:var(--space-12) 0 var(--space-4)">Logo</h3>
    <div class="theme-trio">${["lumen", "nomadra", "blend"].map((t) => `<div class="preview" data-theme="${t}" style="place-items:center;padding:var(--space-12)"><span class="brand">${MARK}<span>App Collective</span></span></div>`).join("")}</div>
    <p class="muted" style="margin-top:var(--space-4);max-width:64ch">The mark is a 3 × 3 dot matrix: many small apps, one grid. The diagonal is lit in the accent colour. Keep clear space of one dot-width around it; never recolour the dots individually.</p>
  </div>
</section>

<section class="section" id="typography">
  <div class="wrap">
    <div class="head"><span class="label">02 · Typography</span><h2>Display, body, label</h2><p>Three roles. Each theme maps them to its own families: LUMEN uses Space Grotesk + Spline Sans Mono, Nomadra uses Poppins, Blend uses Space Grotesk + Poppins + Spline Sans Mono. Headings use −0.025em tracking. Labels are mono and uppercase in the dark themes.</p></div>
    <div>
      <div class="type-row"><code>Display · --fs-display<br>44–112px · light</code><span style="font:var(--display-weight) clamp(40px,6vw,80px)/1 var(--font-display);letter-spacing:-.03em">Opened up.</span></div>
      <div class="type-row"><code>H1 · --fs-3xl<br>36–64px</code><span style="font:var(--display-weight) var(--fs-3xl)/1.08 var(--font-display);letter-spacing:-.025em">Run together</span></div>
      <div class="type-row"><code>H2 · --fs-2xl<br>28–40px</code><span style="font:var(--heading-weight) var(--fs-2xl)/1.1 var(--font-display);letter-spacing:-.025em">Every one of them already runs</span></div>
      <div class="type-row"><code>H3 · --fs-xl<br>22px</code><span style="font:var(--heading-weight) var(--fs-xl)/1.25 var(--font-display)">Released in the open</span></div>
      <div class="type-row"><code>Lede · --fs-lg<br>18px</code><span class="lede">The collective keeps good software moving.</span></div>
      <div class="type-row"><code>Body · --body-size<br>15–16px · 1.7</code><span>Members pick up issues, review changes and keep the apps working across platforms.</span></div>
      <div class="type-row"><code>Label · --fs-xs<br>12px · tracked</code><span class="label">Release board</span></div>
    </div>
  </div>
</section>

<section class="section" id="spacing">
  <div class="wrap split">
    <div class="head"><span class="label">03 · Spacing</span><h2>A 4px grid</h2><p>Every gap, padding and margin is a step on this scale. Sections use <code>--section</code> (56–128px, fluid). Page gutters use <code>--gutter</code> (16–48px). Content is capped at 1200px. The test suite fails if a spacing token leaves the 4px grid.</p></div>
    <div class="scale">${spaces.map(([n, v]) => `<div class="scale-row"><span>--space-${n}</span><span>${v}px</span><i style="width:${v}px"></i></div>`).join("")}</div>
  </div>
</section>

<section class="section" id="radii">
  <div class="wrap split">
    <div class="head"><span class="label">04 · Radii</span><h2>Shape follows the theme</h2><p>Cards use <code>--r-card</code>, buttons and inputs use <code>--r-control</code>, tags and toggles use <code>--r-pill</code>. LUMEN: 2 / 2 / 2px. Nomadra: 16 / 16 / 9999px. Blend: 16 / 9999 / 9999px. Never invent a radius outside the family.</p></div>
    <div class="radii"><div style="border-radius:var(--r-card)">card</div><div style="border-radius:var(--r-control)">control</div><div style="border-radius:var(--r-pill)">pill</div></div>
  </div>
</section>

<section class="section" id="elevation">
  <div class="wrap split">
    <div class="head"><span class="label">05 · Elevation</span><h2>Glass first</h2><p>Surfaces read as glass: a translucent fill with backdrop blur, wrapped in a 1px <strong>gradient shell</strong> that catches light on the top-left edge. Light theme adds deep navy shadows; dark themes stay flat and let the dot field show through.</p></div>
    <div class="shell"><div class="card"><span class="label">.shell › .card</span><p class="muted" style="margin-top:var(--space-3)">Outer <code>.shell</code>: 1px padding, <code>--shell</code> gradient, <code>--shadow-card</code>. Inner <code>.card</code>: <code>--glass</code> fill, <code>blur(--blur)</code>, <code>--r-card</code>.</p></div></div>
  </div>
</section>

<section class="section" id="components">
  <div class="wrap">
    <div class="head"><span class="label">06 · Components</span><h2>The parts</h2><p>Use these before inventing new ones.</p></div>
    <div class="split">
      <div style="display:grid;gap:var(--space-8)">
        <div><h3 style="margin-bottom:var(--space-4)">Buttons</h3><div class="cta-row"><a class="btn btn-primary" href="#components">Primary ${arrow}</a><a class="btn btn-ghost" href="#components">Ghost</a><a class="btn btn-ghost btn-sm" href="#components">Small</a></div><p class="muted" style="margin-top:var(--space-3)">One primary button per view. Min height 48px (36px small). Label font, tracked.</p></div>
        <div><h3 style="margin-bottom:var(--space-4)">Labels, tags, stage</h3><div class="cta-row" style="align-items:center"><span class="label">Section label</span>${tags(["iOS", "macOS"])}${stage("In store")}${stage("Working build")}</div></div>
        <div><h3 style="margin-bottom:var(--space-4)">Theme switch</h3><div class="theme-switch" role="group" aria-label="Colour theme (example)">${THEMES.map(([t, n]) => `<button type="button"${THEME_SWITCH ? ` data-set-theme="${t}"` : ""} aria-pressed="${t === THEME}">${n}</button>`).join("")}</div><p class="muted" style="margin-top:var(--space-3)">Remembers the choice in localStorage. With no choice, follows the system: light → Nomadra, dark → LUMEN.</p></div>
      </div>
      <div class="app-grid" style="grid-template-columns:1fr">${appCard(APPS[0])}</div>
    </div>
  </div>
</section>

<section class="section" id="motion">
  <div class="wrap split">
    <div class="head"><span class="label">07 · Motion</span><h2>Controlled, never busy</h2><p>Motion explains, it doesn't decorate. Everything turns off under <code>prefers-reduced-motion</code>.</p></div>
    <table class="kbd-table">
      <thead><tr><th scope="col">Token</th><th scope="col">Value</th><th scope="col">Use</th></tr></thead>
      <tbody>
        <tr><td><code>--dur-fast</code></td><td>150ms</td><td>Hover colour, focus</td></tr>
        <tr><td><code>--dur</code></td><td>300ms</td><td>Card lift, theme change</td></tr>
        <tr><td><code>--dur-slow</code></td><td>700ms</td><td>Scroll reveals (16px rise + fade, 60ms stagger)</td></tr>
        <tr><td><code>--ease</code></td><td>cubic-bezier(.4,0,.2,1)</td><td>Default</td></tr>
        <tr><td><code>--ease-out</code></td><td>cubic-bezier(.2,.8,.2,1)</td><td>Masked headline reveal, lifts</td></tr>
        <tr><td>Dot field</td><td>~30fps canvas</td><td>Slow breathing rings, subtle pointer drift, pauses in background tabs</td></tr>
      </tbody>
    </table>
  </div>
</section>

<section class="section" id="voice">
  <div class="wrap split">
    <div class="head"><span class="label">08 · Voice</span><h2>Plain, honest, a little bold</h2></div>
    <ul class="list">
      <li><span class="n">01</span><div><b>Lead with the app</b><p>Say what it does in one line before saying anything about us.</p></div></li>
      <li><span class="n">02</span><div><b>Only claim what's true today</b><p>"Being prepared for release", not "open source", until the repo is public. No invented numbers or store links.</p></div></li>
      <li><span class="n">03</span><div><b>Short sentences</b><p>Plain English for an international audience. No crypto jargon on public pages.</p></div></li>
      <li><span class="n">04</span><div><b>Invite, don't hype</b><p>"Come build with us" beats "revolutionary". Every page ends with a clear way to take part.</p></div></li>
    </ul>
  </div>
</section>

<section class="section" id="dos-and-donts">
  <div class="wrap">
    <div class="head"><span class="label">09 · Do's and don'ts</span><h2>Keep it one system</h2></div>
    <div class="rules">
      <div class="shell"><div class="card do"><h3 style="margin-bottom:var(--space-4)">Do</h3><ul>
        <li>Use the accent for emphasis and action, sparingly.</li>
        <li>Keep every spacing value on the 4px grid.</li>
        <li>Reuse the glass shell for cards, panels and the nav.</li>
        <li>Use semantic tokens so all three themes keep working.</li>
        <li>Give every page one h1, a unique title and description, and a primary keyword.</li>
      </ul></div></div>
      <div class="shell"><div class="card dont"><h3 style="margin-bottom:var(--space-4)">Don't</h3><ul>
        <li>Add accent colours outside the palette for decoration.</li>
        <li>Mix new shadow or blur recipes into the system.</li>
        <li>Go past moderate motion, or animate without a reduced-motion fallback.</li>
        <li>Hard-code hex values in components.</li>
        <li>Link to private repos or promise store availability that isn't real.</li>
      </ul></div></div>
    </div>
  </div>
</section>`;
  out("/brand/", layout({
    path: "/brand/",
    noindex: BRAND_HIDDEN,
    title: "Brand Guidelines and Design System | App Collective",
    description: "App Collective brand guidelines: three themes, colour tokens, typography, a 4px spacing grid, radii, glass elevation, components, motion and voice.",
    body,
    schema: graph(ORG, crumbs([["Home", "/"], ["Brand", "/brand/"]]), { "@type": "WebPage", name: "App Collective brand guidelines", url: url("/brand/") }),
  }));
}

// ---------------------------------------------------------------- 404
function notFound() {
  const body = `
<section class="hero">
  <div class="wrap">
    <span class="label">404</span>
    <h1>${lines("This page", "isn't here.")}</h1>
    <p class="lede">It may have moved, or never existed. Try the apps instead.</p>
    <div class="cta-row" style="margin-top:var(--space-8)"><a class="btn btn-primary" href="/apps/">See the apps ${arrow}</a><a class="btn btn-ghost" href="/">Home</a></div>
  </div>
</section>`;
  out("404.html", layout({ path: "/404.html", title: "Page not found | App Collective", description: "This page could not be found. Browse the App Collective apps or go back to the home page.", body, schema: "", noindex: true }));
}

// ---------------------------------------------------------------- /blog/
const words = (html) => html.replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length;
const renderBlock = (b) =>
  typeof b === "string" ? `<p>${b}</p>`
  : b.ul ? `<ul>${b.ul.map((li) => `<li>${li}</li>`).join("")}</ul>`
  : `<ol>${b.ol.map((li) => `<li>${li}</li>`).join("")}</ol>`;
const postBody = (p) => p.sections.map((sec) => `<h2>${esc(sec.h2)}</h2>\n${sec.body.map(renderBlock).join("\n")}`).join("\n");
const minutes = (p) => Math.max(3, Math.round(words(postBody(p)) / 220));
const longDate = (d) => new Date(d + "T12:00:00Z").toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

// What a post is about: an app, or the collective itself.
const postSubject = (p) => {
  if (p.app) {
    const a = appBySlug(p.app);
    return {
      name: a.name, icon: a.icon, pitch: a.pitch, href: `/apps/${a.slug}/`, label: `Guide · ${a.name}`, button: `About ${a.name}`,
      cta: [`Help build ${esc(a.name)}.`, "Join the Discord to follow the release, suggest a guide, or pick up a first issue."],
      schema: { "@type": "SoftwareApplication", name: a.name, url: url(`/apps/${a.slug}/`) },
    };
  }
  return {
    name: SITE.name, icon: "grid", pitch: SITE.tagline, href: `/${p.about}/`, label: "The collective", button: p.about === "governance" ? "See the plan" : "How to contribute",
    cta: ["Good apps need good company.", "Join the Discord, pick an app you like and tell us what you would change first."],
    schema: { "@type": "Organization", name: SITE.name, url: `${SITE.origin}/` },
  };
};

const postCard = (p, i = 0) => {
  const a = postSubject(p);
  return `
      <a class="app-card" href="/blog/${p.slug}/" data-reveal style="--i:${i % 4}">
        <div class="shell"><div class="card">
          <div class="app-top"><span class="glyph">${icon(a.icon)}</span>${arrowUp}</div>
          <h3>${esc(p.h1)}</h3>
          <p>${esc(p.description)}</p>
          ${tags([a.name, `${minutes(p)} min read`])}
        </div></div>
      </a>`;
};

function blogIndex() {
  const path = "/blog/";
  const body = `
<section class="page-hero">
  <div class="wrap">
    <nav aria-label="Breadcrumb"><ol class="crumbs" style="list-style:none;margin:0;padding:0;display:flex"><li><a href="/">Home</a></li><li aria-current="page">Blog</li></ol></nav>
    <span class="label" style="margin-top:var(--space-10)">Blog</span>
    <h1>The App Collective blog: practical guides from the apps</h1>
    <p class="lede">Practical guides from the people building the apps. How to block websites on Chrome, turn a photo into a sketch, make a story video, and more. Plus posts on how we run the apps together.</p>
  </div>
</section>
<section class="section" id="posts">
  <div class="wrap">
    <div class="app-grid">${POSTS.map(postCard).join("")}
    </div>
  </div>
</section>
${ctaBand("Write the next guide with us.", "Every app in the collective is open to contributors, and so is this blog. Join the Discord to suggest a topic or a fix.")}`;
  out(path, layout({
    path,
    title: "App Collective Blog: Guides for Mac, iPhone and Chrome",
    description: "The App Collective blog: practical guides from the apps, on blocking websites, turning photos into sketches, festival maps and more.",
    body,
    schema: graph(
      ORG,
      {
        "@type": "Blog", "@id": `${url(path)}#blog`, name: "App Collective Blog", url: url(path), publisher: { "@id": `${SITE.origin}/#org` },
        blogPost: POSTS.map((p) => ({ "@type": "BlogPosting", headline: p.h1, url: url(`/blog/${p.slug}/`), datePublished: p.date })),
      },
      crumbs([["Home", "/"], ["Blog", path]])
    ),
  }));
}

function postPage(p, i) {
  const a = postSubject(p);
  const path = `/blog/${p.slug}/`;
  const more = [POSTS[(i + 1) % POSTS.length], POSTS[(i + 2) % POSTS.length], POSTS[(i + POSTS.length - 1) % POSTS.length]];
  const body = `
<section class="page-hero post-hero">
  <div class="wrap">
    <nav aria-label="Breadcrumb"><ol class="crumbs" style="list-style:none;margin:0;padding:0;display:flex"><li><a href="/">Home</a></li><li><a href="/blog/">Blog</a></li><li aria-current="page">${esc(a.name)}</li></ol></nav>
  </div>
</section>
<section class="section post-section">
  <div class="wrap">
    <article class="post">
      <header class="post-head">
        <span class="label">${esc(a.label)}</span>
        <h1>${esc(p.h1)}</h1>
        <p class="lede">${esc(p.lede)}</p>
        <p class="post-meta"><time datetime="${p.date}">${longDate(p.date)}</time> · ${minutes(p)} min read · About <a href="${a.href}">${esc(a.name)}</a></p>
      </header>
      <div class="prose post-body">
${postBody(p)}
      </div>
      <section class="post-faq" id="faq">
        <h2>Questions</h2>
        <div class="faq">${p.faq.map(([q, ans]) => `<details><summary>${esc(q)}</summary><p>${esc(ans)}</p></details>`).join("")}</div>
      </section>
      <aside class="post-app shell"><div class="card">
        <span class="glyph">${icon(a.icon)}</span>
        <div><b>${esc(a.name)}</b><p>${esc(a.pitch)}</p></div>
        <a class="btn btn-primary btn-sm" href="${a.href}">${esc(a.button)} ${arrow}</a>
      </div></aside>
    </article>
  </div>
</section>
<section class="section" id="more">
  <div class="wrap">
    <div class="head"><span class="label">More guides</span><h2>Keep reading</h2></div>
    <div class="app-grid">${more.map(postCard).join("")}</div>
  </div>
</section>
${ctaBand(...a.cta)}`;
  out(path, layout({
    path, title: p.title, description: p.description, body, ogType: "article",
    schema: graph(
      ORG,
      {
        "@type": "BlogPosting", "@id": `${url(path)}#post`, headline: p.h1, description: p.description,
        datePublished: p.date, dateModified: p.date, inLanguage: "en",
        author: { "@id": `${SITE.origin}/#org` }, publisher: { "@id": `${SITE.origin}/#org` },
        mainEntityOfPage: url(path), image: `${SITE.origin}/assets/og.png`,
        keywords: p.keywords.join(", "), wordCount: words(postBody(p)),
        about: a.schema,
      },
      crumbs([["Home", "/"], ["Blog", "/blog/"], [p.h1, path]]),
      faqLd(p.faq)
    ),
  }));
}

// ---------------------------------------------------------------- /privacy/
const part = (id, label, h2, ...ps) => `
<section class="section" id="${id}">
  <div class="wrap split">
    <div class="head"><span class="label">${label}</span><h2>${h2}</h2></div>
    <div class="prose">${ps.map((p) => `<p>${p}</p>`).join("")}</div>
  </div>
</section>`;
function privacy() {
  const body = `
<section class="page-hero">
  <div class="wrap">
    <span class="label">Privacy policy</span>
    <h1>What you write stays on your device</h1>
    <p class="lede">This privacy policy covers My Private Diary (version 1.36 and later) and Quick Reminder (version 1.1 and later) for iPhone and iPad. Last updated 28 December 2026.</p>
  </div>
</section>${part("both-apps", "Both apps", "We do not collect your data",
  "The apps have no accounts, no ads, no analytics and no tracking. Nothing you put in them is sent to us, so we cannot see it, share it or sell it.",
  "Earlier versions of both apps included Crashlytics, a service that sends crash reports. It has been removed from the versions this policy covers.",
  "If you have allowed it in your device settings, Apple gives developers general usage numbers and crash reports. They do not contain what you write in the apps.",
  "If you back up your device, the backup may include what you have saved in the apps. Apple, or the computer you back up to, keeps that backup, not us.")}${part("my-private-diary", "My Private Diary", "Your diary",
  "Your stories, chapters, texts, photos, videos and voice recordings are saved on your device.",
  "The app asks before it uses the camera, the microphone or your photos. It uses them only to add what you choose to your diary, and to save pictures of your diary to your photos. You can change this at any time in the Settings app.",
  "Maps come from Apple. When you look at a map, Apple receives the request under <a href=\"https://www.apple.com/legal/privacy/\">its own privacy policy</a>. The app does not ask for your location.",
  "A page leaves the app only when you share it, for example to Instagram or in a message. From then on, the rules of the app you shared it to apply.",
  "Apple handles purchases. We never see your name or your payment details.")}${part("quick-reminder", "Quick Reminder", "Your reminders",
  "Your reminders and settings are saved on your device. The app asks to send notifications so that it can remind you, and your device creates those notifications itself.")}${part("delete", "Your choice", "Deleting your data",
  "Delete a reminder, a chapter or a story in the app and it is removed. Delete the app and everything saved in it is removed from your device. Copies can remain in backups you have made.",
  "The apps link to websites and other apps. Those have their own privacy policies.")}${part("contact", "Contact", "Questions and changes",
  `Ask us in the <a href="${SITE.discord}">App Collective Discord</a>. If this policy changes, the new version and its date will be on this page.`,
  `Apps with ads have their own privacy policies: <a href="/privacy/slog/">SLog</a>, and <a href="/privacy/photo-apps/">Collage Collection and Pexture</a>.`)}`;
  out("/privacy/", layout({
    path: "/privacy/",
    title: "Privacy Policy for Our iPhone Apps | App Collective",
    description: "Privacy policy for My Private Diary and Quick Reminder. What you write stays on your device: no accounts, no ads, no analytics and no tracking.",
    body,
    schema: graph(ORG, crumbs([["Home", "/"], ["Privacy policy", "/privacy/"]]), { "@type": "WebPage", name: "Privacy policy", url: url("/privacy/") }),
  }));
}

function slogPrivacy() {
  const body = `
<section class="page-hero">
  <div class="wrap">
    <span class="label">SLog privacy policy</span>
    <h1>What you log stays on your device</h1>
    <p class="lede">This privacy policy covers SLog version 1.2.2 and later. SLog shows ads from Google, and this page says what that means for you. Last updated 28 December 2026.</p>
  </div>
</section>${part("your-log", "Your log", "We cannot see what you log",
  "Your sessions, partners, notes, photos and statistics are saved on your device. SLog has no accounts and no analytics, and none of this is sent to us or to Google.",
  "If you turn on the passcode, it is kept in the device's own secure storage.",
  "If you back up your device, the backup may include what you have saved in SLog. Apple, or the computer you back up to, keeps that backup, not us.")}${part("permissions", "Permissions", "What SLog asks to use",
  "<strong>Microphone:</strong> to draw the sound level during a session. No sound is saved.",
  "<strong>Location:</strong> to fill in the town and country of a session. Apple turns your position into a place name under <a href=\"https://www.apple.com/legal/privacy/\">its own privacy policy</a>. Only the town and country are saved, on your device.",
  "<strong>Camera and photos:</strong> to add the pictures you choose.",
  "SLog asks first, and you can change your answers in the Settings app.")}${part("ads", "Ads", "What Google receives",
  "SLog shows ads through Google AdMob until you buy “Ad free”. To choose, show and measure ads, Google receives your IP address, which can show roughly where you are, details about your device and app, and how you interact with the ads. Google can also tell that the ad was shown in SLog. Google's ad partners may receive the same information; the consent message lists them.",
  "Google does not receive anything you have logged. SLog does not ask to track you across other apps, so Google does not get your device's advertising identifier.",
  "In the EEA, the UK and Switzerland, SLog asks for your choice before it shows ads. You can change it later under Settings, Ad choices.",
  "Read more in <a href=\"https://policies.google.com/technologies/partner-sites\">how Google uses information from apps that use its services</a>.")}${part("delete", "Your choice", "Deleting your data",
  "When you delete a session or partner, SLog also deletes the photos you added to them. A photo stays if you still use it elsewhere in SLog, for example as a partner's profile picture. Photos from sessions and partners you deleted in older versions stay in the app's storage until you delete the app.",
  "Delete the app and everything saved in it is removed from your device. Copies can remain in backups you have made.",
  "Apple handles purchases. We never see your name or your payment details.")}${part("contact", "Contact", "Questions and changes",
  `Ask us in the <a href="${SITE.discord}">App Collective Discord</a>. Please do not write anything private there. If this policy changes, the new version and its date will be on this page.`)}`;
  out("/privacy/slog/", layout({
    path: "/privacy/slog/",
    title: "SLog Privacy Policy | App Collective",
    description: "Privacy policy for SLog. What you log stays on your device. SLog shows ads from Google AdMob, and this page says what Google receives.",
    body,
    schema: graph(ORG, crumbs([["Home", "/"], ["Privacy policy", "/privacy/"], ["SLog", "/privacy/slog/"]]), { "@type": "WebPage", name: "SLog privacy policy", url: url("/privacy/slog/") }),
  }));
}

function photoAppsPrivacy() {
  const body = `
<section class="page-hero">
  <div class="wrap">
    <span class="label">Collage Collection and Pexture privacy policy</span>
    <h1>Your photos stay on your device</h1>
    <p class="lede">This privacy policy covers Collage Collection (Frames by Collage Collection) and Pexture for iPhone and iPad. Both show ads from Google, and this page says what that means for you. Last updated 28 December 2026.</p>
  </div>
</section>${part("your-photos", "Your photos", "We cannot see your pictures",
  "You edit your photos on your device. The apps have no accounts and no analytics, and your photos and what you make from them are not sent to us or to Google.",
  "The apps ask before they use the camera or your photos. They use them only for the pictures you choose or take, and to save what you make. You can change your answers in the Settings app.",
  "A picture leaves the app only when you save or share it. From then on, the rules of the app you shared it to apply.")}${part("ads", "Ads", "What Google receives",
  "Both apps show ads through Google AdMob until you buy the version without ads. To choose, show and measure ads, Google receives your IP address, which can show roughly where you are, details about your device and app, and how you interact with the ads. Google's ad partners may receive the same information.",
  "Collage Collection asks if it may track you. Only if you allow it does Google also get your device's advertising identifier, which can link your activity across apps. You can change your answer in the Settings app, under Privacy & Security, Tracking. Pexture does not ask, so Google does not get the identifier from it.",
  "In the EEA, the UK and Switzerland, Collage Collection asks for your choice before it shows ads. You can change it later on the app's information screen.",
  "Read more in <a href=\"https://policies.google.com/technologies/partner-sites\">how Google uses information from apps that use its services</a>.")}${part("delete", "Your choice", "Deleting your data",
  "Delete the app and everything saved in it is removed from your device. Pictures you saved to your photos stay there until you delete them.",
  "Apple handles purchases. We never see your name or your payment details.")}${part("contact", "Contact", "Questions and changes",
  `Ask us in the <a href="${SITE.discord}">App Collective Discord</a>. If this policy changes, the new version and its date will be on this page.`)}`;
  out("/privacy/photo-apps/", layout({
    path: "/privacy/photo-apps/",
    title: "Collage Collection and Pexture Privacy | App Collective",
    description: "Privacy policy for Collage Collection and Pexture. Your photos stay on your device. Both apps show ads from Google AdMob: here is what Google receives.",
    body,
    schema: graph(ORG, crumbs([["Home", "/"], ["Privacy policy", "/privacy/"], ["Collage Collection and Pexture", "/privacy/photo-apps/"]]), { "@type": "WebPage", name: "Collage Collection and Pexture privacy policy", url: url("/privacy/photo-apps/") }),
  }));
}

// ---------------------------------------------------------------- crawl files
const PAGES = [
  ["/", "Home", "Open source apps, built and run together."],
  ["/apps/", "All apps", "Every app in the collective, filterable by platform."],
  ...APPS.map((a) => [`/apps/${a.slug}/`, a.name, a.pitch]),
  ["/blog/", "Blog", "Practical guides from the apps, plus posts on how the collective works."],
  ...POSTS.map((p) => [`/blog/${p.slug}/`, p.h1, p.description]),
  ["/manifesto/", "Manifesto", "Why indie apps belong together."],
  ["/governance/", "Governance", "How App Collective grows into a DAO, step by step."],
  ["/contribute/", "Contribute", "How to contribute to open source at App Collective."],
  ["/privacy/", "Privacy policy", "What My Private Diary and Quick Reminder do with your data."],
  ["/privacy/slog/", "SLog privacy policy", "What SLog and its ads do with your data."],
  ["/privacy/photo-apps/", "Collage Collection and Pexture privacy policy", "What the photo apps and their ads do with your data."],
  ...(BRAND_HIDDEN ? [] : [["/brand/", "Brand guidelines", "Design system: themes, tokens, typography, spacing, components."]]),
];
function crawlFiles() {
  out("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${PAGES.map(([p]) => `  <url><loc>${url(p)}</loc><lastmod>${TODAY}</lastmod></url>`).join("\n")}
</urlset>
`);
  out("robots.txt", `User-agent: *
Allow: /

Sitemap: ${SITE.origin}/sitemap.xml
`);
  out("llms.txt", `# App Collective

> App Collective (appcollective.dev) is an open-source collective that adopts working apps, releases them as open source, and maintains, markets and governs them together. It starts with a founder steward and moves toward member governance (a DAO) as the community grows. Any token would be earned or airdropped, never sold. Source code for the apps is being prepared for release; repositories open one by one.

## Pages
${PAGES.map(([p, n, d]) => `- [${n}](${url(p)}): ${d}`).join("\n")}

## Community
- [Discord](${SITE.discord})
`);
  // AdMob looks for this file on the website named in the App Store.
  out("app-ads.txt", "google.com, pub-4460484467532204, DIRECT, f08c47fec0942fa0\n");
  out(".nojekyll", "");
}

// Generated output that depends on the wiki is rebuilt from scratch, so removed apps and posts disappear.
for (const dir of ["apps", "blog", "assets/apps"]) rmSync(join(ROOT, dir), { recursive: true, force: true });
for (const a of APPS)
  if (a.shots) {
    mkdirSync(join(ROOT, "assets/apps", a.slug), { recursive: true });
    a.shots.files.forEach((f, k) => copyFileSync(join(a.shots.dir, f), join(ROOT, "assets/apps", a.slug, `${k + 1}.webp`)));
  }

home();
appsIndex();
APPS.forEach(appPage);
blogIndex();
POSTS.forEach(postPage);
manifesto();
governance();
contribute();
privacy();
slogPrivacy();
photoAppsPrivacy();
brand();
notFound();
crawlFiles();
console.log(`Built ${PAGES.length} pages + 404, sitemap.xml, robots.txt, llms.txt`);

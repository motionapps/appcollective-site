// Renders assets/og.png (1200×630) with headless Chrome. Usage: node src/og.mjs
import { writeFileSync, mkdtempSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { join, dirname } from "node:path";
import { tmpdir } from "node:os";
import { fileURLToPath } from "node:url";
import { APPS } from "./data.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const CHROME = process.env.CHROME || "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const dots = [];
for (let y = 11; y < 630; y += 22)
  for (let x = 11; x < 1200; x += 22) {
    const d = Math.hypot(x - 900, y - 200) / 900;
    const a = (0.06 + (Math.sin(d * 9) * 0.5 + 0.5) * 0.3) * (1 - y / 630) * (1 - d * 0.6);
    if (a > 0.02) dots.push(`<rect x="${x - 1}" y="${y - 1}" width="2" height="2" fill="#3bff8e" opacity="${a.toFixed(2)}"/>`);
  }
const html = `<!DOCTYPE html><html><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;500&family=Spline+Sans+Mono:wght@400&display=block" rel="stylesheet">
<style>html,body{margin:0;width:1200px;height:630px;background:#020806;color:#eaf6ee;overflow:hidden}
svg.f{position:absolute;inset:0}.c{position:absolute;inset:72px;display:flex;flex-direction:column;justify-content:space-between}
.l{font:400 18px 'Spline Sans Mono',monospace;letter-spacing:.2em;text-transform:uppercase;color:#3bff8e;display:flex;gap:12px;align-items:center}
.l i{width:8px;height:8px;background:#3bff8e;box-shadow:0 0 12px #3bff8e}
h1{font:300 104px/0.98 'Space Grotesk',sans-serif;letter-spacing:-.035em;margin:0}h1 em{font-style:normal;color:#3bff8e}
.b{display:flex;justify-content:space-between;font:400 18px 'Spline Sans Mono',monospace;color:#9fbcab;letter-spacing:.08em}</style></head>
<body><svg class="f" width="1200" height="630">${dots.join("")}</svg>
<div class="c"><div class="l"><i></i>App Collective</div>
<h1>${APPS.length} real apps.<br><em>Opened up.</em><br>Run together.</h1>
<div class="b"><span>appcollective.dev</span><span>iOS · Android · macOS · Chrome · CLI</span></div></div></body></html>`;

const dir = mkdtempSync(join(tmpdir(), "og-"));
writeFileSync(join(dir, "og.html"), html);
execFileSync(CHROME, ["--headless=new", "--disable-gpu", "--hide-scrollbars", "--virtual-time-budget=4000", "--window-size=1200,630", `--screenshot=${join(ROOT, "assets/og.png")}`, `file://${join(dir, "og.html")}`], { stdio: "inherit" });
console.log("Wrote assets/og.png");

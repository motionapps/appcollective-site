// Publish the oldest approved draft in x/queue. Drafts stay drafts.
// Usage: node --env-file-if-exists=.env scripts/x-post.mjs [--dry-run]
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { nextToPost, markPosted, tweetRequest, refreshRequest, upsertEnv } from "../src/x-post.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const QUEUE = join(ROOT, "x/queue");
const ENV_PATH = join(ROOT, ".env");

function today() {
  const d = new Date();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${m}-${day}`;
}

function saveEnv(key, value) {
  const current = existsSync(ENV_PATH) ? readFileSync(ENV_PATH, "utf8") : "";
  writeFileSync(ENV_PATH, upsertEnv(current, key, value), { mode: 0o600 });
}

async function accessToken() {
  const req = refreshRequest({
    clientId: process.env.X_CLIENT_ID,
    clientSecret: process.env.X_CLIENT_SECRET,
    refreshToken: process.env.X_REFRESH_TOKEN,
  });
  const res = await fetch(req.url, {
    method: req.method,
    headers: req.headers,
    body: req.body.toString(),
  });
  const payload = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(`X token refresh failed (${res.status}): ${payload.error || "unknown"}`);
  // The old refresh token is single-use. Store the new one before posting.
  if (payload.refresh_token) saveEnv("X_REFRESH_TOKEN", payload.refresh_token);
  if (!payload.access_token) throw new Error("X token refresh returned no access token.");
  return payload.access_token;
}

const next = nextToPost(QUEUE);
if (!next) {
  console.log("Nothing approved. Drafts in x/queue stay put until one is marked approved.");
  process.exit(0);
}

if (process.argv.includes("--dry-run")) {
  console.log(next.file);
  console.log(next.text);
  process.exit(0);
}

const token = await accessToken();
const req = tweetRequest(next.text, token);
const res = await fetch(req.url, { method: req.method, headers: req.headers, body: req.body });
const payload = await res.json().catch(() => ({}));
if (res.status !== 201) {
  const detail = payload.detail || payload.title || payload.error || "unknown";
  throw new Error(`X did not accept the post (${res.status}): ${detail}`);
}

const file = join(QUEUE, next.file);
writeFileSync(file, markPosted(readFileSync(file, "utf8"), { id: payload.data.id, date: today() }));
console.log(`Posted ${next.file} as ${payload.data.id}`);

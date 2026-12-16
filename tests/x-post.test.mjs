// The X poster. Drafts live in x/queue. Nothing goes out until a person
// marks one approved, and a post never carries a link (the bio has the site).
import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import {
  containsUrl,
  validateText,
  readPost,
  writePost,
  nextToPost,
  markPosted,
  tweetRequest,
  refreshRequest,
  authorizeUrl,
  upsertEnv,
  loadProfile,
} from "../src/x-post.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");

test("opening posts are drafts, short, and have no link", () => {
  const next = nextToPost(join(ROOT, "x/queue"));
  assert.equal(next, null);
  const profile = loadProfile(join(ROOT, "x/profile.yml"));
  assert.ok(profile.name.length > 0 && profile.name.length <= 50);
  assert.ok(profile.bio.length > 0 && profile.bio.length <= 160);
  assert.equal(profile.website, "https://appcollective.dev");
  assert.equal(containsUrl(profile.bio), false);
});

test("a link is refused, a plain sentence is not", () => {
  assert.equal(containsUrl("Thirteen apps so far."), false);
  assert.equal(containsUrl("See https://appcollective.dev"), true);
  assert.equal(containsUrl("See appcollective.dev today"), true);
  assert.equal(validateText("Hello").ok, true);
  assert.equal(validateText("See appcollective.dev").ok, false);
  assert.equal(validateText("").ok, false);
  assert.equal(validateText("x".repeat(281)).ok, false);
});

test("only the oldest approved draft is next", () => {
  const dir = mkdtempSync(join(tmpdir(), "x-queue-"));
  const draft = writePost({ status: "draft" }, "Still a draft.");
  const later = writePost({ status: "approved" }, "Second.");
  const first = writePost({ status: "approved" }, "First.");
  writeFileSync(join(dir, "2026-12-15-01-draft.md"), draft);
  writeFileSync(join(dir, "2026-12-15-03-later.md"), later);
  writeFileSync(join(dir, "2026-12-15-02-first.md"), first);
  const next = nextToPost(dir);
  assert.equal(next.file, "2026-12-15-02-first.md");
  assert.equal(next.text, "First.");
});

test("an approved post with a link stops the run", () => {
  const dir = mkdtempSync(join(tmpdir(), "x-queue-"));
  writeFileSync(join(dir, "a.md"), writePost({ status: "approved" }, "Go to appcollective.dev"));
  assert.throws(() => nextToPost(dir), /link/);
});

test("marking a post records the id and keeps the text", () => {
  const original = writePost({ status: "approved" }, "Hello from the collective.");
  const posted = markPosted(original, { id: "1234567890123456789", date: "2026-12-15" });
  const again = readPost(posted);
  assert.equal(again.meta.status, "posted");
  assert.equal(again.meta.posted_id, "1234567890123456789");
  assert.equal(again.meta.posted_on, "2026-12-15");
  assert.equal(again.text, "Hello from the collective.");
});

test("the publish request is a user-token post with no link", () => {
  const req = tweetRequest("Hello", "token-value");
  assert.equal(req.url, "https://api.x.com/2/tweets");
  assert.equal(req.method, "POST");
  assert.equal(req.headers.Authorization, "Bearer token-value");
  assert.deepEqual(JSON.parse(req.body), { text: "Hello" });
});

test("refresh uses the confidential client and rotates the token", () => {
  const req = refreshRequest({
    clientId: "id",
    clientSecret: "secret",
    refreshToken: "refresh",
  });
  assert.equal(req.url, "https://api.x.com/2/oauth2/token");
  assert.match(req.headers.Authorization, /^Basic /);
  assert.equal(req.body.get("grant_type"), "refresh_token");
  assert.equal(req.body.get("refresh_token"), "refresh");
  assert.equal(req.body.get("client_id"), null);
});

test("the authorize url asks for write and offline access", () => {
  const url = new URL(authorizeUrl({
    clientId: "cid",
    redirectUri: "http://127.0.0.1:8787/callback",
    state: "abc",
    challenge: "xyz",
  }));
  assert.equal(url.origin + url.pathname, "https://x.com/i/oauth2/authorize");
  assert.equal(url.searchParams.get("code_challenge_method"), "S256");
  assert.match(url.searchParams.get("scope"), /tweet\.write/);
  assert.match(url.searchParams.get("scope"), /offline\.access/);
});

test("env updates replace a key and never print across lines", () => {
  const next = upsertEnv("X_CLIENT_ID=old\nOTHER=1\n", "X_REFRESH_TOKEN", "abc.def-123");
  assert.match(next, /^X_CLIENT_ID=old$/m);
  assert.match(next, /^X_REFRESH_TOKEN=abc\.def-123$/m);
  assert.throws(() => upsertEnv("", "X_REFRESH_TOKEN", "a\nb"), /single line/);
});

test("a missing queue is empty", () => {
  const dir = mkdtempSync(join(tmpdir(), "x-empty-"));
  assert.equal(nextToPost(join(dir, "nope")), null);
  mkdirSync(join(dir, "empty"));
  assert.equal(nextToPost(join(dir, "empty")), null);
});

// Queue and request builders for posting to X as the connected account.
// The CLI is scripts/x-post.mjs. Tokens stay in .env, never in this file.
import { readdirSync, readFileSync, existsSync } from "node:fs";
import { join } from "node:path";
import { parse, stringify } from "yaml";

const TWEET_URL = "https://api.x.com/2/tweets";
const TOKEN_URL = "https://api.x.com/2/oauth2/token";
const AUTHORIZE_URL = "https://x.com/i/oauth2/authorize";
export const SCOPES = "tweet.read tweet.write users.read offline.access";
export const REDIRECT_URI = "http://127.0.0.1:8787/callback";

// A post that contains a URL costs far more, and X linkifies bare domains.
const URL_RE = /\b(?:https?:\/\/|www\.)\S+|\b(?:[a-z0-9-]+\.)+[a-z]{2,}\b/i;

export function containsUrl(text) {
  return URL_RE.test(text);
}

export function validateText(text) {
  const value = String(text ?? "").trim();
  if (!value) return { ok: false, reason: "The post is empty." };
  if ([...value].length > 280) return { ok: false, reason: "The post is over 280 characters." };
  if (containsUrl(value)) return { ok: false, reason: "The post contains a link. The site link stays in the bio." };
  return { ok: true, text: value };
}

export function readPost(markdown) {
  const match = String(markdown).match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!match) throw new Error("A queue file needs front matter.");
  const meta = parse(match[1]) ?? {};
  const text = match[2].replace(/^\n+/, "").replace(/\s+$/, "");
  return { meta, text };
}

export function writePost(meta, text) {
  const fm = stringify(meta).trimEnd();
  const body = String(text).replace(/^\n+/, "").replace(/\s+$/, "");
  return `---\n${fm}\n---\n${body}\n`;
}

export function markPosted(markdown, { id, date }) {
  const { meta, text } = readPost(markdown);
  return writePost({ ...meta, status: "posted", posted_on: date, posted_id: String(id) }, text);
}

export function nextToPost(dir) {
  if (!existsSync(dir)) return null;
  const files = readdirSync(dir).filter((name) => name.endsWith(".md")).sort();
  for (const file of files) {
    const { meta, text } = readPost(readFileSync(join(dir, file), "utf8"));
    if (meta.status !== "approved") continue;
    const check = validateText(text);
    if (!check.ok) throw new Error(`${file}: ${check.reason}`);
    return { file, text: check.text, meta };
  }
  return null;
}

export function loadProfile(file) {
  const profile = parse(readFileSync(file, "utf8"));
  for (const key of ["name", "bio", "website"]) {
    if (!profile[key]) throw new Error(`x/profile.yml is missing ${key}.`);
  }
  return profile;
}

export function tweetRequest(text, accessToken) {
  const check = validateText(text);
  if (!check.ok) throw new Error(check.reason);
  return {
    url: TWEET_URL,
    method: "POST",
    headers: {
      Authorization: `Bearer ${accessToken}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ text: check.text }),
  };
}

export function refreshRequest({ clientId, clientSecret, refreshToken }) {
  if (!clientId || !clientSecret || !refreshToken) {
    throw new Error("X_CLIENT_ID, X_CLIENT_SECRET and X_REFRESH_TOKEN are required.");
  }
  const body = new URLSearchParams({ grant_type: "refresh_token", refresh_token: refreshToken });
  const basic = Buffer.from(`${clientId}:${clientSecret}`).toString("base64");
  return {
    url: TOKEN_URL,
    method: "POST",
    headers: {
      Authorization: `Basic ${basic}`,
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body,
  };
}

export function authorizeUrl({ clientId, redirectUri, state, challenge }) {
  const url = new URL(AUTHORIZE_URL);
  url.searchParams.set("response_type", "code");
  url.searchParams.set("client_id", clientId);
  url.searchParams.set("redirect_uri", redirectUri);
  url.searchParams.set("scope", SCOPES);
  url.searchParams.set("state", state);
  url.searchParams.set("code_challenge", challenge);
  url.searchParams.set("code_challenge_method", "S256");
  return url.toString();
}

export function codeExchangeRequest({ clientId, clientSecret, code, redirectUri, verifier }) {
  const body = new URLSearchParams({
    grant_type: "authorization_code",
    code,
    redirect_uri: redirectUri,
    code_verifier: verifier,
  });
  const basic = Buffer.from(`${clientId}:${clientSecret}`).toString("base64");
  return {
    url: TOKEN_URL,
    method: "POST",
    headers: {
      Authorization: `Basic ${basic}`,
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body,
  };
}

export function upsertEnv(text, key, value) {
  if (!/^[A-Z0-9_]+$/.test(key)) throw new Error("Bad env key.");
  if (!/^[\x21-\x7E]+$/.test(value)) throw new Error("An env value must be a single line.");
  const line = `${key}=${value}`;
  const pattern = new RegExp(`^${key}=.*$`, "m");
  if (pattern.test(text)) return text.replace(pattern, line).replace(/\s*$/, "\n");
  const base = text.length === 0 || text.endsWith("\n") ? text : `${text}\n`;
  return `${base}${line}\n`;
}

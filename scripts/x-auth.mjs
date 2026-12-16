// One-time sign-in: opens X, catches the callback, stores a refresh token in .env.
// The developer app's callback must be exactly http://127.0.0.1:8787/callback.
// Usage: node --env-file-if-exists=.env scripts/x-auth.mjs
import { createHash, randomBytes } from "node:crypto";
import { createServer } from "node:http";
import { spawn } from "node:child_process";
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { authorizeUrl, codeExchangeRequest, upsertEnv, REDIRECT_URI } from "../src/x-post.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const ENV_PATH = join(ROOT, ".env");
const clientId = process.env.X_CLIENT_ID;
const clientSecret = process.env.X_CLIENT_SECRET;

if (!clientId || !clientSecret) {
  console.error("Add X_CLIENT_ID and X_CLIENT_SECRET to .env first. See .claude/skills/x-poster/SKILL.md.");
  process.exit(1);
}

const verifier = randomBytes(32).toString("base64url");
const challenge = createHash("sha256").update(verifier).digest("base64url");
const state = randomBytes(16).toString("hex");
const url = authorizeUrl({ clientId, redirectUri: REDIRECT_URI, state, challenge });

function saveRefresh(token) {
  const current = existsSync(ENV_PATH) ? readFileSync(ENV_PATH, "utf8") : "";
  writeFileSync(ENV_PATH, upsertEnv(current, "X_REFRESH_TOKEN", token), { mode: 0o600 });
}

const server = createServer(async (incoming, outgoing) => {
  const requestUrl = new URL(incoming.url, REDIRECT_URI);
  if (requestUrl.pathname !== "/callback") {
    outgoing.writeHead(404);
    outgoing.end("Not found");
    return;
  }
  const gotState = requestUrl.searchParams.get("state");
  const code = requestUrl.searchParams.get("code");
  const denied = requestUrl.searchParams.get("error");
  if (denied || gotState !== state || !code) {
    outgoing.writeHead(400, { "Content-Type": "text/plain" });
    outgoing.end(denied ? "X did not grant access. You can close this tab." : "This sign-in link does not match. Start npm run x:auth again.");
    server.close();
    process.exitCode = 1;
    return;
  }
  try {
    const req = codeExchangeRequest({ clientId, clientSecret, code, redirectUri: REDIRECT_URI, verifier });
    const res = await fetch(req.url, { method: req.method, headers: req.headers, body: req.body.toString() });
    const payload = await res.json().catch(() => ({}));
    if (!res.ok || !payload.refresh_token) {
      throw new Error(payload.error || `HTTP ${res.status}`);
    }
    saveRefresh(payload.refresh_token);
    outgoing.writeHead(200, { "Content-Type": "text/plain" });
    outgoing.end("Connected. You can close this tab.");
    console.log("Saved a refresh token to .env. Approve a draft, then run npm run x:post.");
  } catch (error) {
    outgoing.writeHead(502, { "Content-Type": "text/plain" });
    outgoing.end("Could not finish signing in. You can close this tab.");
    console.error(`X did not return a token: ${error.message}`);
    process.exitCode = 1;
  } finally {
    server.close();
  }
});

server.listen(8787, "127.0.0.1", () => {
  console.log("Opening X so you can approve the App Collective poster.");
  const child = spawn("open", [url], { stdio: "ignore", detached: true });
  child.on("error", () => console.log(url));
  child.unref();
});

setTimeout(() => {
  console.error("Timed out waiting for the X approval.");
  server.close();
  process.exit(1);
}, 5 * 60 * 1000).unref();

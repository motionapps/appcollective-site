---
name: x-poster
description: Draft or publish an App Collective post on X. Use when the user says to post on X, draft a tweet, or run the X poster. Posts go out only after a person marks a draft approved, through the official X API.
---

# X poster

App Collective posts from an account the founder already has. The link to
appcollective.dev stays in the bio. A post does not carry a link.

Nothing is scheduled. Nothing posts itself. A person marks a draft
`approved`, then `npm run x:post` sends the oldest approved draft.

## Files

```
x/profile.yml          name, bio, website. Handle stays empty until the founder names the account.
x/queue/YYYY-MM-DD-NN-slug.md
```

Front matter is `status: draft | approved | posted`. The body is the post.
`posted_id` and `posted_on` are filled by the script. Never put a token,
a client secret, or a refresh token in these files. They live in `.env`.

## What a post may say

Read `wiki/pages/decision-log.md` and the latest `wiki/pages/log.md` first.

- First person, as the founder. Short. One concrete fact.
- The aim is a collective the contributors run. A token, if there ever is one, is earned or given, never sold. Today the founder still decides, because there is no vote yet. Say both. Do not say it is already a DAO, and do not say a token exists.
- The source is not public yet. Apps open one at a time, after they are cleaned up.
- Thirteen working apps, most of them already in the stores.

## Draft one post

1. Read the queue. Do not repeat a point already drafted or posted.
2. Add one file, the next number for today, `status: draft`.
3. Run the text through the rules in `src/x-post.mjs`: no link, 280 characters or fewer.
4. Show the founder the text. Stop. Do not set `approved` unless they said to publish it.

## Publish

Only when the founder has said to publish a specific draft, or to publish the next one:

1. Set that file to `status: approved`. Leave every other draft alone.
2. `npm run x:post`. It refreshes the token, saves the new refresh token, then posts.
3. Confirm the file is now `posted` and tell the founder the id the script printed.

If `.env` has no `X_REFRESH_TOKEN`, stop. Connecting the account is `npm run x:auth`, and it needs `X_CLIENT_ID` and `X_CLIENT_SECRET` from a developer app at console.x.com whose callback is exactly `http://127.0.0.1:8787/callback`, with permission to post, plus a credit balance. Do not post by driving a browser. Do not invent a token.

`npm run x:post -- --dry-run` prints the next approved post and does not send it.

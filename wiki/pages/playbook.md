---
title: Open-sourcing Playbook
icon: "📦"
notion_id: 4331f599-42fe-8175-a11e-cb8e8c794b27
---
Checklist for taking an app from private repo to public App Collective project. Track progress per app in the Apps records (*OSS readiness*).

## 1. Rights

- [ ] Confirm who owns the code (you, your company, a client, an employer?)
- [ ] Check third-party code, assets, fonts and icons for licences
- [ ] Remove client-specific data, branding and price lists

## 2. Secrets and history

- [ ] Scan for secrets in the code **and git history** (e.g. gitleaks, trufflehog)
- [ ] Rotate any key that was ever committed
- [ ] Remove service-account files, `.env`, build artefacts (.apk/.ipa) from the repo
- [ ] If history is dirty: publish a fresh repo with a squashed first commit

## 3. Licence

- [ ] Pick a licence (Decision needed: MIT for maximum reuse, or AGPL-3.0 to keep forks open; GPL is awkward for App Store apps)
- [ ] Add `LICENSE` and a licence line in the README

## 4. Make it contributable

- [ ] README: what it does, screenshot, how to run, how to configure your own API keys
- [ ] `.env.example` with every needed variable
- [ ] `CONTRIBUTING.md` and `CODE_OF_CONDUCT.md` (shared collective versions)
- [ ] A few "good first issue" issues

## 5. Publish

- [ ] Move to the App Collective GitHub organisation
- [ ] App page on [appcollective.dev](https://appcollective.dev)
- [ ] Announce (see Marketing & Distribution)

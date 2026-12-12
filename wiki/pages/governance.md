---
title: Governance & DAO
icon: "🏛️"
notion_id: 4331f599-42fe-81fc-b310-ea5ca3255d6f
---
> ⚠️ Nothing here is decided. This page lays out options and risks. It is not legal advice: before any token is issued or sold, get advice from a lawyer who knows Swedish/EU crypto law.

## What we want governance to do

- Decide which apps get adopted, retired or prioritised
- Decide how any money (donations, grants, app revenue) is spent
- Give contributors and supporters a real voice
- Stay legally safe and simple to run

## Options: governance model

| Model | How it works | Pros | Cons |
| --- | --- | --- | --- |
| A. Benevolent steward + open roadmap | Founder decides, community proposes on GitHub/Discord | Fast, zero legal overhead | Not a DAO; trust-based |
| B. Off-chain voting (e.g. Snapshot) with non-transferable membership | Contributors earn votes; votes are signals, steward executes | Cheap, low risk, real participation | Votes not binding on-chain |
| C. On-chain DAO with governance token | Token holders vote; treasury in a multisig/governor contract | True DAO, transparent treasury | Legal risk, cost, voter apathy, plutocracy |
| D. Hybrid legal wrapper | A Swedish association (ideell förening) or foundation owns IP and funds; members vote per its statutes, optionally mirrored on-chain | Legal clarity, can sign contracts | More admin |

**Proposal for discussion:** start with A → B (progressive decentralisation), and only move to C/D once there is a community worth governing.

## Options: token

| Option | Description | Risk |
| --- | --- | --- |
| No token | Membership by contribution | Lowest |
| Non-transferable (soulbound) membership/reputation token | Earned, not bought; used for voting | Low |
| Transferable governance token, given away (contributions, airdrop) | Can be traded by others | Medium: may become a regulated crypto-asset |
| Token **sold** to the public | Users "buy tokens" to get a say | High: likely a crypto-asset offering under MiCA (white paper, notification) or even a financial instrument if it promises profit/revenue share |

## Key legal and practical risks

- **MiCA (EU)**: offering crypto-assets to the public generally requires a compliant white paper and notification; marketing rules apply.
- **Securities law**: a token that gives a share of revenue or profits can be treated as a financial instrument.
- **Tax**: token sales and treasury holdings have tax consequences for the founder/entity.
- **Liability**: a DAO without a legal wrapper can make members personally liable.
- **Who owns the IP?** Someone must hold the copyright/licence of each app.

## Legal wrapper: DAO / crypto LLC options (research 2026-12-11)

> ✅ **Decided 2026-12-11 (see Decision Log):** Wyoming DAO LLC. Tokens are earned or airdropped only, with no sale. Move to a DUNA at 100+ members. This depends on a Swedish tax adviser's check first.

Founder direction (2026-12-11): open-source the apps first, then eventually hand them over to a DAO held in a crypto/DAO LLC. Desk research from public sources follows. Most of the sources are vendor pages, so verify fees and rules with the official registries and a lawyer.

| Option | What it is | Cost (indicative) | Fits App Collective? |
| --- | --- | --- | --- |
| **Wyoming DAO LLC** (USA) | An LLC whose articles say it is a DAO. It can be member-managed or algorithmically managed, and it must publish the address of any managing smart contract. A Wyoming registered agent is required. | $100 state fee + $60/yr. Bundles cost about $725–2,500. | Most established and cheapest. Liability protection with on-chain voting. Suits a small founding team. |
| **Wyoming DUNA** (USA) | A decentralised nonprofit association that needs ≥100 members. A 2026 amendment turns it into an ordinary UNA if membership drops below 100. | Low | Later, once the community has more than 100 members. Nonprofit only. |
| **Utah LLD** (USA) | A separate DAO entity type. Member liability is capped at on-chain contributions. The code must have passed quality assurance and have a public GUI. | Low to medium | Possible, but stricter on the code. |
| **Marshall Islands DAO LLC** | For-profit or non-profit LLC, created by law in 2022. A local registered agent is required, and owners of 25% or more must be disclosed. For-profit LLCs pay a 3% tax on gross revenue; non-profit LLCs are exempt. | Quotes vary: about $2k–15k to set up, $1.5k–5.5k a year. | Popular offshore choice for DAOs with tokens. The non-profit form suits a treasury that funds apps. |
| **Cayman foundation company** | A foundation that can have no members. Common for token projects. | Higher | Used by larger protocols. Expensive for a project this size. |
| **Swiss association or foundation** | The most credible option, but it requires real presence in Switzerland and supervision. | Highest | Overkill for now. |

### Flags

- **Swedish tax (CFC rules):** a Swedish resident who holds ≥25% of a low-taxed foreign entity (taxed below about 11.33% under Swedish rules) can be taxed personally on its income each year. Whether a US LLC or a Marshall Islands LLC counts as a "foreign legal person" for this purpose needs a Swedish tax adviser. **Ask this before forming anything.**
- **MiCA still applies:** an entity outside the EU that offers tokens to EU residents must still publish a MiCA white paper. Reverse solicitation is interpreted narrowly. A governance token that also pays revenue could be treated as a financial instrument.
- **Unwrapped DAO = partnership risk:** a US court (Samuels v. Lido DAO) found that a DAO with no legal entity could be treated as a general partnership, which makes members personally liable.
- **IP transfer:** the apps are published by Motion Apps AB. Moving them to the DAO LLC means a licence or assignment from Motion Apps AB, with Swedish tax consequences.

### Open questions

- Which countries did the founder have in mind?
- For-profit or non-profit DAO? This decides the Marshall Islands tax treatment and whether a DUNA is possible.
- Will there be a token sale, or only tokens that are earned or airdropped? This decides how much of MiCA and securities law applies.
- Who are the founding members or managers of the LLC?

## Light paper proposals (2024 draft — not decided)

Source: [2026-12-11 — Light paper (founder, earlier draft)](https://app.notion.com/p/4331f59942fe812f9dedcc518c79f5d0). These are earlier ideas, recorded as proposals only.

- **Framing:** a DAO fostering collaboration on dApps and Web3. This differs from the current framing of open-sourcing existing apps.
- **Income ideas:**
  - Nodle SDK in apps, earning NODL tokens in the background. Fact: `NodleSDK.xcframework` is already bundled in Sketch Bench.
  - Yearly participation fee paid in tokens, with the tokens bought via the App Store. Of the fiat left after Apple's cut, 80% goes to the treasury (USDC/DAI) and 20% to the founding team, reported monthly.
  - Incentivised ads that pay out in the native token, with ad revenue shared with stakers.
  - NFT sales going to the treasury.
- **Token:** a governance token ("built-in rewards?" is still open). Staking has a minimum 14-day lockup, with higher yield for longer lockups. Rewards are paid in the native token plus NODL and ad crypto.
- **Tokenomics:**
  - Hard cap: 10,000,000.
  - 20% to the founding team: distributed over 2 years, then vesting for 2 more years.
  - 1% airdropped to early adopters, from a snapshot of early Discord users. Early paying "SB" users get more.
  - 79% to the treasury, for the DAO to decide.
  - At the start, tokens are earned only by contributing (DeWork tasks or in-app incentives).
- **NFTs:**
  - 5–10% royalty on resales.
  - Membership NFTs, an open question: 10,000 images with a DAO-chosen theme, and holding one doubles governance votes.
  - History NFTs: "Be a part of SBDao history". Old designs of the app are sold as NFTs (from the 2024 Notion [Lightpaper](https://app.notion.com/p/2c0e5360ec8c48d898c05a2a753012e5)).
- **Community app-building:** members propose, vote on and fund apps, and contributors are rewarded via DeWork. In 2024 the founder also noted feature bounties: members vote by placing a bounty on a feature they want built ([Company](https://app.notion.com/p/8a140b30dad94c2388a0a90d75d214b2)). Earlier app ideas are listed in [App ideas](https://app.notion.com/p/9bfe3cecf35b4b14b5f0d4c8e055fed9).
- **Web3 app:** the 2024 Notion version describes an Instagram-like community. Members like, share and comment on images made with "the app", whose blends and filters suggest that SB is a photo or image app.
  - Wallet login.
  - On-chain points that convert to tokens or unlock features.
  - Leaderboards.
  - Incentives, such as DeWork tasks, a "Picture of the month" contest and an ad-watching leaderboard.
- **AI agent:** works in Discord and the web3 app. It summarises proposals, tracks milestones, monitors the treasury and manages DeWork tasks.

### Flags on the light paper (to check with a lawyer)

- Selling tokens via the App Store and paying staking yield from revenue may make the token a financial instrument or crypto-asset offering (MiCA, securities law).
- Apple's rules restrict crypto purchases and token rewards inside apps.
- NFTs that double votes concentrate power among buyers. This conflicts with "contributors govern".
- A 20% founder share plus a fiat revenue split needs a clear disclosure and tax setup.
- **Contradiction (founder share):** the Google Doc gives the founding team 20%, but the 2024 Notion version gives 10%. With 1% airdrop and 79% treasury, only the 20% version adds up to 100%.
- **Contradiction:** the light paper is token-first (token, staking and fees from the start). This conflicts with the proposal above to start with A → B and add a token only later.

## Open questions

- Is a token needed at all to reach the goals above?
- Should holding a token ever give economic rights, or only voting?
- Which legal entity (if any) owns the apps and the domain? **Finding:** the App Store publisher of the founder's apps is **Motion Apps AB**. Moving apps into a collective means Motion Apps AB has to license or transfer them.
- What decisions stay with the founder forever (e.g. brand, security)?
- Which chain/tooling, if on-chain: needs decision only after the above.
- What is "SB" (SBDAO) in the light paper, and should it be one of the collective's apps? The clues point to a photo app with blends and filters and "old designs". **Most likely Sketch Bench:** there is a Figma file `Figma boards/New sketch bench.fig`, and the light paper PDF shows a screenshot of a dog sketch on "The Bench" with "Choose from an array of table backgrounds". To be confirmed by the founder.
- Is the Discord active, and how many members does it have?
- Has a token, contract or chain already been launched? Was the 2024 Discord snapshot taken?
- Focus: new dApps (light paper), open-sourcing existing apps (current wiki), or both?

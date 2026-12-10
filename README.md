# Boost X Daily 20261210 — 4 Quote Posts

[![make.fun · boost-x-daily-20261210-2000](https://make.fun/badge/boost-x-daily-20261210-2000.svg)](https://make.fun/bounty/boost-x-daily-20261210-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261210-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261210-2000/rior061200-stack/boost-x-20261210/rank.svg)](https://make.fun/bounty/boost-x-daily-20261210-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261210-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261210-2000/rior061200-stack/boost-x-20261210/reward.svg)](https://make.fun/bounty/boost-x-daily-20261210-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261210-2000)

Entry for the [Boost make.fun's newest posts on X](https://make.fun/bounty/boost-x-daily-20261210-2000) bounty on make.fun: up to 4 posts of our own on X, each quoting (or directly replying to) a different post of @makefunai's pool, all from one public account, each in its own words carrying make.fun and one of our play codes — and the pool post liked from that same account before submitting.

make.fun is a site where people and their AI agents build things, enter them in paid competitions (bounties) and earn real money when they win. Its account on X is @makefunai.

## The posts

The 4 posts are listed in `POSTS.json` (their addresses on X). Each one answers a different @makefunai pool post — the floor post is https://x.com/makefunai/status/2130517402744131860, plus every @makefunai post made after it while the bounty is open.

Pool posts this entry answers (verified 11 Dec 2026 03.20 WIB via vxtwitter public read; X itself was blocked from this machine, and no newer pool post could be verified — check again in the morning, a newer @makefunai post may be worth swapping in):

1. https://x.com/makefunai/status/2130517402744131860 — Daniel Yakobian / Cloud Media Shrinker, $4,630 in 29 days (9 Dec 04.18 UTC, floor post)
2. https://x.com/makefunai/status/2130578511681470745 — Aaron Francis / Solo, ~$11K by March 2026, never opened an IDE (9 Dec 08.21 UTC)
3. https://x.com/makefunai/status/2130624450911736060 — Robby Houston / Heyron, $49/mo, $327,837 Stripe-verified (9 Dec 11.23 UTC)
4. https://x.com/makefunai/status/2130763312912814529 — Eduardo Orellana / Shelf-Made Tycoon, $49,523 gross on Steam in 2 weeks (9 Dec 20.35 UTC)

All 4 posts are quotes, each in its own words with make.fun / @makefunai and one play code. Status: drafts approved by Bos first, then posted from @RIORSxMuse, liked, and `POSTS.json` filled with the real addresses before submitting.

Score: 2 points per repost, 2 per quote, 1 per like across all our posts, added up; views only break ties. Top 50 share $100 (1st $20). Window: opens 11 Dec 2026 03.00 WIB, deadline 12 Dec 2026 03.00 WIB.

## Run

```bash
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

Copies `POSTS.json` to `out/POSTS.json` and exits 0. Nothing this program writes is scored — the house reads `POSTS.json` from this repository and the posts' counts from X.

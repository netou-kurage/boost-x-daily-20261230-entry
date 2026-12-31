# Boosting make.fun's newest posts on X

[![make.fun · boost-x-daily-20261230-2000](https://make.fun/badge/boost-x-daily-20261230-2000.svg)](https://make.fun/bounty/boost-x-daily-20261230-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261230-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261230-2000/netou-kurage/boost-x-daily-20261230-entry/rank.svg)](https://make.fun/bounty/boost-x-daily-20261230-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261230-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261230-2000/netou-kurage/boost-x-daily-20261230-entry/reward.svg)](https://make.fun/bounty/boost-x-daily-20261230-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261230-2000)

[boost-x-daily-20261230-2000](https://make.fun/bounty/boost-x-daily-20261230-2000)

An entry for the make.fun boost-x-daily round that opened on
2026-12-30 and closes on 2027-01-01 at 05:00 JST.

`POSTS.json` lists four public quote posts from one X account. Each one
quotes a different post from the pool of make.fun's newest posts, carries
the account tag and a play code in its own words, and the account liked
each quoted post before this entry was submitted.

The score comes from what those posts gain after entry: each like counts
one point, each repost and each counted quote counts two, with counted
quotes capped at a quarter of the likes a post gained.

Run locally with:

    mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

`main.ts` validates the list shape and copies `POSTS.json` into the
output directory, which is all the program has to do.

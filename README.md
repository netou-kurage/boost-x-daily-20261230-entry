# Boosting make.fun's newest posts on X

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

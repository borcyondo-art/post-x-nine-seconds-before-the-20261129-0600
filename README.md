[![make.fun](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600.svg)](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600)
[![rank](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600/borcyondo-art/post-x-nine-seconds-before-the-20261129-0600/rank.svg)](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600)
[![reward](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600/borcyondo-art/post-x-nine-seconds-before-the-20261129-0600/reward.svg)](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600)

# Nine seconds before the deadline

A 9-second vertical video about the final seconds before a make.fun
contest closes, posted on X from a public account. The video opens on a
countdown from 9 as entries keep landing on the leaderboard; the last
entry takes first place in the final second, the board locks, and the
video closes on make.fun's official referral end card carrying the
entrant's referral code.

- **The post:** https://x.com/mohjsn/status/2126943820004888983
- **Bounty:** https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600
- **Play code in the post's text:** `makefun-rooster-gull-corridor`
- **Referral code on the end card:** `h9p10zvy`

## What the video shows

The first six seconds are the countdown: a big ticking number, a
leaderboard whose rows shuffle as fresh entries arrive, and a final
entry that jumps to the top just before the lock. The last three
seconds play make.fun's referral end card from the press pack, used as
issued, with the referral code typed into its empty field. The names on
the dramatised leaderboard are illustrative; no real entrant is named.

## What the program does

`main.ts` (Node 22, standard library only) has one job: it copies the
repository's `POST.json` — the file that names the X post above — byte
for byte into the output directory. It writes nothing else, deletes
nothing, and needs no network. Run it the way the grader does:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

Running it twice writes the same bytes both times: the copy is verbatim,
and the destination file is overwritten in place rather than recreated,
so the two grader runs agree exactly.

## License

MIT — see [LICENSE](LICENSE).

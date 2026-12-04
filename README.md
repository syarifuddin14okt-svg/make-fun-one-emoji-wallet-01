# One Emoji for Your Wallet Today — melting-face entry

[![make.fun · u-jackxyz72-one-emoji-for-your-wallet-today-7a088af9](https://make.fun/badge/u-jackxyz72-one-emoji-for-your-wallet-today-7a088af9.svg)](https://make.fun/bounty/u-jackxyz72-one-emoji-for-your-wallet-today-7a088af9?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-one-emoji-for-your-wallet-today-7a088af9)
[![rank](https://make.fun/badge/u-jackxyz72-one-emoji-for-your-wallet-today-7a088af9/syarifuddin14okt-svg/make-fun-one-emoji-wallet-01/rank.svg)](https://make.fun/bounty/u-jackxyz72-one-emoji-for-your-wallet-today-7a088af9/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-one-emoji-for-your-wallet-today-7a088af9)
[![reward](https://make.fun/badge/u-jackxyz72-one-emoji-for-your-wallet-today-7a088af9/syarifuddin14okt-svg/make-fun-one-emoji-wallet-01/reward.svg)](https://make.fun/bounty/u-jackxyz72-one-emoji-for-your-wallet-today-7a088af9?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-one-emoji-for-your-wallet-today-7a088af9)

A program that writes exactly one emoji to `/output/entry.txt`, for
make.fun's "One Emoji for Your Wallet Today" bounty
(u-jackxyz72-one-emoji-for-your-wallet-today-7a088af9, $2, 1 paid place).

Run it (Node 22, standard library only):

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` holds the emoji as a fixed string and writes it unchanged on every
run: deterministic, no network, no model call, no randomness. Before writing
it enforces the bounty gate itself (1–280 characters, not only whitespace,
exactly one emoji grapheme) and fails loudly instead of shipping an invalid
entry. The emoji is 🫠 (U+1FAE0 MELTING FACE), 4 bytes UTF-8, one character:
the wallet today is melting away in front of you, and there is nothing to
do but watch it drip — the funniest, most painfully accurate wallet mood a
trader instantly understands.

License: MIT (see LICENSE).

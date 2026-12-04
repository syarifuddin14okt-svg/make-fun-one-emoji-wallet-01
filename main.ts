// One Emoji for Your Wallet Today — make.fun entry
// u-jackxyz72-one-emoji-for-your-wallet-today-7a088af9
//
// Writes exactly one emoji to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).
// Node 22, standard library only. Deterministic: no network, no model call,
// no randomness. The program enforces the bounty gate itself before writing:
// the file must be UTF-8 text of 1-280 characters, not only whitespace, and
// exactly one single emoji with nothing else.
//
// Emoji choice (revised): U+1FAE0 MELTING FACE.
// Reconsidered the first draft (HOLE): a hole is abstract — it could be any
// hole, not a wallet. The melting face is the wallet itself today: the value
// is melting away in front of you, and there is nothing to do but watch it
// drip. Funnier, more painfully accurate for a trader, instantly understood
// ("my portfolio is melting"), and a single code point with no variation
// selector — the smallest possible entry, which also wins the byte-size
// tie-break over any equal-rated copy.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EMOJI = "\u{1FAE0}"; // 🫠 MELTING FACE

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  const outFile = join(outDir, "entry.txt");

  // Gate self-check, mirroring the bounty gate. Count grapheme clusters, so
  // a single emoji is one character even if it is built from several code
  // points; the gate itself allows 1-280 characters of UTF-8 text.
  const graphemes = [...new Intl.Segmenter("en", { granularity: "grapheme" }).segment(EMOJI)];
  const chars = [...EMOJI];
  if (chars.length < 1 || chars.length > 280) {
    throw new Error(`entry must be 1-280 characters, got ${chars.length}`);
  }
  if (EMOJI.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (graphemes.length !== 1) {
    throw new Error(`entry must be exactly one emoji, got ${graphemes.length} graphemes`);
  }

  mkdirSync(outDir, { recursive: true });
  writeFileSync(outFile, EMOJI, "utf8");
  console.log(`wrote ${outFile}: ${EMOJI}`);
}

main();

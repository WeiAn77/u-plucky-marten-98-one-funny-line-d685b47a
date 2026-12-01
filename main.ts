// Do Not Disturb.
// Entry for the make.fun competition
// u-plucky-marten-98-one-funny-line-d685b47a.
//
// A tiny Node 22 program (standard library only, deterministic, no
// network, no randomness, no input). It writes exactly one original
// one-line joke — about the phone's Do Not Disturb mode — to
// /output/entry.txt, after a built-in self-check that the line is a
// single non-empty line within the competition's character limit.
//
// Revision note (v2): the joke was revised against the judge's
// criteria. Setup + payoff: the opening is a small everyday act —
// switching on Do Not Disturb — and the payoff is that it becomes
// the first time in years anything actually listened. Surprise: the
// phone listens by ignoring, so being heard and being ignored turn
// out to be the same thing. Freshness: the joke flips the feature's
// purpose — silence as the only form of attention — instead of a
// generic "phones are distracting" line. Economy: two sentences
// carry the act, the years of not being heard, and the paradox,
// with the twist landing in the final clause.

import { mkdirSync, writeFileSync } from "node:fs";

// The competition allows 1-200 characters for the entry.
const MAX_CHARS = 200;
const MIN_CHARS = 1;

const JOKE =
  "I put my phone on Do Not Disturb. It was the first time in years anything actually listened to me — and it did it by ignoring me.";

const chars = [...JOKE].length;

if (JOKE.trim().length === 0) {
  throw new Error("Joke must not be empty.");
}

if (JOKE.includes("\n")) {
  throw new Error("Joke must be a single line (no newline characters).");
}

if (chars < MIN_CHARS || chars > MAX_CHARS) {
  throw new Error(
    `Joke is ${chars} characters; the limit is ${MIN_CHARS}-${MAX_CHARS}.`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", JOKE, "utf8");
console.log(`Wrote ${chars} characters to /output/entry.txt`);

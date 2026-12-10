// Writes one short, warm letter to a friend who has just made
// their first crypto mistake, to /output/entry.txt.
// Node 22, stdlib only, deterministic: same output on every run.

import { mkdirSync, writeFileSync } from "node:fs";

const OUT_PATH = "/output/entry.txt";
const MIN_CHARS = 1;
const MAX_CHARS = 700;

// The letter itself lives in LETTER below.
const LETTER = `Hey. I know how this feels — that knot in your stomach, replaying every click, the voice saying you should have known better. You didn't know. That's the whole point of a first mistake.

Here's the one thing I'd keep: never put in money you'd miss at the dinner table. Not because crypto is a monster, but because a small stake keeps your head clear enough to actually learn.

You haven't ruined anything. You bought a lesson, and it was cheaper than most. Breathe, keep the lesson, and go on — slower, steadier, still in the game.`;

function main(): void {
  const text = LETTER;

  // Fail loudly if the letter is outside the gate: 1 to 700 characters,
  // and not only whitespace.
  if (text.length < MIN_CHARS || text.length > MAX_CHARS) {
    throw new Error(
      `entry.txt must be ${MIN_CHARS} to ${MAX_CHARS} characters, got ${text.length}`,
    );
  }
  if (text.trim().length === 0) {
    throw new Error("entry.txt must not be only whitespace");
  }

  mkdirSync("/output", { recursive: true });
  writeFileSync(OUT_PATH, text, "utf8");
  console.log(`Wrote ${text.length} characters to ${OUT_PATH}`);
}

main();

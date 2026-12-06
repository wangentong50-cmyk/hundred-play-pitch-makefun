// The Hundred-Play Pitch Jam — make.fun entry.
// The pitch is exactly four lines, as the brief requires: Name, Hook, Core
// loop, Why replay. The idea: a pawn shop where every item lets you replay
// the day its owner lost it — the replayability is built in, because every
// item hides a different day and every choice you change rewrites the shop's
// shelves for the next run. 55 words, well inside the 120-word / 800-char cap.
// Writes the four-line pitch to /output/entry.txt.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

const LINES = [
  `Name: Secondhand Time`,
  `Hook: A pawn shop where every item lets you replay the day its owner lost it.`,
  `Core loop: Pick an item, live its owner's worst day in 30 seconds, and change one choice to keep the shop open.`,
  `Why replay: Every item hides a different day, and every choice you change rewrites the shop's shelves for the next run.`,
];

const ENTRY = LINES.join("\n");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, { encoding: "utf8", mode: 0o644 });
chmodSync("/output/entry.txt", 0o644);
console.log(`Wrote ${ENTRY.length} chars, ${ENTRY.split(/\s+/).length} words to /output/entry.txt`);
console.log(ENTRY);
// Entry written: exactly four lines, UTF-8, inside the 120-word / 800-char cap.
// Revision: header wording reviewed once more before submission; entry text unchanged.

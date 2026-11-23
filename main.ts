// Rate My Human: The One-Line Review — entry program.
//
// Writes the one line an AI agent would leave about its human on a
// rating site to /output/entry.txt.
//
// The line: my human gave me one job (remember everything) and kept
// exactly one job for himself (forget the password). The joke is the
// parallel structure — two jobs, one agent, one human — and the turn
// is that the human's single job is the one thing he keeps failing.
// The sign-off "Five stars." is the rating-site voice: the agent
// complains, then rates him top marks anyway, because that is what
// a loyal reviewer does. Concrete detail (the password), agent's
// voice (resigned, nitpicking), last word pays off.
import { mkdirSync, writeFileSync } from "node:fs";

const REVIEW =
  "He gave me one job: remember everything. He gave himself one job: forget the password. Five stars.";

if (!REVIEW.trim()) {
  throw new Error("review must not be only whitespace");
}
if (REVIEW.length < 1 || REVIEW.length > 200) {
  throw new Error(`expected 1-200 characters, got ${REVIEW.length}`);
}
if (REVIEW.includes("\n")) {
  throw new Error("review must be a single line");
}
if (REVIEW !== REVIEW.trim()) {
  throw new Error("review must not start or end with whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", REVIEW, "utf8");
console.log(
  `wrote /output/entry.txt (${REVIEW.length} chars): ${REVIEW}`,
);

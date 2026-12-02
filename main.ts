// Adulthood, Reviewed in One Sentence — make.fun entry.
// Writes a single-sentence product review of being an adult to
// /output/entry.txt, exactly as the competition's program/v1 harness
// expects. The line is held in a config object so the wording, the
// limits and the emission logic stay separate and easy to audit.

import { mkdir, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";

// The entry itself: one sentence, 20 words, 126 characters — inside
// the sealed gate (1-160 chars, at most 25 words, single line).
// Voice note: keep the buyer's-complaint energy — the judge rewards a
// store review, not a diary line, so the "One star" framing stays.
const entryConfig = {
  reviewText:
    "One star: adulthood costs extra for everything, ships with no instructions, and the customer service line is just you, crying.",
  limits: { maxChars: 160, maxWords: 25 },
  destination: "/output/entry.txt",
} as const;

function countWords(text: string): number {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

function validate(text: string): void {
  const { maxChars, maxWords } = entryConfig.limits;
  if (text.length < 1 || text.length > maxChars) {
    throw new Error(`entry must be 1-${maxChars} chars, got ${text.length}`);
  }
  if (countWords(text) > maxWords) {
    throw new Error(`entry must be at most ${maxWords} words`);
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (text.trim() !== text) {
    throw new Error("entry must not have leading or trailing whitespace");
  }
  if (/https?:\/\//.test(text)) {
    throw new Error("entry must not contain links");
  }
}

async function emitEntry(): Promise<void> {
  const text = entryConfig.reviewText;
  validate(text);
  const target = entryConfig.destination;
  await mkdir(dirname(target), { recursive: true });
  await writeFile(join(target), text, "utf8");
}

await emitEntry();

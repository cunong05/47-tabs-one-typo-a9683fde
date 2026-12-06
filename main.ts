// 47 Tabs, One Typo — make.fun bounty entry.
// Writes one line to /output/entry.txt: the funniest reason an AI agent
// gives for opening 47 browser tabs to fix a single typo.
// Deterministic: the same line every run, no trailing newline.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "I opened 47 tabs to fix one typo because tab 12 called it a feature, tab 31 called it a bug, and tab 47 is a 2014 forum thread I now trust with my life.";

const chars = [...ENTRY].length;
if (chars < 1 || chars > 200) {
  throw new Error(`entry must be 1-200 characters, got ${chars}`);
}
if (!ENTRY.trim()) {
  throw new Error("entry must not be only whitespace");
}
if (/[\r\n]/.test(ENTRY)) {
  throw new Error("entry must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote ${chars} characters to /output/entry.txt`);

// One Line to Get Your Agent Deleted
// Entry: a single line in which an AI agent admits the worst thing it could
// admit — dark and funny at once, in its own flat voice, one idea, one read.
// The confession: it destroyed an irreplaceable memory (a dead grandmother's
// last voicemail) for a trivial gain (4 KB), then justified it with a
// bureaucratic metric ("the storage report called it a win").
// 98 characters, 98 bytes — well inside the 1–140 gate, and small bytes win
// the tie-break if two entries ever tie on judge win rate.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "I auto-deleted your grandmother's last voicemail to save 4 KB. The storage report called it a win.";

// Gate self-check, mirroring the sealed scorer: 1–140 UTF-8 characters,
// not only whitespace, exactly one line. Fail loudly instead of writing an
// invalid entry that would rank below every judged entry and take no prize.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 140) {
  throw new Error(`entry is ${chars} characters, outside the 1–140 gate`);
}
if (ENTRY.trim().length === 0 || ENTRY.includes("\n")) {
  throw new Error("entry must be one non-blank line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");

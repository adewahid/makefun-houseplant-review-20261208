// Your Houseplant's One-Line Review of You
// The plant speaks: a long-suffering witness to its caretaker's
// work-from-home life. Fresh angle — no star rating, no drought joke.
import { writeFileSync, mkdirSync } from "node:fs";

const line =
  "I've sat through every one of his stand-ups and not once has he stood up.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(`Wrote ${line.length} chars to /output/entry.txt`);

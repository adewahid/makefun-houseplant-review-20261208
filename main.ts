// Your Houseplant's One-Line Review of You
// The plant speaks: a long-suffering witness to its caretaker's
// work-from-home life. Fresh angle — no star rating, no drought joke.
//
// Why this line: the joke turns on the double meaning of "stand-up"
// (the daily meeting vs. actually standing). The plant has a front-row
// seat to every call and reports, deadpan, that the human never once
// lives up to the meeting's name — plant voice, comic timing, and not
// a word wasted.
import { writeFileSync, mkdirSync } from "node:fs";

const line =
  "I've sat through every one of his stand-ups and not once has he stood up.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(`Wrote ${line.length} chars to /output/entry.txt`);

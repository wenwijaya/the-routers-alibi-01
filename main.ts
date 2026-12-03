import { mkdirSync, writeFileSync } from "node:fs";

// The Router's Alibi — one comedic line, in the router's own voice:
// the excuse for dropping the connection at exactly the wrong moment.
const LINE =
  "Your interview froze the second they said 'tell us about yourself' — I panicked harder than you did.";

// The sealed scorer only accepts 1–140 characters; fail loudly instead
// of silently shipping an over-long line.
if (LINE.length < 1 || LINE.length > 140) {
  throw new Error(`entry line is ${LINE.length} characters, must be 1-140`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(LINE);

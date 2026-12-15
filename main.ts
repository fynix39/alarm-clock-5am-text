import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const line =
  "Good morning! It's 5 A.M.! I counted 4,312 of your snores, and I'm fully prepared to perform the highlights.";

// Self-check against the gate before writing: 1–140 characters, a single
// line, and a final period. Fail loudly rather than emit an invalid entry.
function checkEntry(text: string): void {
  if (text.length < 1 || text.length > 140) {
    throw new Error(`Entry must be 1-140 characters, got ${text.length}`);
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("Entry must be a single line");
  }
  if (!text.endsWith(".")) {
    throw new Error("Entry must end with a period");
  }
  if (text.trim() !== text) {
    throw new Error("Entry must not have leading or trailing whitespace");
  }
}

checkEntry(line);

// The grader reads /output/entry.txt; ENTRY_OUTPUT only redirects the
// write for local testing and never changes the line itself.
const outputPath = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, line + "\n", "utf8");
console.log(`Wrote ${line.length} characters to ${outputPath}`);

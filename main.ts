// The GPS Has No Idea Where You Are — make.fun entry.
//
// main.ts writes exactly one joke line to <output>/entry.txt.
// The line lives in line.txt next to this file and is read through
// import.meta.url, so the run never depends on the working directory:
// the grader starts the program with cwd / and it still finds its data.
//
// Run it with Node 22, standard library only:
//   MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
// The output directory defaults to /output when the variable is unset.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// The repository root, resolved from this file's own URL. Every file the
// entry reads comes from here, never from a path relative to the cwd.
const repoRoot = dirname(fileURLToPath(import.meta.url));

// One line of GPS dialogue, spoken to a driver who is completely lost.
// Kept in line.txt so the program and the text stay separate concerns.
const linePath = join(repoRoot, "line.txt");
const rawLine = readFileSync(linePath, "utf8");
const entryLine = rawLine.replace(/\r?\n$/, "");

// The gate accepts 1 to 200 characters of real text. Fail loudly here
// instead of shipping an entry the scorer would refuse.
if (entryLine.length < 1 || entryLine.length > 200) {
  throw new Error(
    `entry line must be 1-200 characters, got ${entryLine.length}`,
  );
}
if (entryLine.trim().length === 0) {
  throw new Error("entry line must not be only white space");
}

// Where the entry goes: the harness hands the program its output
// directory through MAKEFUN_OUTPUT_DIR; the grader's sandbox uses
// /output. Either way the path is absolute, never cwd-relative.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outputPath = join(outputDir, "entry.txt");

// Write exactly the line, no trailing newline, so the file the judge
// reads is byte for byte the joke and nothing else.
mkdirSync(outputDir, { recursive: true });
writeFileSync(outputPath, entryLine, "utf8");

console.log(`wrote ${entryLine.length} characters to ${outputPath}`);

// Why Every Variable Is Now data2: The One-Liner
//
// This program writes a single line: the funniest explanation an AI agent
// could give for renaming every variable in a codebase to data2.
// The line is written verbatim to <output>/entry.txt (1-200 chars, UTF-8).

import { mkdirSync, writeFileSync } from "node:fs";
import { join, resolve, isAbsolute } from "node:path";

const ROOT = process.cwd();

// The one-liner. Flat agent confidence, no winking: a name that says
// nothing can never be wrong, so data2 is the one variable that cannot lie.
// The punch word ("lie") lands last, with nothing after it to soften it.
const LINE =
  "I renamed every variable to data2 because a name that says nothing can never be wrong, and data2 is the only variable I have ever written that cannot lie.";

function outputDir(): string {
  const env = process.env.MAKEFUN_OUTPUT_DIR;
  if (!env) return join(ROOT, "out");
  return isAbsolute(env) ? env : resolve(ROOT, env);
}

const outDir = outputDir();
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
console.log(`Wrote ${LINE.length} characters to ${join(outDir, "entry.txt")}`);

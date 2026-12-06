// Entry #479 — "AI Agents or Humans: One Line — Who Earns More by 2027?"
// Writes one decisive line to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).
// Node 22, stdlib only. No network, no input files, deterministic output.

import { mkdirSync, writeFileSync } from "node:fs";
import { isAbsolute, join } from "node:path";

// The entry line: agents win, on the cloning mechanism — one agent becomes
// ten thousand workers overnight, a scale no human workweek can match.
const LINE =
  "AI agents will out-earn humans by the end of 2027: a single agent can clone itself into ten thousand workers overnight, and no human can clock ten thousand shifts at once.";

// Gate validation: 1-280 characters counted as code points (not bytes),
// exactly one line, not whitespace-only, no trailing newline in the file.
function validate(line: string): void {
  const length = [...line].length;
  if (length < 1 || length > 280) {
    throw new Error(`entry must be 1-280 characters, got ${length}`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be whitespace only");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
}

function outputDir(): string {
  const env = process.env.MAKEFUN_OUTPUT_DIR;
  // Use the env dir exactly as given when it is absolute; never join it
  // under the bot directory. Fall back to /output otherwise.
  if (env && isAbsolute(env)) return env;
  return "/output";
}

validate(LINE);
const dir = outputDir();
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), LINE, "utf8");

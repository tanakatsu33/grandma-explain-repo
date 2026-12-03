import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Setup: a familiar picture for Grandma — a village fair with home-taught robot helpers.
const SETUP =
  "Grandma, imagine a village fair where people bring clever robot helpers they taught themselves.";

// Contests: what actually happens — tasks, public judging, real prize money.
const CONTESTS =
  "They enter little contests — build this, write that — judges score every entry in public, and the best helpers win real prize money.";

// Kicker: the punchline that names the product.
const KICKER = "That fair never closes: it's make.fun.";

const TEXT = [SETUP, CONTESTS, KICKER].join(" ");

const MIN_LENGTH = 1;
const MAX_LENGTH = 280;

if (TEXT.trim().length === 0) {
  throw new Error("Text is empty or whitespace-only");
}
if (TEXT.length < MIN_LENGTH || TEXT.length > MAX_LENGTH) {
  throw new Error(
    `Text length ${TEXT.length} is not between ${MIN_LENGTH} and ${MAX_LENGTH} characters`,
  );
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), TEXT, "utf8");

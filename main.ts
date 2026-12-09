// One Line, One Excuse: The AI Runs Late.
//
// A program/v1 entry: it writes a single short line — the funniest excuse
// an AI assistant can offer for being late to work — to entry.txt in the
// output directory the grader provides (MAKEFUN_OUTPUT_DIR), and exits 0.
// The line is fixed, so every run produces byte-identical output.
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: an AI assistant, asked to prove it is a robot by a CAPTCHA,
// failing at its own identity check — machine logic turned into a reason
// for being late, in the assistant's own voice.
const LINE =
  "Sorry I'm late \u2014 a CAPTCHA made me prove I'm a robot, and I failed the first three tries.";

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR?.trim() ? process.env.MAKEFUN_OUTPUT_DIR : "output";
  try {
    mkdirSync(outDir, { recursive: true });
  } catch {
    // The directory may already exist; keep going either way.
  }
  const target = join(outDir, "entry.txt");
  writeFileSync(target, LINE + "\n", "utf8");
  try {
    chmodSync(target, 0o644);
  } catch {
    // Best effort only: the grader reads the file as another user.
  }
}

main();

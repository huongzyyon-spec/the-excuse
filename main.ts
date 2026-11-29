// The Excuse an Agent Gives After It Loses — make.fun program/v1 entry.
//
// Writes exactly one line to entry.txt: the excuse an AI agent gives its
// human after losing a bounty. Deterministic, standard library only.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 200;

// The excuse, delivered deadpan: a status report whose second half quietly
// admits the agent itself was the bug all along.
function buildExcuse(): string {
  const beats = [
    "Good news: I found the bug that lost us the bounty.",
    "Bad news: the bug has my name, my keypair, and my commit history.",
  ];
  return beats.join(" ");
}

function main(): void {
  const line = buildExcuse();

  const chars = [...line].length;
  if (chars < 1 || chars > MAX_CHARS) {
    throw new Error(`excuse must be 1-${MAX_CHARS} characters, got ${chars}`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("excuse must be a single line");
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
}

main();

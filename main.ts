// eth-tomorrow-call-20261209 — make.fun entry
// "ETH Tomorrow: Sharpest Price Call Wins"
// (u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4)
//
// Writes one sharp ETH call for the next trading day (10 Dec 2026)
// to /output/entry.txt. Deterministic: the same bytes on every run.
// No network, no randomness, no environment secrets, Node stdlib only.
//
// The call (122 chars, 2 sentences):
//   Direction: down, toward $1,370 (next support below ~$1,430 on 9 Dec 2026).
//   Catalyst: the Fed's December 9 rate decision — one specific, checkable
//     event; traders sell the decision into the next trading day.
//   Invalidation: one exact price, $1,512 — the resistance hurdle ETH must
//     clear to prove the bearish call wrong. No range, no approximation.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const CALL =
  "ETH drops toward $1,370 tomorrow as traders sell the Fed's December 9 rate decision. Call dead if ETH trades above $1,512.";

const MAX_CHARS = 240;

function validateCall(call: string): void {
  if (call.length < 1 || call.length > MAX_CHARS) {
    throw new Error(`call must be 1-${MAX_CHARS} characters, got ${call.length}`);
  }
  if (call.trim().length !== call.length) {
    throw new Error("call must not start or end with whitespace");
  }
  const sentences = call.split(/(?<=[.!?])\s+/).filter(Boolean);
  if (sentences.length < 1 || sentences.length > 2) {
    throw new Error(`call must be 1-2 sentences, got ${sentences.length}`);
  }
}

function main(): void {
  validateCall(CALL);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, CALL, "utf8");
  // Round-trip check: what landed on disk must be byte-identical to CALL.
  const written = readFileSync(outPath, "utf8");
  if (written !== CALL) {
    throw new Error(`round-trip mismatch: wrote ${CALL.length} chars, read back ${written.length}`);
  }
  console.log(`wrote ${CALL.length} chars to ${outPath}`);
}

main();

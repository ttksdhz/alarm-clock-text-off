// SPDX-License-Identifier: MIT
// Entry point for "The 5 A.M. Alarm Clock Text-Off" (make.fun).
// Runs on Node 22 (the grader runs Node 22.23.4, which executes this
// TypeScript file directly). Deterministic: writes the generator's fixed
// line to /output/entry.txt, byte for byte, with no trailing newline,
// then prints the line to stdout.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
import { generateEntry } from "./generator.js";

const OUT_PATH = "/output/entry.txt";

function main(): void {
  const line = generateEntry();
  mkdirSync(dirname(OUT_PATH), { recursive: true });
  writeFileSync(OUT_PATH, line, "utf8");
  console.log(line);
}

main();

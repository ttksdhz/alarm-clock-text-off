// SPDX-License-Identifier: MIT
// Deterministic generator for "The 5 A.M. Alarm Clock Text-Off".
// Running this file prints exactly one line: the alarm clock's 5 A.M. text.
// No randomness, no clock, no network, no environment input — the same
// output on every run, on every machine.

import { pathToFileURL } from "node:url";

const ENTRY =
  "Hey 5:07, I'm still in dream mode, so if you could snooze yourself until I find my coffee, that'd be great.";

/**
 * Return the entry line, exactly as it must appear in /output/entry.txt.
 */
export function generateEntry() {
  return ENTRY;
}

// When run directly (`node generator.js`), print only the entry line.
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  process.stdout.write(generateEntry() + "\n");
}

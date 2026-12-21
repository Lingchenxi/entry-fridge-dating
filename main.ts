// Fridge dating profile, first entry; sixteen candidates were written.
// The fridge speaks as the profile author, so the owner is evidence, not narrator.
// Three mustards is a specific, damning inventory detail.
// A mystery container older than his last relationship is the reversal.
// Dating-profile format keeps the line instantly readable.
import { mkdirSync, writeFileSync } from "node:fs";
const line =
  "Seeking someone who labels leftovers: current owner keeps three mustards and one mystery container older than his last relationship.";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", { mode: 0o644 });
// Revision one: line is 132 characters, inside the 200 gate.
// Revision two: mystery container kept as the closing reversal.

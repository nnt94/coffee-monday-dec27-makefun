// The Funniest One-Line Excuse Your Coffee Machine Gave for Being Slow
// on Monday — make.fun entry program.
// Gate (kit RULES.txt): /output/entry.txt, UTF-8, 1-160 characters, not
// only white space; the prompt asks for one line. Judge: deadpan appliance
// humor; the machine's own Monday excuse first, then a real twist, a
// convincing coffee-machine voice through beans, steam, pressure, drip or
// grinder, tight wording, and freshness — steering clear of stock excuses
// about needing a break, warming up, or hating Mondays. A line that would
// fit any appliance feels less like this coffee machine talking.
//
// Candidates considered (crowded motifs avoided: needs coffee first plain,
// decaf feelings, Monday hates me too, union/strike, warming up):
//  1. Grounds gossip: yesterday's grounds still in the filter, warning
//     today's beans what Monday does to a bean — the delay is a briefing
//     only spent grounds could give. (v1)
//  2. Grinder bedside manner: grind each bean separately so it can hear
//     about Monday from someone who cares — slowness as individual care.
//  3. Pressure gauge denial: the gauge saw Monday on the calendar and is
//     pretending to be a decorative circle.
//  4. Descale therapy: every drip is deciding which limescale memory to
//     let go of first. Funny, but close to decaf-feelings territory.
//  5. Steam-wand resignation: the wand is writing a formal resignation, so
//     the rest brews at the speed of an apology. Resignation is crowded.
//  6. Filter patience lesson: grounds voted to drip one drop at a time
//     until you learn patience. Voting reads as a union motif; dropped.
//
// v1 reasoning: the excuse must be unusable by a printer or toaster, so it
// is built from parts only this machine has — a filter, yesterday's spent
// grounds, and today's fresh beans. The twist is that the old grounds are
// not clogging anything; they are holding up the brew to warn the new
// beans, which makes the slowness deliberate and Monday-specific.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "Sorry I'm slow — yesterday's grounds are still in my filter, warning today's beans what Monday does to a bean.";

const out = process.env.ENTRY_OUT ?? "/output/entry.txt";

function validate(text: string): void {
  if (text.length < 1 || text.length > 160) {
    throw new Error(`gate: length ${text.length} outside 1-160`);
  }
  if (text.trim().length === 0) throw new Error("gate: only white space");
  if (/[\r\n]/.test(text)) throw new Error("gate: not a single line");
  // Mechanism pieces: the spent grounds, the filter they sit in, the fresh
  // beans being warned, and Monday as the thing they are warned about.
  for (const piece of ["yesterday's grounds", "my filter", "today's beans", "Monday"]) {
    if (!text.includes(piece)) throw new Error(`mechanism piece missing: ${piece}`);
  }
}

validate(LINE);
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, LINE + "\n", "utf8");

const back = readFileSync(out, "utf8").replace(/\n$/, "");
validate(back);
if (back !== LINE) throw new Error("read-back mismatch");
console.log(`${back} (${back.length}/160 characters)`);

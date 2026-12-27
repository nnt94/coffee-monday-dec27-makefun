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
//     only spent grounds could give. (v1, 110 chars)
//  2. Grinder bedside manner: grind each bean separately so it can hear
//     about Monday from someone who cares — slowness as individual care.
//     (revision 1, 105 chars; final below)
//  3. Pressure gauge denial: the gauge saw Monday on the calendar and is
//     pretending to be a decorative circle.
//  4. Descale therapy: every drip is deciding which limescale memory to
//     let go of first. Funny, but close to decaf-feelings territory.
//  5. Steam-wand resignation: the wand is writing a formal resignation, so
//     the rest brews at the speed of an apology. Resignation is crowded.
//  6. Filter patience lesson: grounds voted to drip one drop at a time
//     until you learn patience. Voting reads as a union motif; dropped.
//
// Revision 1 reasoning: v1's punchline ("what Monday does to a bean") is
// vague — the reader has to invent the harm, and the grounds warning the
// beans explains a clog more than a slow Monday brew. The grinder version
// changes the mechanism entirely: the slowness is now a deliberate act of
// care by the machine itself, grinding beans separately so each one gets
// the Monday news personally. Cause (separately = slow), machine part
// (grinder/beans), and twist (someone who cares) all land in one breath,
// and no other appliance could say it.
//
// Revision 2 reasoning (final): tighten for the deadpan, no-filler
// criteria. Dropping "Sorry —" makes the machine unapologetic, which is
// funnier: it is not confessing, it is explaining its process. "Each bean
// separately" becomes "your beans one at a time" — "your" puts the waiting
// owner in the line, and "one at a time" pictures the actual slowness the
// excuse has to cover. "So each could hear" keeps every bean an individual
// patient receiving bad news from the only one who cares.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "I ground your beans one at a time this morning, so each could hear about Monday from someone who cares.";

const out = process.env.ENTRY_OUT ?? "/output/entry.txt";

function validate(text: string): void {
  if (text.length < 1 || text.length > 160) {
    throw new Error(`gate: length ${text.length} outside 1-160`);
  }
  if (text.trim().length === 0) throw new Error("gate: only white space");
  if (/[\r\n]/.test(text)) throw new Error("gate: not a single line");
  // Mechanism pieces: the grinder act on the owner's beans, the one-at-a-
  // time slowness, Monday as the news, and the caring-machine twist.
  for (const piece of ["ground your beans one at a time", "Monday", "someone who cares"]) {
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

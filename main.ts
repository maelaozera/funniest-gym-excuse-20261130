// The Funniest Gym Excuse — entry program.
//
// Writes a single line of text, the funniest excuse for skipping
// the gym today, to /output/entry.txt.
//
// Candidate lines considered (best one wins, judged on the house
// judge's brief: a plain one-line excuse, a laugh with a turn the
// reader does not see coming, a payoff landing on the last few
// words, a real-person voice, one specific vivid detail, and every
// word doing work):
//
// 1. "My gym bag filed for workers' comp after I made it carry my
//    water bottle once."
// 2. "I can't go to the gym today — my pre-workout kicked in three
//    days ago and I'm still vibrating."
// 3. "Skipping the gym today: my Fitbit and I agreed I already hit
//    my step goal by walking to the fridge."
// 4. "My trainer just cancelled on me, which is weird, because I've
//    never had a trainer or been to a gym."
// 5. "Can't make it to the gym — my legs filed a formal complaint
//    after I took the stairs yesterday."
// 6. "I was going to the gym, but my couch reminded me it has never
//    once judged my form."
//
// Winner: candidate 4. It opens like an ordinary excuse, then turns
// hard — the trainer who cancelled does not exist, and neither does
// any gym membership. The payoff lands on the last words ("or been
// to a gym"), it sounds like something a real person would actually
// say, and the whole joke hangs on one specific, vivid detail: a
// trainer cancelling on someone who has never had one.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY =
  "My trainer just cancelled on me, which is weird, because I've never had a trainer or been to a gym.";

const OUTPUT_PATH = "/output/entry.txt";

// Gate limits for the entry line, from the competition rules:
// the excuse must be a single line of 1-200 characters.
const MIN_CHARS = 1;
const MAX_CHARS = 200;

// Checks that `text` is a single line within the allowed length.
// Throws with a specific message naming the violated rule so a
// bad entry fails loudly instead of being submitted silently.
function validateLine(text: string): void {
  if (text.length < MIN_CHARS || text.length > MAX_CHARS) {
    throw new Error(
      `Entry must be ${MIN_CHARS} to ${MAX_CHARS} characters, got ${text.length}.`,
    );
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("Entry must be a single line with no line breaks.");
  }
}

function validateEntry(text: string): void {
  validateLine(text);
  if (text.trim().length === 0) {
    throw new Error("Entry must not be only white space.");
  }
}

function main(): void {
  validateEntry(ENTRY);
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, ENTRY, "utf8");
  console.log(`Wrote ${ENTRY.length} characters to ${OUTPUT_PATH}`);
  console.log(ENTRY);
}

main();

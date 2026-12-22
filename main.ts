// Left on Read, One Sentence: Your Funniest Excuse
// Deterministic: no network, no clock, no randomness.
// Writes one sentence (1-240 chars) to /output/entry.txt.
//
// Candidate angles considered (funny > believable > twist > standalone):
//  1. "I saw it, typed a reply so honest I had to delete it, then spent
//     three days recovering from my own draft."
//  2. "The blue ticks were me nodding; the silence was me realizing
//     nodding isn't legally a reply."
//  3. "I read it in the shower, gave the perfect answer to the shampoo
//     bottle, and by the time I dried off the moment had moved out."
//  4. "I opened it to check if it was urgent, it wasn't, and my brain
//     filed you under 'later,' a folder with no door."
//  5. "Your text arrived while I was holding groceries, a door, and my
//     last working brain cell, and I chose the eggs."
//  6. "I typed 'haha' three times, deleted it for sounding fake, and
//     somehow chose three days of silence as the more honest option."
//  7. "The read receipt was accidental; I meant to emotionally prepare
//     for six hours first, like a normal coward."
//  8. "Every reply I drafted sounded either too eager or like a hostage
//     note, so I sent the silence instead."
//  9. "I put my phone face-down to think about your message, and then
//     the table and I had a very long meeting."
// 10. "I read it at 2 a.m. and trusted morning-me to reply; he has
//     since left both of us on read."
//
// Winner logic: the field will be full of dead batteries, busy days and
// "I fell asleep". This line keeps the believable core (read it late,
// meant to answer in the morning) and twists it by splitting the
// speaker in two: morning-me is not a plan, he is a second culprit who
// ghosted the sender AND the speaker. "Both of us" recruits the person
// left on read into the joke instead of just apologising at them, which
// is what makes it quotable standing alone.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Sorry, I read it at 2 a.m., left it for morning-me, and morning-me has been leaving both of us on read ever since.";

// Gate check: the sealed scorer accepts 1-240 characters of UTF-8 text.
// The final line is 114 characters, one sentence, no link, handle or
// file reference, comfortably inside the gate with margin to spare.
const MAX_CHARS = 240;
if (line.length < 1 || line.length > MAX_CHARS || line.includes("\n")) {
  throw new Error(
    `entry line must be one line of 1-${MAX_CHARS} characters, got ${line.length}`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);

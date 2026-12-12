import { mkdirSync, writeFileSync } from "node:fs";

// A short, warm letter to a friend after their first crypto mistake.
// One lesson only: only put in money you can leave alone.
const letter = `Hey,

I know that sinking feeling — watching the number fall, checking the price every hour, that voice saying you should have known better. I have been there. My first time, I put in money I needed back soon, and every dip felt like proof I had failed at something everyone else understood.

Here is the one thing that loss taught me: only put in money you can leave alone. Money you need soon turns every dip into panic, and panic makes every choice worse.

You did not lose your judgment. You bought a lesson, and it is one that sticks. Take a breath. We will go slower next time, together.

— A friend who has been there`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", letter, "utf8");
console.log(`Wrote /output/entry.txt (${[...letter].length} characters)`);

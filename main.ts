// Smart fridge 2 AM one-liner entry (99 of 180 characters).
// The fridge reports to the family group chat: premise in the first five
// words, the cold-glow visual in the middle, and a whispered pickup line
// to the pickles as the final-words punchline. Short and quotable, and it
// sidesteps the crowded cheese, ketchup, and dignity angles entirely.
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Family, fourth 2 AM visit: bathed in my glow, he whispered to the pickles, 'So... come here often?'";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry);

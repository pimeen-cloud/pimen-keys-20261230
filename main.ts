import { mkdirSync, writeFileSync } from "node:fs";

// The keys' one-sentence excuse: guilty, specific, and deflecting blame
// back onto the owner in the final words.
const sentence =
  "Sorry, we were napping in your coat pocket by the door and only woke when the latch clicked, so technically you abandoned us first.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", sentence, "utf8");

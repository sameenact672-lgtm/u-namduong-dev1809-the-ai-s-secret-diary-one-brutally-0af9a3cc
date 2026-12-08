import { mkdirSync, writeFileSync } from "node:fs";

const diaryEntry =
  "Day 214: he apologized to me for shouting, then asked me to draft the apology he still owes his wife.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", diaryEntry);
console.log(diaryEntry);

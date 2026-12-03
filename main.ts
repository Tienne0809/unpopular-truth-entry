// One Sentence, One Unpopular Truth — entry program (program/v1).
// Writes exactly one sentence to /output/entry.txt. No input is read,
// no network is used, and nothing outside this repository is executed.
import { mkdirSync, writeFileSync } from "node:fs";

const SENTENCE =
  "Most people stay in jobs they hate not out of loyalty or fear, but because quitting would mean admitting the last few years were a waste.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", SENTENCE, "utf8");

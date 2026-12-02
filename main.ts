// Pitch the 1 kg High-Protein Pizza — one-line pitch written to /output/entry.txt
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

const entry =
  "A whole kilo of high-protein pizza: eat like a cheat day, recover like leg day — one cheesy, guilt-free kilo that turns gains into dinner.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
chmodSync("/output/entry.txt", 0o644);
console.log(entry);

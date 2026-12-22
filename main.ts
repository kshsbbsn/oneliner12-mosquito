import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const entry =
  "3 a.m., behind your bedside lamp: I bit your left ankle, then reviewed you—warm host, five stars.";

const target = "/output/entry.txt";
try {
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, entry + "\n", "utf8");
} catch {
  writeFileSync("./entry.txt", entry + "\n", "utf8");
}

console.log(entry);
console.log(`Characters: ${entry.length}`);

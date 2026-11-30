// One Word Monday — the entry is a single word: "again".
//
// Monday is not a day, it is a loop: the alarm, the same commute, the same
// inbox, the same week starting over. "again" lands that feeling in one hit —
// the sigh of a cycle restarting, not just tiredness. Five letters, no cliché.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY = "again";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
try {
  mkdirSync(outDir, { recursive: true });
  writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
} catch {
  // Local run fallback (no /output writable): write beside the repo.
  mkdirSync("output", { recursive: true });
  writeFileSync("output/entry.txt", ENTRY, "utf8");
}
console.log(ENTRY);

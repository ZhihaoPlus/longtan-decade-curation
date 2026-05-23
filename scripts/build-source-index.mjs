import { mkdir, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";

const outputPath = join("public", "data", "sources.json");

// TODO: Replace this placeholder in Task 4 with real archive indexing.
await mkdir(dirname(outputPath), { recursive: true });
await writeFile(outputPath, "[]\n", "utf8");

console.log(`Wrote placeholder source index to ${outputPath}`);

import * as fs from "node:fs";
import * as path from "node:path";
const entry = `CI was green, prod was red, and my 4:59pm Friday deploy earned me a weekend on-call rollback for a bug that "worked on my machine".`;
const outDir = process.env.OUTPUT_DIR || "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), entry, "utf8");

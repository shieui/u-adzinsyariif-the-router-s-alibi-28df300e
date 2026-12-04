// The Router's Alibi — one funny line, spoken by a WiFi router.
// Writes the line to <output dir>/entry.txt (creating the dir if needed).
// Output dir defaults to /output; MAKEFUN_OUTPUT_DIR overrides it.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Sorry, I dropped you right as you said \u2018I love you\u2019 \u2014 I panicked. Nobody should have to hear that twice, least of all me.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");

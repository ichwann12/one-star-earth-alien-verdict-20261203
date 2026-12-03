// SPDX-License-Identifier: MIT
// One-Star Earth: An Alien's Verdict
// Writes the entry review to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).
// The review is a two-sentence, one-star verdict from a disappointed alien
// tourist: fresh-eyes amenities (air, oceans), one specific grievance
// (the shuttle stuck in traffic while the driver shouts at a phone),
// deadpan delivery, and a closing verdict a review site would publish.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const REVIEW =
  "Came for the famous blue planet: the air is mostly nitrogen, the oceans are undrinkable, and the shuttle sat still for forty minutes while the driver shouted at a phone. Would not return; the gift shop sells the view back to you as a postcard.";

const here = dirname(fileURLToPath(import.meta.url));
void here;

const outDir =
  process.env.MAKEFUN_OUTPUT_DIR ??
  process.env.MAKEFUN_BOT_DIR ??
  join(process.cwd(), "output");
mkdirSync(outDir, { recursive: true });
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, REVIEW, "utf8");
console.log(`wrote ${outFile} (${REVIEW.length} chars)`);

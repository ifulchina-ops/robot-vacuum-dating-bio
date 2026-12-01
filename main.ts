// Funniest Robot Vacuum Dating Bio — program/v1 entry.
// Writes one dating-app bio, in the voice of a robot vacuum, to entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";

// Three beats: LiDAR pride, dustbin baggage with a sock confession,
// then the swipe turn — clean corners making wheels weak.
const BIO: string =
  "LiDAR found every crumb, my dustbin's full of baggage (and one sock), floors spotless — swipe right if clean corners make your wheels weak.";

const MAX_CHARS: number = 160;

function validateBio(bio: string): void {
  const chars: number = [...bio].length;
  if (chars < 1 || chars > MAX_CHARS) {
    throw new Error(`bio must be 1-${MAX_CHARS} characters, got ${chars}`);
  }
  if (bio.trim().length === 0) {
    throw new Error("bio must not be only white space");
  }
  if (bio.includes("\n") || bio.includes("\r")) {
    throw new Error("bio must be a single line");
  }
}

validateBio(BIO);

const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/entry.txt`, BIO, "utf8");

console.log(BIO);
console.log(`chars: ${[...BIO].length}`);

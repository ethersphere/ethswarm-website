// Fails if any built file path is longer than 100 characters: the Swarm upload
// (swarm-actions upload-dir) packs files into a tar archive, which rejects longer paths.
// Runs after every build (package.json "build").
import { readdirSync, statSync } from "node:fs";
import { join, relative } from "node:path";

const OUT = "out";
const LIMIT = 100;

function* walk(dir) {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) yield* walk(path);
    else yield relative(OUT, path);
  }
}

const tooLong = [...walk(OUT)].filter((p) => p.length > LIMIT);
if (tooLong.length) {
  console.error(`Paths over ${LIMIT} characters (the Swarm upload rejects them). Shorten the post's file name or slug:`);
  for (const p of tooLong) console.error(`  ${p.length}  ${p}`);
  process.exit(1);
}
console.log(`Paths: all within ${LIMIT} characters.`);

// Fails if a colour is hard-coded anywhere except styles/tokens.css.
// Colours belong in the token file so a design change is a one-file edit.
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";

const ROOTS = ["pages", "components", "lib", "hooks", "utils", "styles"];
const ALLOWED = new Set(["styles/tokens.css"]);
const EXTENSIONS = /\.(tsx?|jsx?|css)$/;
const COLOUR = /#[0-9a-fA-F]{3,8}\b|\b(?:rgba?|hsla?|oklch|oklab)\(/g;

function* files(dir) {
  let entries;
  try {
    entries = readdirSync(dir);
  } catch {
    return;
  }
  for (const name of entries) {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) yield* files(path);
    else if (EXTENSIONS.test(name)) yield path;
  }
}

const problems = [];
for (const root of ROOTS) {
  for (const path of files(root)) {
    const file = relative(".", path);
    if (ALLOWED.has(file)) continue;
    readFileSync(path, "utf8")
      .split("\n")
      .forEach((line, i) => {
        for (const match of line.matchAll(COLOUR)) {
          problems.push(`${file}:${i + 1}  ${match[0]}  →  use a token from styles/tokens.css`);
        }
      });
  }
}

if (problems.length) {
  console.error(`Hard-coded colours found:\n${problems.join("\n")}`);
  process.exit(1);
}
console.log("Tokens: no hard-coded colours.");

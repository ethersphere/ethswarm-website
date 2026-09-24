// Fails if a colour is hard-coded anywhere except styles/tokens.css, or if a page
// sets its own centred content width instead of using <Container>.
// Colours belong in the token file so a design change is a one-file edit, and one
// content column keeps every page aligned with the nav.
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";

const ROOTS = ["pages", "components", "lib", "hooks", "utils", "styles"];
const ALLOWED = new Set(["styles/tokens.css"]);
const EXTENSIONS = /\.(tsx?|jsx?|css)$/;
const COLOUR = /#[0-9a-fA-F]{3,8}\b|\b(?:rgba?|hsla?|oklch|oklab)\(/g;
const OWN_COLUMN = /\bmx-auto\b[^"'`]*\bmax-w-|\bmax-w-[^"'`]*\bmx-auto\b/g;
const WIDTH_COMPONENTS = new Set(["components/layout/Container.tsx", "components/layout/Frame.tsx"]);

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
        if (!WIDTH_COMPONENTS.has(file) && OWN_COLUMN.test(line)) {
          problems.push(`${file}:${i + 1}  centred max-width  →  use <Container> for the content column`);
        }
        OWN_COLUMN.lastIndex = 0;
      });
  }
}

if (problems.length) {
  console.error(`Design rule problems:\n${problems.join("\n")}`);
  process.exit(1);
}
console.log("Design rules: no hard-coded colours, one content column.");

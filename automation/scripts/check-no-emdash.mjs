// CI guard: fails the build if any em-dash or en-dash appears under src/.
//
// AEGIBIT hard rule (set by Rahul): the website must NEVER contain
// em-dashes or en-dashes. This runs in the Test workflow on every pull request and
// push, so a stray em-dash can never reach production again, whether it
// comes from a human edit, a paste, or an automation.
//
// The needles are built from their codepoints (U+2014, U+2013) so this
// guard file itself never contains a literal long dash.
import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(process.cwd());
const SRC = path.join(ROOT, "src");
const EXTS = new Set([".ts", ".tsx", ".mdx", ".md", ".js", ".jsx", ".css", ".json"]);
const EM = String.fromCodePoint(0x2014); // em-dash, never a literal in this file
const EN = String.fromCodePoint(0x2013); // en-dash, same rule
const offenders = [];

function walk(dir) {
  for (const name of fs.readdirSync(dir)) {
    const p = path.join(dir, name);
    const st = fs.statSync(p);
    if (st.isDirectory()) {
      walk(p);
    } else if (EXTS.has(path.extname(p))) {
      const lines = fs.readFileSync(p, "utf8").split("\n");
      lines.forEach((line, i) => {
        if (line.includes(EM) || line.includes(EN)) offenders.push(`${path.relative(ROOT, p)}:${i + 1}`);
      });
    }
  }
}

if (fs.existsSync(SRC)) walk(SRC);

if (offenders.length > 0) {
  console.error(`Found ${offenders.length} line(s) with an em-dash or en-dash. The website must never contain them:`);
  for (const o of offenders) console.error("  " + o);
  console.error("Replace each with a comma, colon, period, or hyphen as the grammar fits.");
  process.exit(1);
}

console.log("check-no-emdash: clean. No em-dashes or en-dashes found under src/.");

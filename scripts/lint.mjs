// Small house lint: whitespace, focused tests, debugger statements, console output in src, line length.
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const roots = ["src", "test", "e2e", "scripts"];
const files = [];
const walk = (d) => {
  for (const f of readdirSync(d)) {
    const p = join(d, f);
    if (statSync(p).isDirectory()) walk(p);
    else if (/\.(ts|mjs)$/.test(p)) files.push(p);
  }
};
roots.forEach(walk);

const problems = [];
for (const f of files) {
  readFileSync(f, "utf8").split("\n").forEach((line, i) => {
    const at = `${f}:${i + 1}`;
    if (/\s+$/.test(line)) problems.push(`${at} trailing whitespace`);
    if (line.length > 140) problems.push(`${at} line longer than 140`);
    if (/\b(it|describe|test)\.only\(/.test(line)) problems.push(`${at} focused test`);
    if (/^\s*debugger;?\s*$/.test(line)) problems.push(`${at} debugger statement`);
    if (f.startsWith("src") && /console\.log\(/.test(line)) problems.push(`${at} console.log in src`);
  });
}
if (problems.length) {
  console.error(problems.join("\n"));
  process.exit(1);
}
console.log(`lint ok: ${files.length} files`);

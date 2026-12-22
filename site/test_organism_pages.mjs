import assert from "node:assert/strict";
import { learnPage, scramble } from "./organism_pages.mjs";
import { PAGE115 } from "./page_learn.mjs";
const real = learnPage(PAGE115);
assert.ok(real.length > 0, "the organism's AUTOLING induces rules from the page");
// how often does a scrambled page give a rule as well anchored (same or higher confidence and support) as each real one?
const N = 300, beat = real.map(() => 0);
for (let t = 0; t < N; t++) { const s = learnPage(scramble(PAGE115, 1000 + t));
  real.forEach((r, i) => { if (s.some(x => x.confidence >= r.confidence && x.pairs.length >= r.pairs.length)) beat[i]++; }); }
real.forEach((r, i) => console.log(`lines ${r.lines.join(",")}: ${r.pairs.length} pairs | AUTOLING anchor ${r.anchor} conf ${r.confidence.toFixed(2)} ${r.status} | scrambled pages as strong: ${(beat[i] / N * 100).toFixed(0)}%`));
assert.deepEqual(learnPage(PAGE115), real, "replays exactly");
console.log("PASS organism pages: AUTOLING (full tool, unchanged) induced", real.length, "rules from page 115; chance comparison over", N, "scrambled pages; replay identical");

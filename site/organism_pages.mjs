// organism_pages.mjs — the pages as food for the organism's own Klein tools (vendor/pure-synthia, unchanged).
// Reader: page_learn.read (page relations by position). Analyzer: ATO (bond operator). Learner: the full AUTOLING tool's
// induceRule — given every pair that shows one change, it finds what those pairs share (anchor) and how strongly (confidence).
// The chance test: the same is done on scrambled pages; a rule counts only if the real page anchors it far more often.
import { createAllTools } from "./vendor/pure-synthia/automata/registry.js";
import { PAGE115, read, compare, patterns } from "./page_learn.mjs";
const tools = Object.values(createAllTools()), tool = id => tools.find(t => t.id === id);
// change written as letters, because AUTOLING's template turns digits into N
const changeWord = c => [0,1,2,3,4,5].map(i => (c >> i) & 1 ? "x" : "o").join("");
export function learnPage(page) {
  const auto = tool("autoling"), out = [];
  for (const [c, list] of patterns(read(page).map(compare))) {
    if (new Set(list.map(p => p.dim)).size < 2) continue;
    const examples = list.map(p => ({ input: { constraints: [`kind:${p.kind}`, `pos:${p.pos}`] }, output: changeWord(c) }));
    const r = auto.run({ operation: "induce", examples }).output.rule;
    out.push({ change: changeWord(c), lines: [0,1,2,3,4,5].filter(i => (c >> i) & 1).map(i => i + 1), pairs: list.map(p => `${p.a}->${p.b}`), anchor: r.anchor, confidence: r.confidence, status: r.status });
  }
  return out;
}
export function scramble(page, seed) {
  let s = seed >>> 0; const rnd = () => ((s = (s * 1103515245 + 12345) >>> 0) / 4294967296);
  const w = Object.values(page).flatMap(d => [...d.chain, ...d.natures]);
  for (let i = w.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [w[i], w[j]] = [w[j], w[i]]; }
  let k = 0; return Object.fromEntries(Object.entries(page).map(([dim, d]) => [dim, { chain: d.chain.map(() => w[k++]), natures: d.natures.map(() => w[k++]) }]));
}

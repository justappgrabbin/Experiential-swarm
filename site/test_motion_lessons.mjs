// The swarm learns motion first: Movement units are taught real physics paths through the organism's own loop
// (live, expect, gossip), then examined on new paths answered from what they learned only.
import { LivingSwarm } from "./living.js"
import { WordPool } from "./word_units.js"
import { teachRound, exam, rng, KINDS_OF_LESSON } from "./motion_lessons.js"
const S = new LivingSwarm(), P = new WordPool(), R = rng(2026)
for (let i = 0; i < 120; i++) { const u = S.add({ ...P.take("Movement").address, base: 1 }, "person"); u.x = (i % 12) / 12 + 0.04; u.y = Math.floor(i / 12) / 10 + 0.05 }
S.link()
const before = exam(S, rng(99))
const rounds = []; for (let k = 0; k < 12; k++) rounds.push(teachRound(S, R))
const after = exam(S, rng(99))
console.log("lessons by round (worked / learners, answered from culture, from a neighbour):")
console.log(rounds.map((r, i) => `  round ${i + 1}: ${r.worked}/${r.learners}, culture ${r.fromCulture}, instinct ${r.fromInstinct}`).join("\n"))
console.log("\nexam on paths never shown (mean distance off, per point):")
console.log("  path        answered  learned law   standing still")
for (const t of KINDS_OF_LESSON) { const a = after[t]; console.log(`  ${t.padEnd(10)}  ${String(a.answered).padStart(3)}/20   ${a.learnedError == null ? "   -   " : a.learnedError.toFixed(4).padStart(8)}     ${a.standStillError.toFixed(4)}`) }
const learnedAll = KINDS_OF_LESSON.every(t => after[t].answered > 0 && after[t].learnedError < after[t].standStillError / 5)
const nothingBefore = KINDS_OF_LESSON.every(t => before[t].answered === 0)
console.log(`\nbefore teaching: ${nothingBefore ? "knew nothing (no answers)" : "already had answers?"}`)
console.log(learnedAll && nothingBefore ? "PASS motion learned: every kind of path predicted at least 5x better than standing still, from culture alone" : "FAIL")
const held = {}; for (const u of S.units) for (const r of u.culture?.rules ?? []) if (r.rhs[0] === "next" && r.frequency > 0) { const k = r.rhs[1] + " → " + r.rhs[2]; held[k] = (held[k] ?? 0) + 1 }
console.log("\nlaws the units hold (kind → a,b for x then y; 'read' = read from each path), and how many units hold each:")
for (const [k, n] of Object.entries(held).sort((a, b) => b[1] - a[1]).slice(0, 8)) console.log("  " + k + "   × " + n)

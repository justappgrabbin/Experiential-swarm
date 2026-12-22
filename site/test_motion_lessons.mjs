// The swarm learns motion first: Movement units are taught real physics paths through the organism's own loop
// (live, expect, gossip), then examined on new paths answered from what they learned only.
import { LivingSwarm } from "./living.js"
import { WordPool } from "./word_units.js"
import { teachRound, exam, rng, KINDS_OF_LESSON } from "./motion_lessons.js"
const S = new LivingSwarm(), P = new WordPool(), R = rng(2026)
for (let i = 0; i < 120; i++) { const w = P.take("Movement"), u = S.add({ ...w.address, base: 1 }, "person"); u.word = w.word; u.x = (i % 12) / 12 + 0.04; u.y = Math.floor(i / 12) / 10 + 0.05 }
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
// words take their motion: move each word on a real path (a stand-in for the swarm's own motion), let it watch itself
import { track, ownMotion, lesson as mkLesson, rng as R2 } from "./motion_lessons.js"
const words = S.units.slice(0, 30); let k = 0
for (const u of words) { const path = mkLesson(["steady", "thrown", "circling"][k++ % 3], R2(k * 7 + 1)); for (let t = 0; t < 12; t++) { u.x = path[t][0]; u.y = path[t][1]; track(u) } }
const ms = words.map(u => ownMotion(S, u)), good = ms.filter(m => m?.ok).length
console.log(`\nwords watching their own motion: ${good}/${words.length} hold a law that predicts their own path better than standing still`)
console.log(words.slice(0, 6).map((u, i) => `  ${u.word ?? u.id}: kind ${ms[i].kind}, law ${ms[i].law} (${ms[i].from}), off ${ms[i].err.toFixed(4)} vs ${ms[i].still.toFixed(4)}`).join("\n"))
console.log(good === words.length ? "PASS words take their motion" : "FAIL words")

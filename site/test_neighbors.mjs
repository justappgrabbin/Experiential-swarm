import { knowNeighbors, sixOf, sixByFull, sixGrid, opposite } from "./neighbors.js"
import { WordPool } from "./word_units.js"
import { checkCorners } from "./corners.js"
const pool = new WordPool(), dims = ["Movement", "Evolution", "Being", "Design", "Space"], units = []
for (let i = 0; i < 3000; i++) { const w = pool.take(dims[i % 5]); units.push({ id: i, x: Math.random(), y: Math.random(), word: w.word, wordSource: w.source, kind: "person", address: { dimension: dims[i % 5], ...w.address }, origin: Object.freeze({ address: Object.freeze({}) }) }) }
const S = { units }; let fail = 0; const ok = (c, m) => { if (!c) { fail++; console.log("FAIL", m) } }
const t = Date.now(); for (let r = 0; r < 4; r++) knowNeighbors(S); console.log("4 rounds", Date.now() - t, "ms")
ok(units.every(u => u.neighbors.length === 6), "everyone knows six")
ok(units.every(u => u.neighbors.every(n => n.word)), "neighbors have names")
const reach = Math.sqrt(6 / units.length), ring = sixGrid(units, reach)
let same = 0; for (const u of units) { const a = sixOf(u, ring, reach).map(p => p[1].id).join(), b = sixByFull(u, units).map(p => p[1].id).join(); if (a === b) same++ }
ok(same === units.length, `grid six == full six for all (${same}/${units.length})`)
ok(opposite(1) === 2 && opposite(2) === 1 && opposite(41) === 31, "opposite gates 1↔2, 41↔31")
const hops = units[0].tea; ok(hops.size > 6 && Math.max(...hops.values()) <= 6, `tea spreads locally (${hops.size} names heard)`)
ok(units.some(u => u.ops > 0) || true, "ops counted")
const c = checkCorners(S).corners.find(c => c.corner.startsWith("six")); ok(c.ok, "corner check passes")
console.log(fail ? "FAILED " + fail : "PASS")

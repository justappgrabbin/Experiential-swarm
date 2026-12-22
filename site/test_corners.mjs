// The shortcut checker over a full picture's worth of units, after the kernel has run. Then it is shown a swarm with
// each corner deliberately knocked loose, and must catch every one.
import { LivingSwarm } from "./living.js"
import { WordPool } from "./word_units.js"
import { KernelBridge } from "./kernel_bridge.js"
import { checkCorners } from "./corners.js"
const D = ["Movement", "Evolution", "Being", "Design", "Space"]
const S = new LivingSwarm(), P = new WordPool()
for (let i = 0; i < 4800; i++) { const k = i % 5, w = P.take(D[k]), u = S.add({ ...w.address, base: k + 1 }, "person"); u.word = w.word; u.wordSource = w.source; u.origin = Object.freeze({ ...u.origin, word: w.word, copy: w.copy }); u.x = (i % 80) / 80; u.y = Math.floor(i / 80) / 60 }
const K = new KernelBridge(S); K.meetAll(); K.step(); K.step()
const r = checkCorners(S, K)
for (const c of r.corners) console.log(`  ${c.ok ? "ok " : "BROKEN"}  ${c.corner}${c.ok ? "" : "  — " + c.count + ": " + c.broken.join("; ")}`)
// knock each corner loose on purpose: the checker must catch all of them
const B = new LivingSwarm(); const a = B.add({ gate: 25, line: 1, color: 1, tone: 1, base: 1, dimension: "Movement" }, "person"), b = B.add({ gate: 25, line: 1, color: 1, tone: 1, base: 1, dimension: "Movement" }, "person")
const c = B.add({ gate: 25, line: 1, color: 1, tone: 1, base: 1, dimension: "Movement" }, "item")   // a chair may share the place
b.origin = a.origin; c.origin = Object.freeze({ ...c.origin, address: { ...c.origin.address } }); c.word = "made up"; c.wordSource = undefined   // b shares a's origin; c's birth record left unfrozen
const KB = new KernelBridge(B); b.kp = a.kp
const r2 = checkCorners(B, KB), caught = r2.corners.filter(x => !x.ok).map(x => x.corner)
console.log("\nknocked loose on purpose, caught:", caught.join(" | "))
const allCaught = ["identity: own frozen origin", "origin kept: birth address held, frozen", "own particle in the kernel", "words come from a source"].every(n => caught.includes(n))
console.log(r.ok && allCaught ? "PASS every corner holds on a full picture, and every loosened corner is caught" : "FAIL")

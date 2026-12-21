// Verified learning: only host-checked, enacted consequences change the formation; claims and failures change nothing; replay idempotent.
import assert from 'node:assert/strict'
import fs from 'node:fs'
import { compile } from '../src/01_core/core.mjs'
import { createFormation, current } from '../src/02_formation/formation.mjs'
import { run } from '../src/03_motion/motion.mjs'
import { createWorld, VerifiedLearning } from '../src/04_learning/learning.mjs'

const example = JSON.parse(fs.readFileSync(new URL('./example.json', import.meta.url)))
const truth = compile({ ...example, mode: 'ring' })                      // the hidden law of this world
const all = Array.from({ length: 64 }, (_, x) => [x, truth.run(x).output])
const shown = example.pairs, shownX = new Set(shown.map(p => p[0]))
const heldOut = all.filter(([x]) => !shownX.has(x))                       // 57 observations the swarm never sees

const units = [{ id: 'u-a', mask: 13 }, { id: 'u-c', mask: 0 }, { id: 'u-d', mask: 44 }]
const f = createFormation({ id: 'learner', units, relation: { ...example, pairs: [[0, 0]], mode: 'ring' } })
const before = current(f).relation
const world = createWorld({ heldOut })
const learn = new VerifiedLearning({ world, formation: f, namespace: 'primitive', evaluate: (a, o) => o.checked > 0 ? { gain: 1, relation: a.relation.raw, checked: o.checked } : null })
const swarm = world.actor('swarm')

// a claim alone teaches nothing
swarm.recall('I learned the law'); learn.reconcile(); assert.equal(learn.journal.size, 0); assert.deepEqual(current(f).relation, before)
// a wrong proposal (corrupted observations) resolves or not, but the host's record says not enacted → nothing adopted
swarm.attempt({ ...example, pairs: shown.map(([x, y]) => [x, y ^ 1]), mode: 'ring' }); learn.reconcile()
assert.equal(learn.journal.size, 0); assert.deepEqual(current(f).relation, before)
// the right proposal from only the 7 shown observations generalises to all 57 hidden ones → verified, adopted
swarm.attempt({ ...example, mode: 'ring' }); learn.reconcile(); learn.reconcile()
assert.equal(learn.journal.size, 1, 'replay is idempotent')
const consequence = world.evidence().findLast(e => e.kind === 'consequence')
assert.equal(consequence.enacted, true); assert.equal(consequence.checked, 57)
assert.deepEqual(current(f).relation.pairs, example.pairs, 'formation now runs the learned relationship')
// and what it learned is what it now shows and sounds: motion runs on the learned law
const tl = run(f, ['step'], { fps: 4 })
for (const u of units) assert.equal(f.events[tl.frames[1].event].masks[u.id], truth.run(f.events[tl.frames[0].event].masks[u.id]).output)
// an attempt credited to another agent cannot be claimed (agent must match)
assert.ok(world.evidence().filter(e => e.kind === 'consequence').every(c => world.evidence().find(a => a.id === c.attempt).agent === c.agent))

console.log('PASS learning: claim ignored; wrong proposal not enacted (host misses recorded) and not adopted; proposal from 7 shown observations verified on 57 hidden ones and adopted; replay idempotent; formation and motion run the learned law')

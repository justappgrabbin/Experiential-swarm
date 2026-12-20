// §16 acceptance on the motion layer: static scene, moving scene, identity across ticks, duration, sync, replay.
import assert from 'node:assert/strict'
import fs from 'node:fs'
import { compile } from '../src/01_core/core.mjs'
import { createFormation, changeRelation } from '../src/02_formation/formation.mjs'
import { run, timeline, frameDifference } from '../src/03_motion/motion.mjs'

const example = JSON.parse(fs.readFileSync(new URL('./example.json', import.meta.url)))
const A = { ...example, mode: 'ring' }
const units = [{ id: 'u-a', mask: 13 }, { id: 'u-b', mask: 13 }, { id: 'u-c', mask: 0 }, { id: 'u-d', mask: 44 }, { id: 'u-f', mask: 2 }]
const ids = units.map(u => u.id)

// 1. static scene: recorded holds only — every frame identical, zero flicker
const S = createFormation({ id: 'still', units, relation: A })
const still = run(S, Array(8).fill('hold'), { fps: 4 })
assert.equal(still.frames.length, 9)
for (let k = 1; k < still.frames.length; k++) assert.equal(frameDifference(still.frames[0], still.frames[k]), 0, 'static frames identical')

// 2. moving scene: steps — the picture changes, and (this relationship has period 2 for every mask) settles into a
//    two-frame alternation once every unit has reached its cycle. The lead-in is MEASURED from the relationship itself
//    (exhaustively over all 64 masks: at most 2 steps), not assumed
const M = createFormation({ id: 'moving', units, relation: A })
const moving = run(M, Array(8).fill('step'), { fps: 4 })
assert.ok(frameDifference(moving.frames[0], moving.frames[1]) > 0, 'the scene moves')
const toolA = compile(A), leadIn = v => { let x = v, n = 0; const seen = new Map(); while (!seen.has(x)) { seen.set(x, n++); x = toolA.run(x).output } return seen.get(x) }
const settle = Math.max(...units.map(u => leadIn(u.mask)))
assert.equal(Math.max(...Array.from({ length: 64 }, (_, v) => leadIn(v))), 2, 'every mask reaches its cycle within 2 steps')
for (let k = settle; k + 2 < moving.frames.length; k++) {
  assert.equal(frameDifference(moving.frames[k], moving.frames[k + 2]), 0, 'period 2 once settled')
  assert.ok(frameDifference(moving.frames[k], moving.frames[k + 1]) > 0, 'and it keeps moving')
}

// 3. identity: the same unit IDs, in the same order, in every frame and every tone
for (const fr of moving.frames) assert.deepEqual(fr.units, ids)
assert.ok(moving.audio.every(n => ids.includes(n.unit)))

// 4. duration and sync: duration = frames / fps; each tone sounds inside the frame of the event it came from
assert.equal(moving.report.duration, 9 / 4)
assert.equal(moving.report.toneCount, 9 * ids.length)
for (const n of moving.audio) { const fr = moving.frames[n.tick]; assert.equal(n.event, fr.event); assert.ok(n.t >= fr.t && n.t < fr.t + 1 / 4, 'tone inside its frame') }

// 5. a mixed plan: holds really hold, steps really step, in the order recorded
const X = createFormation({ id: 'mixed', units, relation: A })
const mixed = run(X, ['step', 'hold', 'hold', 'step'], { fps: 2 })
assert.equal(frameDifference(mixed.frames[1], mixed.frames[2]), 0); assert.equal(frameDifference(mixed.frames[2], mixed.frames[3]), 0)
assert.ok(frameDifference(mixed.frames[3], mixed.frames[4]) > 0)

// 6. replay: re-projecting the recorded clock gives the identical timeline (nothing recomputed differently)
const again = timeline(M, moving.frames.map(f => f.event), 4)
assert.deepEqual(again.frames.map(f => f.picture.gray), moving.frames.map(f => f.picture.gray))
assert.deepEqual(again.audio.map(n => [n.t, n.midi]), moving.audio.map(n => [n.t, n.midi]))

// 7. the relationship change carries through time: mid-run change → frames AND audio after it follow the new relationship
const Y = createFormation({ id: 'changes', units, relation: A })
const part1 = run(Y, ['step', 'step'], { fps: 4 })
const B = { ...A, pairs: example.pairs.map(([x, y]) => [x, y ^ 0b000110]), raw: '12.2.?.?.?.?.?.?.?.?.?' }
changeRelation(Y, B)                                            // throws if B does not resolve: no silent skip
const atChange = Y.events[part1.frames.at(-1).event].masks
const part2 = run(Y, ['step'], { fps: 4 })
const ref = run(createFormation({ id: 'ref', units: ids.map(id => ({ id, mask: atChange[id] })), relation: A }), ['step'], { fps: 4 })
assert.ok(frameDifference(part2.frames.at(-1), ref.frames.at(-1)) > 0, 'after the change the picture follows the new relationship, not the old')
assert.notDeepEqual(part2.audio.slice(-ids.length).map(n => n.midi), ref.audio.slice(-ids.length).map(n => n.midi), 'and so does the sound')

console.log('PASS motion §16: static scene 0 flicker over 9 frames; moving scene settles into its period-2 cycle after its measured 2-step lead-in; ids carried through every frame and tone; duration', moving.report.duration, 's; every tone inside its frame; holds and steps in recorded order; replay identical;', 'mid-run relationship change carried through picture and sound')
for (const fr of moving.frames.slice(0, 3)) console.log(`t=${fr.t}s`, fr.picture.text.split('\n').join(' | '))

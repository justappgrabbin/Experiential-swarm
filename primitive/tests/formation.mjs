// §20 first end-to-end acceptance, on the formation layer:
//  a formation whose changed relationship affects BOTH a visual target and a second modality (sound), with stable
//  identities, the changed event inspectable, replay/restore, and the smallest constituent disabled.
import assert from 'node:assert/strict'
import fs from 'node:fs'
import { compile } from '../src/01_core/core.mjs'
import { createFormation, step, changeRelation, restore, current, picture, sound, withoutStep } from '../src/02_formation/formation.mjs'

const example = JSON.parse(fs.readFileSync(new URL('./example.json', import.meta.url)))
const A = { ...example, mode: 'ring' }                         // the supplied seven observations (reverse → nuclear → flip 3)
assert.equal(compile(A).status, 'ready')

// a second relationship, learned the same way: same observations' inputs, the line-2 address (flip 2 instead of 3)
const toolA = compile(A), pairsB = example.pairs.map(([x]) => [x, toolA.run(x).output ^ 0b000110])   // outputs of A with lines 2 and 3 swapped back
const B = { schema: 'nsnf1', raw: '12.2.?.?.?.?.?.?.?.?.?', pairs: pairsB, peer: example.peer, mode: 'ring' }
const toolB = compile(B)
assert.equal(toolB.status, 'ready', 'second relationship resolves from its own observations')

// units: stable ids; two different units on the SAME mask (13) to prove identity is not the mask
const units = [{ id: 'u-a', mask: 13 }, { id: 'u-b', mask: 13 }, { id: 'u-c', mask: 0 }, { id: 'u-d', mask: 44 }, { id: 'u-e', mask: 63 }, { id: 'u-f', mask: 2 }]
const F = createFormation({ id: 'formation-1', units, relation: A })

// 1. one step with A: the supplied held-out result appears (13 → 26) and both same-mask units move identically but stay distinct
const s1 = step(F)
assert.equal(s1.masks['u-a'], 26); assert.equal(s1.masks['u-b'], 26)
assert.deepEqual(s1.order, units.map(u => u.id), 'identities and order retained')
const pic1 = picture(s1), snd1 = sound(s1)
assert.equal(pic1.event, s1.index); assert.ok(snd1.every(n => n.event === s1.index), 'both projections read the same event')

// 2. change the relationship ONCE, step again from the same masks (restore to before s1, so only the relationship differs)
restore(F, 0)
const rel = changeRelation(F, B), s2 = step(F)
assert.equal(rel.prior, 0, 'the change is an appended event pointing at the formed state')
const pic2 = picture(s2), snd2 = sound(s2)
const changedUnits = units.map(u => u.id).filter(id => s1.masks[id] !== s2.masks[id])
assert.ok(changedUnits.length > 0, 'the relationship change reaches the units')
assert.notDeepEqual(pic2.gray, pic1.gray, 'the PICTURE changed')
assert.notDeepEqual(snd2.map(n => n.midi), snd1.map(n => n.midi), 'the SOUND changed')
// shared computation: exactly the units whose mask changed are the ones whose picture cells and tone changed
for (const [k, id] of units.map(u => u.id).entries()) {
  const toneChanged = snd1[k].midi !== snd2[k].midi
  const cells = c => [0, 1, 2].flatMap(r => [c.gray[r * c.width + k * 3], c.gray[r * c.width + k * 3 + 1]])
  const cellChanged = JSON.stringify(cells(pic1)) !== JSON.stringify(cells(pic2))
  assert.equal(toneChanged, changedUnits.includes(id), 'tone change follows the mask change for ' + id)
  assert.equal(cellChanged, changedUnits.includes(id), 'picture change follows the mask change for ' + id)
}

// 3. projections cannot write back
assert.throws(() => { pic2.gray[0] = 0 }); assert.throws(() => { snd2[0].midi = 1 })

// 4. restore the earlier event and the projections come back exactly; the later events are still in history until branched
const back = restore(F, s1.index)
assert.deepEqual(picture(back).gray, pic1.gray); assert.deepEqual(sound(back).map(n => n.midi), snd1.map(n => n.midi))
assert.equal(F.events[s1.index].kind, 'step'); assert.ok(F.events.length === 4, 'restore and branching erase nothing')

// 5. smallest constituent disabled: each step of A's program is distinguishable in BOTH outputs for some unit
const steps = toolA.run(13).trace.map(t => t.name)
assert.deepEqual(steps, ['reverse', 'nuclear', 'flip'], 'A is reverse → nuclear → flip 3')
const reach = steps.map((_, k) => Array.from({ length: 64 }, (_, v) => v).filter(v => withoutStep(A, v, k) !== toolA.run(v).output).length)
assert.deepEqual(reach, [48, 62, 64], 'exhaustive over all 64 masks: reverse 48, nuclear 62, flip 64 — every step contributes')
for (let k = 0; k < steps.length; k++) {
  const differs = units.some(u => withoutStep(A, u.mask, k) !== toolA.run(u.mask).output)
  assert.ok(differs, `disabling ${steps[k]} changes at least one unit in the formation (its picture cell and its tone)`)
}

// 6. the event trail replays: stepping again from the restored formed state with A gives the same event content
restore(F, 0); const again = step(F)
assert.deepEqual(again.masks, s1.masks)

console.log('PASS formation §20: one relationship change → picture AND sound change together, unit by unit; stable ids (two units on mask 13); frozen projections; restore; each program step distinguishable; replay')
console.log(pic1.text); console.log('---'); console.log(pic2.text)
console.log('tones A:', snd1.map(n => n.midi).join(' '), '| tones B:', snd2.map(n => n.midi).join(' '))

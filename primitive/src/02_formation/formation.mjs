// formation.mjs — SPECIFICATION §14 (shared state and event lineage), §15/§16 projections, toward §20.
// One formation, one relationship. The relationship is a tool that core.compile() resolved from observations.
// Changing the relationship once is ONE event; the picture and the sound are both read from that same event, so
// they change together because they share the computation, not because they share a label.
//
// Contracts kept (SPECIFICATION + AGENTS.md):
//  - units have stable IDs independent of their masks (§2); two units on the same mask keep separate histories
//  - only core.mjs computes (compile / run / op); projections never write back (§14) — they are frozen read-outs
//  - every change is an appended event with a pointer to the prior event; restore() goes back without erasing (§14, §18)
//  - nothing is imported from vendor_, the registry or the lexicon directly (guard facade rule)
//
// MY CLOSEST UNDERSTANDING (owner's rule: never leave a blank; label it so a correction touches only this):
//  - picture: each unit's mask is drawn as Klein's 2x3 cell (boolean_picture.js layout): line 1 bottom-left, line 6 top-right,
//    solid line = dark (1). Units sit left to right in their stable order.
//  - sound: each unit sounds one tone per tick, in unit order, 0.25 s apart; pitch = MIDI 36 + mask (64 masks span 64
//    semitones, about five octaves), frequency by 12-tone equal temperament (f = 440·2^((m−69)/12)). A rest is never inferred.
//  - smallest constituent = one step of the compiled program; disabling it means folding the remaining steps with core.op.
import { compile, mask, binary, op } from '../01_core/core.mjs'
import { asciiImage } from '../01_core/sobel.js'

const TONE_BASE = 36, STEP_SECONDS = 0.25

export function createFormation({ id, units, relation }) {
  if (typeof id !== 'string' || !id) throw Error('Formation needs a stable id')
  const seen = new Set()
  for (const u of units) {
    if (typeof u.id !== 'string' || !u.id || seen.has(u.id)) throw Error('Each unit needs its own stable id')
    seen.add(u.id); mask(u.mask)
  }
  const f = { id, events: [], at: -1 }
  append(f, { kind: 'formed', relation, masks: Object.fromEntries(units.map(u => [u.id, u.mask])), order: units.map(u => u.id) })
  return f
}

function resolve(relation) {
  const tool = compile(relation)
  if (tool.status !== 'ready') throw Error('Relationship not resolved: ' + tool.status)
  return tool
}

function append(f, ev) {
  const prior = f.at >= 0 ? f.at : null
  // history only grows: a new event after a restore branches from there (its `prior`), later events stay in the record
  f.events.push(Object.freeze({ index: f.events.length, prior, ...ev }))
  f.at = f.events.length - 1
  return f.events[f.at]
}

export const current = f => f.events[f.at]

/** apply the formation's relationship once to every unit (Movement: one hop per tick) */
export function step(f) {
  const ev = current(f), tool = resolve(ev.relation), masks = {}, traces = {}
  for (const uid of ev.order) { const r = tool.run(ev.masks[uid]); masks[uid] = r.output; traces[uid] = r.trace.map(t => t.name + (t.arg != null ? ':' + t.arg : '')) }
  return append(f, { kind: 'step', relation: ev.relation, order: ev.order, masks, from: ev.index, traces })
}

/** a recorded hold: time passes, nothing moves (§1: "always in motion" includes a recorded hold) */
export function hold(f) {
  const ev = current(f)
  return append(f, { kind: 'hold', relation: ev.relation, order: ev.order, masks: { ...ev.masks }, from: ev.index })
}

/** change the relationship once (a new observation set); masks stay, the next step reads the new relationship */
export function changeRelation(f, relation) {
  resolve(relation)
  const ev = current(f)
  return append(f, { kind: 'relation', relation, order: ev.order, masks: { ...ev.masks } })
}

/** go back to an earlier event; nothing is ever erased (new events branch from here) */
export function restore(f, index) {
  if (!Number.isInteger(index) || index < 0 || index >= f.events.length) throw Error('No such event')
  f.at = index
  return current(f)
}

/** run one unit's value through the program with one step disabled (index into the trace order) */
export function withoutStep(relation, value, skip) {
  const steps = resolve(relation).run(mask(value)).trace
  if (!Number.isInteger(skip) || skip < 0 || skip >= steps.length) throw Error('No such step')
  return steps.reduce((v, s, i) => (i === skip ? v : op(s.name, v, s.arg)), mask(value))
}

/** PICTURE projection — read-only (see closest understanding above) */
export function picture(ev) {
  const W = ev.order.length * 3 - 1, H = 3, gray = new Float32Array(W * H).fill(1)
  ev.order.forEach((uid, k) => {
    const m = ev.masks[uid]
    for (let line = 1; line <= 6; line++) {
      const col = k * 3 + (line <= 3 ? 0 : 1), row = 2 - ((line - 1) % 3)
      gray[row * W + col] = (m >> (line - 1)) & 1 ? 0 : 1   // solid line = dark
    }
  })
  const img = asciiImage(gray, W, H)
  return Object.freeze({ event: ev.index, width: W, height: H, gray: Object.freeze(Array.from(gray)), text: img.text })
}

/** SOUND projection — read-only, timestamped events (§16: audio derived from timestamped events) */
export function sound(ev) {
  return Object.freeze(ev.order.map((uid, k) => {
    const midi = TONE_BASE + ev.masks[uid]
    return Object.freeze({ event: ev.index, unit: uid, t: +(k * STEP_SECONDS).toFixed(3), midi, hz: +(440 * 2 ** ((midi - 69) / 12)).toFixed(2), bits: binary(ev.masks[uid]) })
  }))
}

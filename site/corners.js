// corners.js — the shortcut checker (Celestial, Dec 22 2026: "when you take a shortcut, bring a shortcut checker so
// you still cover all the corners, otherwise the sheets come off the bed"). Every shortcut taken for speed must leave
// these true. Each check names the corner it guards and lists what broke it, so a broken corner is seen, not hidden.
//
//   identity    every unit has its own origin, frozen, never shared (never fold units together)
//   place       no two units of the SAME kind share a whole address (a person and the chair they sit on may share a
//               place; two people may not)
//   origin kept a unit's birth address is still held, frozen, in its origin. Its ADDRESS may change as it travels the
//               wheel (Lesson Two: "your address may change … your identity and origin must remain distinguishable");
//               what may never change is the record of where it was born.
//   own particle every unit in the kernel has its own particle, not one standing in for others
//   ties met    every live tie in the kernel is between units that have actually met
//   source      every word a unit carries came from a source (book line, gate, page) or its place, never made up
import { sixOf, sixByFull, sixGrid } from "./neighbors.js"
const ADDRESS_KEYS = ["dimension", "gate", "line", "color", "tone", "base", "degree", "minute", "second", "arc", "zodiac", "house", "page", "spot"]   // page/spot: a word placed on a page, not the wheel
const keyOf = a => ADDRESS_KEYS.map(k => a?.[k] ?? "").join(".")

export function checkCorners(S, K = null) {
  const units = S.units.filter(u => !u.broken), out = []
  const corner = (name, broken) => out.push({ corner: name, ok: broken.length === 0, broken: broken.slice(0, 5), count: broken.length })

  const origins = new Map(); const noOrigin = [], shared = []
  for (const u of units) { if (!u.origin || !Object.isFrozen(u.origin)) { noOrigin.push(u.id); continue }
    if (origins.has(u.origin)) shared.push(`${origins.get(u.origin)} & ${u.id}`); else origins.set(u.origin, u.id) }
  corner("identity: own frozen origin", [...noOrigin.map(id => `unit ${id} has no frozen origin`), ...shared.map(p => `units ${p} share one origin`)])

  const byPlace = new Map(), samePlace = []
  for (const u of units) { const k = u.kind + "|" + keyOf(u.address); if (byPlace.has(k)) samePlace.push(`units ${byPlace.get(k)} & ${u.id} (${u.kind}) at ${keyOf(u.address)}`); else byPlace.set(k, u.id) }
  corner("place: no two of the same kind at one address", samePlace)

  const lost = units.filter(u => !u.origin?.address || !Object.isFrozen(u.origin.address))
  corner("origin kept: birth address held, frozen", lost.map(u => `unit ${u.id} has lost the record of where it was born`))

  if (K) {
    const seen = new Map(), folded = []
    for (const u of units) { if (!u.kp) continue; if (seen.has(u.kp)) folded.push(`units ${seen.get(u.kp)} & ${u.id} share a particle`); else seen.set(u.kp, u.id) }
    corner("own particle in the kernel", folded)
    const unmet = []
    if (K.field?.canMeet) for (const e of K.field.edges.values()) if (e.alive && !K.field.canMeet(e.from, e.to)) unmet.push(`tie ${e.from}–${e.to} without meeting`)
    corner("ties only between units that met", unmet)
  }

  const noSource = units.filter(u => u.word && !["lines", "gates", "page115", "place"].includes(u.wordSource))
  corner("words come from a source", noSource.map(u => `unit ${u.id} "${u.word}" has no source`))
  // six neighbors: the grid shortcut must find exactly the six the full measure finds (neighbors.js)
  const wrongSix = []
  if (units.length > 7) { const reach = Math.max(0.005, Math.sqrt(6 / units.length)), ring = sixGrid(units, reach)
    for (let i = 0; i < 25; i++) { const u = units[(i * 7919) % units.length]
      const a = sixOf(u, ring, reach).map(p => p[0]), b = sixByFull(u, units).map(p => p[0])
      if (a.length !== b.length || a.some((d, j) => Math.abs(d - b[j]) > 1e-12)) wrongSix.push(`unit ${u.id}: grid six differ from full six`) } }
  corner("six neighbors: grid matches full measure", wrongSix)
  return { ok: out.every(c => c.ok), corners: out }
}

// neighbors.js — every unit knows who it is with (Celestial, Dec 22 2026: "keep it local … if everybody knows six people
// then everybody can talk to those six people and everybody will get the tea"; "birds of a feather flock together …
// they need to know who they're fucking with"; "when those six people are ops then you get dissonance").
//
//   six      each unit's six nearest live units, by distance, with their names (word), gate, line and dimension
//   kin      how many of the six share its dimension (birds of a feather)
//   ops      neighbors whose gate sits opposite its gate on the wheel (32 gates round, 180°) — the opposite seat
//   dissonance  ops / six
//   tea      gossip: each round a unit hears the names its six heard last round, one hop further; kept to what is near
//            (hops ≤ 6), so the news spreads through locals only, never by a unit reading the whole swarm
//
// SHORTCUT (asked of none, so it is guarded): neighbors are found through a grid, not by measuring every unit against
// every unit. corners.js checks a sample against the full measure and says if any six differ.
import { WHEEL } from "./address.js"

const IDX = new Map(WHEEL.map((g, i) => [g, i]))
export const opposite = g => IDX.has(g) ? WHEEL[(IDX.get(g) + 32) % 64] : null
const K = 6, HOPS = 6

export function sixGrid(units, reach) {
  const cells = new Map(), at = v => Math.floor(v / reach), key = (a, b) => a * 100003 + b
  for (const u of units) { const k = key(at(u.x), at(u.y)); (cells.get(k) ?? cells.set(k, []).get(k)).push(u) }
  return (u, ring) => { const cx = at(u.x), cy = at(u.y), out = []
    for (let dx = -ring; dx <= ring; dx++) for (let dy = -ring; dy <= ring; dy++) {
      if (Math.max(Math.abs(dx), Math.abs(dy)) !== ring) continue
      const c = cells.get(key(cx + dx, cy + dy)); if (c) for (const o of c) out.push(o) }
    return out }
}

/** the six nearest live units to u, exact: rings widen until no unit outside can be nearer than the sixth */
export function sixOf(u, ring, reach) {
  const found = []
  for (let r = 0; r < 64; r++) {
    for (const o of ring(u, r)) if (o !== u) found.push([Math.hypot(o.x - u.x, o.y - u.y), o])
    found.sort((a, b) => a[0] - b[0])
    if (found.length >= K && found[K - 1][0] <= r * reach) break      // anything in ring r+1 is at least r·reach away
  }
  return found.slice(0, K)
}

/** the full measure, every unit against every unit — used only by the checker */
export function sixByFull(u, units) {
  return units.filter(o => o !== u).map(o => [Math.hypot(o.x - u.x, o.y - u.y), o]).sort((a, b) => a[0] - b[0]).slice(0, K)
}

export function knowNeighbors(S) {
  const live = S.units.filter(u => !u.broken); if (live.length < 2) return
  const reach = Math.max(0.005, Math.sqrt(K / live.length))            // about six units per cell
  const ring = sixGrid(live, reach)
  for (const u of live) {
    const six = sixOf(u, ring, reach), g = u.address?.gate, opp = opposite(g)
    u.neighbors = six.map(([d, o]) => ({ id: o.id, word: o.word ?? null, gate: o.address?.gate ?? null, line: o.address?.line ?? null,
      dimension: o.address?.dimension ?? null, d }))
    u.kin = u.neighbors.filter(n => n.dimension && n.dimension === u.address?.dimension).length
    u.ops = u.neighbors.filter(n => opp != null && n.gate === opp).length
    u.dissonance = u.neighbors.length ? u.ops / u.neighbors.length : 0
  }
  // tea: one hop of gossip per call, from what the six heard last round
  const before = new Map(live.map(u => [u.id, u.tea ?? new Map()]))
  for (const u of live) {
    const tea = new Map(); if (u.word) tea.set(u.word, 0)
    for (const n of u.neighbors) for (const [w, h] of before.get(n.id) ?? []) if (h + 1 <= HOPS && !(tea.get(w) <= h + 1)) tea.set(w, h + 1)
    u.tea = tea
  }
}

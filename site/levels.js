// levels.js — zoom levels for the swarm (Celestial, Dec 21 2026: "you can only see them when you zoom in").
// When the swarm is larger than a job was built for, the job reads it one level up: nearby units are grouped into a
// square cell and the cell acts as ONE unit (the way six lines act as one hexagram). The job's result for the cell
// goes back to every member. Zoomed in (few units) nothing is grouped and every unit runs as itself.
//
// A cell as one unit, my closest understanding (may not be 100% correct):
//   position   the middle of its members
//   bits       for each bit of a hexagram, the line most members hold (majority, one bit at a time, ties stay as
//              the first member's line) — mask math, no averaging of gate numbers
//   members    kept, so the result can be handed back down
//
// The cell size is the smallest square grid that brings the swarm down to at most `max` units.

const majorityMask = masks => {
  let out = 0
  for (let b = 0; b < 6; b++) { let ones = 0; for (const m of masks) ones += (m >> b) & 1
    const half = masks.length / 2, bit = ones > half ? 1 : ones < half ? 0 : (masks[0] >> b) & 1
    out |= bit << b }
  return out
}

/** rows: objects with x, y and any 6-bit mask fields named in `maskKeys`. Returns { level, cells, of } where cells are
 *  the grouped rows (same shape) and of[i] is the cell index of row i. level 0 = every row is its own cell. */
export function groupByLevel(rows, max = 400, maskKeys = []) {
  if (rows.length <= max) return { level: 0, cells: rows, of: rows.map((_, i) => i), members: rows.map((_, i) => [i]) }
  const xs = rows.map(r => r.x), ys = rows.map(r => r.y)
  const x0 = Math.min(...xs), y0 = Math.min(...ys), w = (Math.max(...xs) - x0) || 1, h = (Math.max(...ys) - y0) || 1
  for (let n = 2; ; n++) {
    const key = r => Math.min(n - 1, Math.floor((r.x - x0) / w * n)) * n + Math.min(n - 1, Math.floor((r.y - y0) / h * n))
    const map = new Map(); rows.forEach((r, i) => { const k = key(r); if (!map.has(k)) map.set(k, []); map.get(k).push(i) })
    if (map.size > max) {   // one step too far: use the grid just before
      const m = n - 1, key2 = r => Math.min(m - 1, Math.floor((r.x - x0) / w * m)) * m + Math.min(m - 1, Math.floor((r.y - y0) / h * m))
      const map2 = new Map(); rows.forEach((r, i) => { const k = key2(r); if (!map2.has(k)) map2.set(k, []); map2.get(k).push(i) })
      return build(rows, [...map2.values()], maskKeys, m)
    }
    if (n > 4096) return build(rows, [...map.values()], maskKeys, n)
  }
}

function build(rows, groups, maskKeys, n) {
  const of = new Array(rows.length), cells = groups.map((idx, c) => {
    for (const i of idx) of[i] = c
    const cell = { x: idx.reduce((a, i) => a + rows[i].x, 0) / idx.length, y: idx.reduce((a, i) => a + rows[i].y, 0) / idx.length, size: idx.length }
    for (const k of maskKeys) cell[k] = majorityMask(idx.map(i => rows[i][k]))
    return cell })
  return { level: n, cells, of, members: groups }
}

/** neighbours within r, found through a grid (same answer as testing every pair) */
export function adjacencyNear(units, r) {
  const cells = new Map(), key = (cx, cy) => cx * 100003 + cy, at = v => Math.floor(v / r)
  units.forEach((u, i) => { const k = key(at(u.x), at(u.y)); if (!cells.has(k)) cells.set(k, []); cells.get(k).push(i) })
  return units.map((u, i) => { const s = new Set(), cx = at(u.x), cy = at(u.y)
    for (let dx = -1; dx <= 1; dx++) for (let dy = -1; dy <= 1; dy++) for (const j of cells.get(key(cx + dx, cy + dy)) ?? [])
      if (j !== i && Math.hypot(units[j].x - u.x, units[j].y - u.y) <= r) s.add(j)
    return s })
}

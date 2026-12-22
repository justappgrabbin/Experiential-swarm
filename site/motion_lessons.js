// motion_lessons.js — the swarm learns motion first (Celestial, Dec 22 2026: "teach it through math and trajectory",
// "motion first, the words"). The words come after, once the units know how things move.
//
// LESSONS   real paths, generated from the physics equations (never drawn by hand): steady speed, speeding up, a throw
//           under gravity, circling, a damped spring. Each lesson is positions over time, with its own random numbers
//           (start, speed, pull, radius, stiffness) so no two lessons are the same.
// TRYING    a unit is shown the first few points of a path and has to say where it goes next. With nothing learned it
//           finds a law itself: the smallest rule of motion that fits what it saw, x(t+1) = a·x(t) + b·x(t−1) + c,
//           one per direction (x and y). Steady speed, a constant push, a swing and a circle are all this one rule with
//           different a, b, c — the unit is never told which kind of path it is looking at.
// CHECKING  it then predicts the rest of the path, point by point from its own guesses, and compares with what really
//           happened. Close enough = the law worked.
// LIVING    what happened goes into the unit's own culture through the organism's loop (klein_local.live): the path's
//           measured kind → the law, worked or not. The kind is measured, never named: the first difference order that
//           holds still (position, speed, push), or none — "d1", "d2", "turn".
// SHARING   the organism's own gossip passes the strongest laws to bonded neighbours. A unit that already holds a law
//           for a kind uses it straight away (culture, else instinct from a neighbour) instead of finding it again.
import { live, expect, gossip, grow } from "./klein_local.js"

// ---- lessons: the physics ----------------------------------------------------------------------------------------
export function rng(seed) { let s = seed >>> 0 || 1; return () => (s = (s * 16807) % 2147483647) / 2147483647 }
export const KINDS_OF_LESSON = ["steady", "speeding", "thrown", "circling", "spring"]   // only the teacher knows these
export function lesson(type, r, n = 26) {
  const P = [], x0 = r() * 2 - 1, y0 = r() * 2 - 1, vx = (r() - 0.5) * 0.2, vy = (r() - 0.5) * 0.2
  for (let t = 0; t < n; t++) {
    if (type === "steady") P.push([x0 + vx * t, y0 + vy * t])
    if (type === "speeding") { const ax = (r.ax ??= (r() - 0.5) * 0.02), ay = (r.ay ??= (r() - 0.5) * 0.02); P.push([x0 + vx * t + 0.5 * ax * t * t, y0 + vy * t + 0.5 * ay * t * t]) }
    if (type === "thrown") { const g = (r.g ??= 0.004 + r() * 0.006); P.push([x0 + vx * t, y0 + vy * t - 0.5 * g * t * t]) }
    if (type === "circling") { const R = (r.R ??= 0.2 + r() * 0.5), w = (r.w ??= 0.15 + r() * 0.3), p = (r.p ??= r() * 6.283); P.push([x0 + R * Math.cos(w * t + p), y0 + R * Math.sin(w * t + p)]) }
    if (type === "spring") { const A = (r.A ??= 0.3 + r() * 0.5), w = (r.w ??= 0.2 + r() * 0.4), k = (r.k ??= r() * 0.05); P.push([x0 + A * Math.exp(-k * t) * Math.cos(w * t), y0 + 0.5 * A * Math.exp(-k * t) * Math.sin(w * t)]) }
  }
  return P
}
/** a lesson from the curriculum, with fresh numbers */
export function drawLesson(r) { const type = KINDS_OF_LESSON[Math.floor(r() * KINDS_OF_LESSON.length)]; const rr = rng(Math.floor(r() * 2 ** 31)); return { type, path: lesson(type, rr) } }

// ---- measuring a path's kind (no names) ---------------------------------------------------------------------------
const diff = a => a.slice(1).map((v, i) => v - a[i])
const still = (a, tol) => a.every(v => Math.abs(v - a[0]) <= tol)
export function kindOf(seen) {
  const tol = 1e-6, xs = seen.map(p => p[0]), ys = seen.map(p => p[1])
  const d1x = diff(xs), d1y = diff(ys), d2x = diff(d1x), d2y = diff(d1y)
  if (still(d1x, tol) && still(d1y, tol)) return "d1"
  if (still(d2x, tol) && still(d2y, tol)) return "d2"
  return "turn"
}

// ---- finding a law: least squares for x(t+1) = a x(t) + b x(t−1) + c ----------------------------------------------
function solve3(M, v) {   // Gaussian elimination, 3×3
  const A = M.map((r, i) => [...r, v[i]])
  for (let c = 0; c < 3; c++) { let p = c; for (let r = c + 1; r < 3; r++) if (Math.abs(A[r][c]) > Math.abs(A[p][c])) p = r
    ;[A[c], A[p]] = [A[p], A[c]]; if (Math.abs(A[c][c]) < 1e-12) return null
    for (let r = 0; r < 3; r++) if (r !== c) { const f = A[r][c] / A[c][c]; for (let k = c; k < 4; k++) A[r][k] -= f * A[c][k] } }
  return [A[0][3] / A[0][0], A[1][3] / A[1][1], A[2][3] / A[2][2]]
}
export function fitAxis(xs) {
  // normal equations, with a tiny ridge so exactly-fitting paths (steady speed) still solve
  const S = [[0, 0, 0], [0, 0, 0], [0, 0, 0]], v = [0, 0, 0]
  for (let t = 1; t < xs.length - 1; t++) { const row = [xs[t], xs[t - 1], 1], y = xs[t + 1]
    for (let i = 0; i < 3; i++) { v[i] += row[i] * y; for (let j = 0; j < 3; j++) S[i][j] += row[i] * row[j] } }
  for (let i = 0; i < 3; i++) S[i][i] += 1e-9
  return solve3(S, v) ?? [2, -1, 0]
}
/** the law found from one path: a and b per direction (c, the push, belongs to that one path) */
export function findLaw(seen) { return { x: fitAxis(seen.map(p => p[0])), y: fitAxis(seen.map(p => p[1])) } }

// What a unit keeps is not one path's numbers but what held STILL across the paths of a kind it has lived: each of the
// four numbers (a and b for x and y) is either fixed (the same, within 0.01, over its last 3+ paths of that kind) or
// "read" (it changed, so it must be read from each new path). Steady speed and a constant push keep a = 2, b = −1;
// a circle keeps b = −1 and reads a (how fast it turns). The push c is always read from the path.
const HOLD = 0.01, NEED = 3
export function abstractLaw(found) {   // found: [[ax, bx, ay, by], ...] for one kind
  if (found.length < NEED) return null
  const last = found.slice(-6)
  return [0, 1, 2, 3].map(i => { const vs = last.map(f => f[i]), m = vs.reduce((a, v) => a + v, 0) / vs.length
    return vs.every(v => Math.abs(v - m) <= HOLD) ? m.toFixed(3) : "read" }).join(",")
}
export const lawKey = law => [law.x[0], law.x[1], law.y[0], law.y[1]].map(v => v.toFixed(3)).join(",")
/** fit one direction with some numbers fixed: only the "read" ones (and the push) come from the path */
function fitWith(xs, fa, fb) {
  if (fa !== null && fb !== null) { let s = 0, n = 0; for (let t = 1; t < xs.length - 1; t++) { s += xs[t + 1] - fa * xs[t] - fb * xs[t - 1]; n++ } return [fa, fb, n ? s / n : 0] }
  if (fa === null && fb === null) return fitAxis(xs)
  // one free coefficient k on column z, fixed one f on column w: x+ − f·w = k·z + c
  let Szz = 0, Sz = 0, n = 0, Szy = 0, Sy = 0
  for (let t = 1; t < xs.length - 1; t++) { const z = fa === null ? xs[t] : xs[t - 1], w = fa === null ? xs[t - 1] : xs[t], f = fa === null ? fb : fa, y = xs[t + 1] - f * w
    Szz += z * z; Sz += z; Szy += z * y; Sy += y; n++ }
  const det = Szz * n - Sz * Sz, k = Math.abs(det) < 1e-12 ? (fa === null ? 2 : -1) : (Szy * n - Sz * Sy) / det, c = (Sy - k * Sz) / Math.max(1, n)
  return fa === null ? [k, fb, c] : [fa, k, c]
}
export function lawFromKey(key, seen) {
  const v = key.split(",").map(t => t === "read" ? null : Number(t))
  return { x: fitWith(seen.map(p => p[0]), v[0], v[1]), y: fitWith(seen.map(p => p[1]), v[2], v[3]) }
}
/** run a law forward from what was seen */
export function roll(law, seen, steps) {
  const out = [], P = seen.slice(-2).map(p => p.slice())
  for (let k = 0; k < steps; k++) { const [p1, p0] = [P[P.length - 1], P[P.length - 2]]
    const nx = law.x[0] * p1[0] + law.x[1] * p0[0] + law.x[2], ny = law.y[0] * p1[1] + law.y[1] * p0[1] + law.y[2]
    P.push([nx, ny]); out.push([nx, ny]) }
  return out
}
export const errorOf = (pred, truth) => pred.reduce((s, p, i) => s + Math.hypot(p[0] - truth[i][0], p[1] - truth[i][1]), 0) / pred.length
/** knowing nothing: the thing stays where it was last seen */
export const standStill = (seen, steps) => Array.from({ length: steps }, () => seen[seen.length - 1].slice())

// ---- one lesson for one unit, through the organism's loop -----------------------------------------------------------
export const SEEN = 6, TOL = 0.02
export function teachOne(swarm, u, item) {
  const seen = item.path.slice(0, SEEN), rest = item.path.slice(SEEN), kind = kindOf(seen)
  const known = expect(swarm, u, "next", kind)
  let law, from
  if (known) { law = lawFromKey(known.result, seen); from = known.from } else { law = findLaw(seen); from = "found" }
  const err = errorOf(roll(law, seen, rest.length), rest), ok = err < TOL
  // the unit also finds this path's own law, and remembers its numbers by kind (that is what it abstracts from)
  const own = findLaw(seen), ownOk = errorOf(roll(own, seen, rest.length), rest) < TOL
  u.motion ??= {}; if (ownOk) (u.motion[kind] ??= []).push([own.x[0], own.x[1], own.y[0], own.y[1]])
  if (known) live(u, "next", kind, known.result, ok)                           // the law it used: worked or not
  const kept = abstractLaw(u.motion[kind] ?? [])
  if (kept && kept !== known?.result) live(u, "next", kind, kept, ownOk)       // what has held still so far
  return { kind, from, err, ok }
}

/** a round: every unit of the dimension gets a lesson, then the organism gossips once */
export function teachRound(swarm, r, { dimension = "Movement", units = null, max = 0 } = {}) {
  grow(swarm)
  let learners = (units ?? swarm.units).filter(u => !u.broken && u.particle && (!dimension || u.address?.dimension === dimension))
  if (max && learners.length > max) learners = Array.from({ length: max }, () => learners[Math.floor(r() * learners.length)])   // a big swarm: some units each round
  const out = learners.map(u => teachOne(swarm, u, drawLesson(r)))
  gossip(swarm, 1)
  return { learners: learners.length, worked: out.filter(o => o.ok).length, fromCulture: out.filter(o => o.from === "culture").length, fromInstinct: out.filter(o => o.from === "instinct").length }
}

/** the exam: new paths never shown, answered from culture or instinct only (nothing found on the spot) */
export function exam(swarm, r, { dimension = "Movement", perType = 20 } = {}) {
  grow(swarm)
  const learners = swarm.units.filter(u => !u.broken && u.particle && (!dimension || u.address?.dimension === dimension))
  const res = {}
  for (const type of KINDS_OF_LESSON) {
    let learned = 0, baseline = 0, answered = 0
    for (let i = 0; i < perType; i++) {
      const u = learners[i % learners.length], path = lesson(type, rng(Math.floor(r() * 2 ** 31)))
      const seen = path.slice(0, SEEN), rest = path.slice(SEEN), known = expect(swarm, u, "next", kindOf(seen))
      baseline += errorOf(standStill(seen, rest.length), rest)
      if (known) { answered++; learned += errorOf(roll(lawFromKey(known.result, seen), seen, rest.length), rest) }
    }
    res[type] = { answered, learnedError: answered ? learned / answered : null, standStillError: baseline / perType }
  }
  return res
}

// ---- the words take their motion ------------------------------------------------------------------------------------
// After the lessons, each word unit watches ITSELF: its own last positions in the swarm are a path like any lesson.
// Its motion is the law (from its own culture, else a neighbour's, else found) that best predicts where it goes next,
// checked on its own next steps. Nothing is assigned by what the word means: the word's motion is what it does.
export const TRACK = 10
export function track(u) { (u.motionTrail ??= []).push([u.x, u.y]); if (u.motionTrail.length > TRACK + 6) u.motionTrail.shift() }
export function ownMotion(swarm, u) {
  if (!u.motionTrail || u.motionTrail.length < TRACK) return null
  const path = u.motionTrail.slice(-TRACK), seen = path.slice(0, SEEN), rest = path.slice(SEEN), kind = kindOf(seen)
  const known = expect(swarm, u, "next", kind), law = known ? lawFromKey(known.result, seen) : findLaw(seen)
  const err = errorOf(roll(law, seen, rest.length), rest), still = errorOf(standStill(seen, rest.length), rest)
  const ok = err <= still   // its law has to do at least as well as assuming it stays put
  live(u, "self", kind, known ? known.result : lawKey(law), ok)
  return (u.ownMotion = { kind, law: known ? known.result : lawKey(law), from: known ? known.from : "found", err, still, ok })
}

// physics_color.js — a unit's colour comes from the unit, never from the photo (Celestial, Dec 22 2026; write-up §6).
//
//   hue    = frequency. Colour and tone together fill the 12 places of the circle of fifths, each colour opposite its
//            tone (the duality). Colour c (1–6) sits on fifths place 2(c−1); tone t (1–6) sits opposite its own place,
//            2(t−1)+6. The triangle's two shades are the colour and its tone (closest understanding, write-up §9).
//            Hues follow the coloured circle of fifths the user sent: C yellow, G yellow-green, D green, A teal,
//            E blue, B lavender, F♯ violet, D♭ pink, A♭ rose, E♭ red-orange, B♭ orange, F gold.
//   light  = aperture. Movement opens the area; light through it goes with the square of how wide the unit swings
//            (wave energy ∝ amplitude²). Amplitude is the spread of the unit's own recent path (motionTrail).
//   dark   = dissonance. Units out of step with their six cancel (destructive interference): light × (1 − dissonance).
// Nothing here reads a pixel.

export const FIFTHS = ["C", "G", "D", "A", "E", "B", "F♯", "D♭", "A♭", "E♭", "B♭", "F"]
export const hueOfPlace = p => (60 + 30 * (((p % 12) + 12) % 12)) % 360
export const colorPlace = c => 2 * (((c ?? 1) - 1) % 6)
export const tonePlace = t => (2 * (((t ?? 1) - 1) % 6) + 6) % 12

/** spread of a unit's own recent path, in the swarm's 0..1 space */
export function amplitude(u) {
  const T = u.motionTrail; if (!T || T.length < 3) return 0
  let mx = 0, my = 0; for (const [x, y] of T) { mx += x; my += y } mx /= T.length; my /= T.length
  let s = 0; for (const [x, y] of T) s += (x - mx) ** 2 + (y - my) ** 2
  return Math.sqrt(s / T.length)
}

/** light through the opening: amplitude² against the swarm's own typical amplitude (so it scales with the swarm) */
export function lightOf(u, ref) {
  const a = amplitude(u), r = Math.max(1e-6, ref)
  const opened = Math.min(1, (a / r) ** 2)                 // energy ∝ amplitude²
  return opened * (1 - (u.dissonance ?? 0))                // out-of-step neighbours cancel
}

/** typical amplitude of the live swarm this frame (median) */
export function typicalAmplitude(units) {
  const a = []; for (const u of units) { const v = amplitude(u); if (v > 0) a.push(v) }
  if (!a.length) return 1e-3; a.sort((p, q) => p - q); return a[a.length >> 1]
}

/** the two shades of a unit's triangle: [colour shade, tone shade] as css hsl strings */
export function shadesOf(u, ref) {
  const L = lightOf(u, ref), ad = u.address ?? {}
  const lit = 12 + 58 * L
  return [`hsl(${hueOfPlace(colorPlace(ad.color))} 80% ${lit}%)`, `hsl(${hueOfPlace(tonePlace(ad.tone))} 70% ${lit * 0.85}%)`]
}

// ── the particle itself: each unit is drawn as its own hexagram's 8×8 Walsh pattern (the tile set the user sent).
// Upper trigram picks the row pattern, lower trigram the column pattern; a cell is +1 where row×col agree, −1 where
// they differ (natural Hadamard order: (−1)^popcount(i&j)). +1 cells take the colour shade, −1 cells the tone shade.
// Gate → binary from the King Wen ↔ Fu Xi table (line 1 = bit 0), already in the repo.
import { KING_WEN_TO_FUXI_DECIMAL } from "./engines/unified-execution-spine/src/pure-synthia/merged/kingwen.js"
const pc = n => { let c = 0; while (n) { c += n & 1; n >>= 1 } return c }
export const walshCell = (row, col, y, x) => ((pc(row & y) + pc(col & x)) & 1) ? -1 : 1
export function maskOfGate(g) { return KING_WEN_TO_FUXI_DECIMAL[g] ?? 0 }
const TILES = new Map()
/** an 8×8 canvas of the gate's pattern in the unit's two shades, cached by gate, colour, tone and light step */
export function tileOf(u, ref) {
  const ad = u.address ?? {}, mask = maskOfGate(ad.gate), Lq = Math.round(lightOf(u, ref) * 7)
  const key = `${mask}|${ad.color}|${ad.tone}|${Lq}`; let t = TILES.get(key); if (t) return t
  const lit = 12 + 58 * Lq / 7, up = mask >> 3, lo = mask & 7
  t = (typeof OffscreenCanvas !== "undefined") ? new OffscreenCanvas(8, 8) : Object.assign(document.createElement("canvas"), { width: 8, height: 8 })
  const g = t.getContext("2d"), A = `hsl(${hueOfPlace(colorPlace(ad.color))} 80% ${lit}%)`, B = `hsl(${hueOfPlace(tonePlace(ad.tone))} 70% ${lit * 0.85}%)`
  for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) { g.fillStyle = walshCell(up, lo, y, x) > 0 ? A : B; g.fillRect(x, y, 1, 1) }
  TILES.set(key, t); return t
}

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

// word_units.js — the words are the swarm (Celestial, Dec 21 2026, repeated). Every word from the book is one unit
// carrying its own address. No random addresses: a unit's gate, line and degree come from where the book puts its word.
//
//   line words    Black Book pp.33-40: gate g, line l, the line's name. Degree, minute, second from its place on the
//                 wheel (gate 25 starts at Pisces 28°15'; 5°37'30" a gate, 56'15" a line).
//   gate words    the gate's own name, at its line 1 place.
//   page words    Black Book p.115: each dimension's chain, natures and renamed title, carrying that dimension.
//
// Dimension of a line or gate word: the page puts no dimension on it. My closest understanding (may not be 100%
// correct): every dimension holds all of them, so such a word takes the dimension of the layer it settles in. Page
// words keep their own dimension and settle first in their own layer.
import { GATES, START, PAGE115 } from "./word_units_data.js"

const MISSING = "page not sent"
const GATE_SPAN = 360 / 64, LINE_SPAN = GATE_SPAN / 6

function place(gateIndex, line) {
  const ecl = (START + gateIndex * GATE_SPAN + (line - 1) * LINE_SPAN) % 360
  const inSign = ecl % 30, degree = Math.floor(inSign), m = (inSign - degree) * 60, minute = Math.floor(m)
  return { zodiac: Math.floor(ecl / 30) + 1, degree, minute, second: Math.round((m - minute) * 60) % 60 }
}

export function wordUnits() {
  const out = []
  GATES.forEach(([gate, gateName, lines], gi) => {
    out.push({ word: gateName, source: "gates", address: { gate, line: 1, ...place(gi, 1) } })
    lines.forEach((name, li) => {
      if (name === MISSING) return
      out.push({ word: name, source: "lines", address: { gate, line: li + 1, ...place(gi, li + 1) } })
    })
  })
  // page words have no gate on the page; their lines come from their own letters (mask math: each letter's code, last
  // six bits, XOR'd together, line 1 = lowest bit), the same mask the page learner uses. Without lines a unit is not a
  // particle and cannot learn.
  const lines = w => { const m = [...w.toLowerCase().replace(/[^a-z]/g, "")].reduce((v, c) => v ^ (c.charCodeAt(0) & 63), 0); return Array.from({ length: 6 }, (_, i) => (m >> i) & 1) }
  for (const [dimension, d] of Object.entries(PAGE115)) {
    out.push({ word: d.renamed, source: "page115", address: { dimension, line: 1, lines: lines(d.renamed) } })
    d.chain.forEach((w, i) => out.push({ word: w, source: "page115", address: { dimension, line: i + 1, lines: lines(w) } }))
    d.natures.forEach((w, i) => out.push({ word: w, source: "page115", address: { dimension, line: i + 2, lines: lines(w) } }))
  }
  return out
}

// Hands out words for one layer: its own page words first, then gate and line words in book order. When every word
// is placed and the picture still needs units, a word is placed again (same word, same address, like a letter used
// twice in a sentence); its copy number is kept.
export class WordPool {
  constructor(words = wordUnits()) { this.words = words; this.used = new Map() }
  take(dimension) {
    const order = [...this.words.filter(w => w.address.dimension === dimension), ...this.words.filter(w => !w.address.dimension)]
    let best = null, bestN = Infinity
    for (const w of order) { const n = this.used.get(w) ?? 0; if (n < bestN) { best = w; bestN = n; if (n === 0) break } }
    this.used.set(best, bestN + 1)
    return { word: best.word, source: best.source, copy: bestN, address: { ...best.address, dimension } }
  }
}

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
    // their place is on the page: page 115, their dimension's row, and their spot in it (the title, chain links 1-6
    // from the bottom, natures 1-5 beside them). `line` is kept as before for the code that reads it.
    out.push({ word: d.renamed, source: "page115", address: { dimension, line: 1, lines: lines(d.renamed), page: 115, spot: "title" } })
    d.chain.forEach((w, i) => out.push({ word: w, source: "page115", address: { dimension, line: i + 1, lines: lines(w), page: 115, spot: "chain " + (i + 1) } }))
    d.natures.forEach((w, i) => out.push({ word: w, source: "page115", address: { dimension, line: i + 2, lines: lines(w), page: 115, spot: "nature " + (i + 1) } }))
  }
  return out
}

// Hands out units for one layer. Every unit gets its OWN place on the wheel, so no two units share an address.
//   1. the layer's own page words first (they have no gate on the page; their lines come from their letters)
//   2. then places on the wheel, down to the base: 64 gates × 6 lines × 6 colors × 6 tones × 5 bases = 69,120 places.
//      A layer of dimension d takes the places whose base belongs to d (Base 1..5 = Movement, Evolution, Being, Design,
//      Space — address.js, Ra's Colors book p.40), so each layer has 13,824 places of its own. The whole address
//      (gate, line, color, tone, base, degree, minute, second, arc, zodiac) is read from the place by address.js's own
//      addressOf, at the middle of that base's slice of the wheel. The unit's word is its line's name in the book
//      (the gate's name where that line's page is not sent yet).
//   Places are taken in a spread order (stepping 7919 at a time through the 13,824, a step that shares no factor with
//   it), so a picture's units cover the whole wheel instead of crowding one gate. Past 13,824 units in one layer the
//   places run out at base level; then a place is used a second time at the next arc-second further on (still a
//   different address).
import { addressOf, WHEEL, WHEEL_START, DIMENSIONS } from "./address.js"
const BASE_OF = Object.fromEntries(DIMENSIONS.map(d => [d.name, d.base]))
const CELLS = 64 * 6 * 6 * 6, STEP = 7919
const lineWord = new Map(); for (const [gate, gateName, lines] of GATES) lines.forEach((n, i) => lineWord.set(gate + ":" + (i + 1), n === MISSING ? gateName : n))
export function placeAddress(dimension, cell, round = 0) {
  const base = BASE_OF[dimension] ?? 1, gi = Math.floor(cell / 216), r = cell % 216
  const line = Math.floor(r / 36) + 1, color = Math.floor((r % 36) / 6) + 1, tone = (r % 6) + 1
  // offset inside the gate, in fractions of the gate: line, color, tone, base slices, then the middle of the base slice
  const f = ((line - 1) * 180 + (color - 1) * 30 + (tone - 1) * 5 + (base - 1) + 0.5) / 1080
  const lon = WHEEL_START + gi * 5.625 + f * 5.625 + round / 3600
  const a = addressOf(0, lon); delete a.planetary; delete a.side
  return { word: lineWord.get(a.gate + ":" + a.line), address: a }
}
export class WordPool {
  constructor(words = wordUnits()) { this.words = words; this.used = new Set(); this.next = {} }
  take(dimension) {
    const page = this.words.find(w => w.address.dimension === dimension && !this.used.has(w))
    if (page) { this.used.add(page); return { word: page.word, source: page.source, copy: 0, address: { ...page.address, dimension } } }
    const n = this.next[dimension] = (this.next[dimension] ?? -1) + 1, cell = (n * STEP) % CELLS, round = Math.floor(n / CELLS)
    const p = placeAddress(dimension, cell, round)
    return { word: p.word, source: "place", copy: round, address: p.address }
  }
}

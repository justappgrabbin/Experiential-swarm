// diseminer_sparse.js — the user's DISEMINER (1968 paper, fixed version) with the same closure computed by walking
// only links that exist. Speed only: diseminer-engine.js and diseminer-engine.fixed.js are untouched.
//
// Why: the original computeClosure runs Warshall over every stem triple and fills a full stem × stem grid, so a world
// of a few thousand names takes billions of steps and tens of millions of cells (the live page froze reading MESSY).
// Here the steps are the same, in the same order (k, then i, then j, in stem order), but i only runs over stems that
// reach k and j only over stems k reaches. The merged matrix M = T* + T*×I (+ single intransitive links, as the fixed
// version adds) keeps only entries above 0; everything that reads M already ignores 0 entries.
import { DISEMINERFixed } from "./vendor/klein-js/diseminer-engine.fixed.js"

export class DISEMINERSparse extends DISEMINERFixed {
  computeClosure() {
    const stems = Array.from(this.stemDictionary.keys()), pos = new Map(stems.map((s, i) => [s, i]))
    const tStar = new Map(), col = new Map()          // col.get(k) = stems i with tStar[i][k] > 0
    const mark = (i, j) => { let c = col.get(j); if (!c) col.set(j, c = new Set()); c.add(i) }
    for (const [i, row] of this.transitiveMatrix) { tStar.set(i, new Map(row)); for (const [j, w] of row) if (w) mark(i, j) }
    const byPos = a => a.sort((x, y) => (pos.get(x) ?? Infinity) - (pos.get(y) ?? Infinity))
    for (const k of stems) {
      const rowK = tStar.get(k); if (!rowK) continue
      for (const i of byPos([...(col.get(k) ?? [])].filter(i => pos.has(i)))) {
        const rowI = tStar.get(i), ik = rowI?.get(k); if (!ik) continue
        // row k changes during this loop only when i is k itself; then read it live in stem order, as the original does
        const js = i === k ? stems : byPos([...rowK.keys()].filter(j => pos.has(j)))
        for (const j of js) {
          const kj = rowK.get(j); if (!kj) continue
          const next = Math.max(rowI.get(j) || 0, rowI.get(k) * kj)
          rowI.set(j, next); if (next) mark(i, j)
        }
      }
    }
    this.mergedMatrix = new Map()
    for (const i of stems) {
      const row = new Map(), ti = tStar.get(i)
      if (ti) for (const [j, w] of ti) if (w > 0 && pos.has(j)) row.set(j, w)
      if (ti) for (const [k, tw] of ti) { if (!tw) continue; const ir = this.intransitiveMatrix.get(k); if (!ir) continue
        for (const [j, iw] of ir) { if (!pos.has(j)) continue; const v = tw * iw; if (v > (row.get(j) || 0)) row.set(j, v) } }
      this.mergedMatrix.set(i, row)
    }
    this.transitiveMatrix = tStar
    // the fixed version's addition (formula (1)): every single intransitive link is in M too
    for (const [i, row] of this.intransitiveMatrix) {
      if (!this.mergedMatrix.has(i)) this.mergedMatrix.set(i, new Map())
      const m = this.mergedMatrix.get(i)
      for (const [j, w] of row) m.set(j, Math.max(m.get(j) || 0, w))
    }
  }
}

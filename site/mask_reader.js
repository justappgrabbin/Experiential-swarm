// mask_reader.js — reads what is said by its masks: position and relation through the bit operations, not word meaning.
// Uses what the swarm already has, unchanged: dimensions.js relationsIn (each dimension reads masks through its own order
// and link: Movement King Wen LEADS TO, Evolution Mawangdui NEAR, Being Fuxi CONTAINS, Design EXPRESSES, Space WHO),
// calculator.js changed (which lines flip between two masks), kingwen.js (mask <-> gate).
// All five dimensions read every time; the context (the swarm's own leading dimension) decides which reading leads.
//
// My closest understanding (may not be 100% correct), labelled so a correction touches only these lines:
//   * a letter's mask is the low six bits of its character code (BHANTUGH ties ASCII to the six lines; letters sit above
//     63, so their low six bits are taken);
//   * a word's mask is the XOR of its letters' masks (the parity of all its lines, the ATO way of folding bits);
//   * primitivity follows Puder & Parzanchevski (JAMS 2015): substitute random permutations of n points for each distinct
//     symbol, compose along the word, count fixed points; a primitive word averages exactly 1, anything else more
//     (Theorem 1.8). Here it is estimated by sampling, so it is reported as an estimate.
import { relationsIn, DIM_NAMES, orderFor, positionIn } from "./dimensions.js";
import { changed } from "./calculator.js";
import { kingWenFromMask } from "./kingwen.js";

export const letterMask = ch => ch.charCodeAt(0) & 63;
export const wordMask = w => [...w].reduce((m, ch) => m ^ letterMask(ch), 0);

// ---- Puder & Parzanchevski: average fixed points of the word map on S_n ----
function randPerm(n, rnd) { const p = [...Array(n).keys()]; for (let i = n - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [p[i], p[j]] = [p[j], p[i]]; } return p; }
function rng(seed) { let s = seed >>> 0 || 1; return () => ((s = Math.imul(s ^ (s >>> 15), 0x2c1b3c6d) + 0x9e3779b9 >>> 0) / 2 ** 32); }
export function fixedPoints(symbols, n = Math.max(2, Math.min(6, symbols.length)), samples = 3000, seed = 7) {
  const rnd = rng(seed), distinct = [...new Set(symbols)]; let total = 0;
  for (let s = 0; s < samples; s++) {
    const perm = new Map(distinct.map(d => [d, randPerm(n, rnd)]));
    for (let x = 0; x < n; x++) { let y = x; for (const sym of symbols) y = perm.get(sym)[y]; if (y === x) total++; }
  }
  return total / samples;
}
export const primitive = (symbols, opts) => { const e = fixedPoints(symbols, opts?.n, opts?.samples, opts?.seed); return { expectedFixed: +e.toFixed(2), primitive: Math.abs(e - 1) < 0.15 }; };

export function readMasks(text, leader = "Movement") {
  const words = (text.toLowerCase().match(/[^\P{L}]+/gu) ?? []);
  if (!words.length) return null;
  const masks = words.map(wordMask);
  const steps = masks.slice(1).map((m, i) => ({ from: words[i], to: words[i + 1], lines: changed(masks[i], m) }));
  const byDim = {};
  for (const dim of DIM_NAMES) {
    const rel = relationsIn(dim, masks, leader), order = orderFor(dim, leader);
    byDim[dim] = { order, link: rel[0]?.link ?? null, weight: +rel.reduce((s, r) => s + r.weight, 0).toFixed(3),
      relations: rel.map(r => ({ from: words[r.from], to: words[r.to], weight: +r.weight.toFixed(3) })),
      positions: order ? masks.map(m => positionIn(order, m)) : null };
  }
  return { words, masks, gates: masks.map(m => kingWenFromMask(m)), steps, byDim, lead: leader, reading: byDim[leader],
    wordsPrimitive: words.map(w => ({ word: w, ...primitive([...w].map(letterMask)) })),
    sentencePrimitive: primitive(masks) };
}

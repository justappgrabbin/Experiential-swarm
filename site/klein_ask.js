// klein_ask.js — puts the Klein Reflection port (klein_review.js) on the page's tell bar.
// When something told to Synthia has a word she can't place, she asks who / what / where / when / why and keeps
// the answer as experience. Runs beside the tell bar's own handling; it never blocks it.
//
// One addition beyond the Python original (my closest understanding of "learn from what comes in", may not be 100%):
// a word the person gives a role to joins the lexicon, and a sentence whose words are all known becomes a seen
// example, so the next probe reads more. The original keeps a fixed vocabulary; that path is unchanged in klein_review.js.
import { Review, Probe, labels, samples, words, names, localStore, DIMENSION_OF } from "./klein_review.js";
import { VOWEL, layersOf } from "./transition.js";
import { kingWenFromMask } from "./kingwen.js";
import { readMasks, wordMask } from "./mask_reader.js";

// ---- contextual equivalence (Zhou, Quantum Relational Emergence, eq. 2: r ≃ s iff every admissible closing context
// gives them the same value), in mask terms. A closing context is the sentence with a hole: the masks of every other
// word, in place. Its value is whether that closed sentence has been met (1) or not (0). An unknown word is asked about as a
// known word (one way: it stands where the known word stands; never the reverse) when, in EVERY context the unknown has appeared in, the same known word has been met in the hole.
// My closest understanding (may not be 100% correct): "met" = in the swarm's sample or seen sentences, compared by mask.
const CTX_KEY = "synthia-klein-contexts";
const loadCtx = () => { try { return JSON.parse(localStorage.getItem(CTX_KEY) ?? "{}"); } catch { return {}; } };
const saveCtx = c => { try { localStorage.setItem(CTX_KEY, JSON.stringify(c)); } catch {} };
const holeOf = (ws, i) => ws.map((w, j) => j === i ? "*" : wordMask(w)).join(",");
export function equivalents(target, ws, met) {
  const ctx = loadCtx(), mine = new Set(ctx[target] ?? []);
  ws.forEach((w, i) => { if (w === target) mine.add(holeOf(ws, i)); });
  ctx[target] = [...mine]; saveCtx(ctx);
  let common = null;
  for (const hole of mine) {
    const fill = new Set();
    for (const s of met) { const m = words(s); if (m.length !== hole.split(",").length) continue;
      m.forEach((w, i) => { if (w !== target && holeOf(m, i) === hole) fill.add(w); }); }
    common = common === null ? fill : new Set([...common].filter(w => fill.has(w)));
  }
  return { contexts: mine.size, same: [...(common ?? [])] };
}

// ---- the equation of what was said: position and relation, not word meaning ----
// Each word's W role comes from its POSITION (the clause frames it sits in), known word or not. The role gives the
// dimension (Klein files, Colors book p.40: who Space, what Evolution, where Movement, when Being, why Design), the
// dimension gives its vowel (transition.js: I Movement, A Evolution, E Being, U Design, O Space) and its primitive, one
// of the four 2-bit packs (transition.js, SI_XIANG: 00 Space, 10 Movement, 01 Design, 11 Evolution).
// My closest understanding (may not be 100% correct): Being has no pack of its own ("every other center = Being, the
// vehicle"), so a "when" word is the carrier the equation runs on, written E with no bits; and when three packs stand in
// a row they are read as one hexagram, bottom first (lines 1-2, 3-4, 5-6, as transition.js reads a gate), which names
// the gate whose qualities the situation carries.
const PACK_OF = { Space: "00", Movement: "10", Design: "01", Evolution: "11" };
// Frame: the dimension the swarm is reading from right now (S.leader, which the swarm sets itself every step from its
// units; nobody specifies it). Where Being sits depends on the frame (user, Dec 19: "in the chains for Design and
// Evolution, Being is degree minute second, and that's context dependent on the dimension").
// My closest understanding (may not be 100% correct): the two 5W keys in the sources are the two frame positions, not a
// conflict. In the Design and Evolution frames Being is the time placements, so WHEN is Being (Klein files, Colors p.40:
// where Movement, when Being). In the other frames WHERE is Being (Spacetime key, spec-locked-dimensional-relations.mjs:
// where Being, when Movement). Who, what and why stay the same in both.
const BEING_IS_WHEN = new Set(["Design", "Evolution"]);
export function keyFor(frame) {
  return BEING_IS_WHEN.has(frame) ? DIMENSION_OF : { ...DIMENSION_OF, where: "Being", when: "Movement" };
}
export function equationOf(probe, ws, target = null, targetRole = null, frame = "Design") {
  const KEY = keyFor(frame);
  const slots = [];
  for (const w of ws) {
    let role = w === target ? targetRole : (probe.lex.label(w, ws).split(":")[0]);
    if (!(role in KEY)) continue;                                // function words and unplaced words carry no slot
    const dim = KEY[role].replace(" (derived)", "");
    slots.push({ word: w, role, dim, vowel: VOWEL[dim], pack: PACK_OF[dim] ?? null });
  }
  const run = []; for (const x of slots) if (!run.length || run.at(-1).role !== x.role) run.push(x);   // repeats collapse (frame)
  const packs = run.map(x => x.pack).filter(Boolean), gates = [];
  for (let i = 0; i + 3 <= packs.length; i += 3) { const bits = packs.slice(i, i + 3).join("");
    const mask = [...bits].reduce((m, b, k) => m | (b === "1" ? 1 << k : 0), 0), gate = kingWenFromMask(mask);
    gates.push({ gate, bits, ...layersOf(gate) }); }
  return { frame, slots: run, roles: run.map(x => x.role).join("·"), vowels: run.map(x => x.vowel).join(""),
    primitives: run.map(x => x.pack ?? "E").join(" "), dimensions: run.map(x => x.dim).join("·"), gates };
}

const SEEN_KEY = "synthia-klein-seen";
function loadSeen() { try { return JSON.parse(localStorage.getItem(SEEN_KEY) ?? "[]"); } catch { return []; } }
function saveSeen(a) { try { localStorage.setItem(SEEN_KEY, JSON.stringify(a)); } catch {} }

export function learnedRoles(store, user = "me") {
  const lex = {};   // rows are in id order, so the last role given for a word is the one kept; "no" removes it
  for (const r of store.load()) if (r.user === user) { const [, word] = JSON.parse(r.context); if (r.role) lex[word] = r.role; else delete lex[word]; }
  return lex;
}
// The target is always held out of the lexicon (as in the original), so a learned word is still reviewed:
// recalled meanings ask for confirmation, and new contexts count support and counterexamples.
export function grownProbe(store, user = "me", target = null) {
  const lex = { ...labels, ...learnedRoles(store, user) }; if (target) delete lex[target];
  const known = s => words(s).every(w => Object.hasOwn(lex, w));
  const ex = [...samples, ...loadSeen().filter(known)];
  try { return new Probe(lex, ex); } catch { const base = { ...labels }; if (target) delete base[target]; return new Probe(base, samples); }
}

export function kleinAsk(text, host, onLearn = () => {}, store = localStore(), onEquation = () => {}, frameOf = () => "Design", onMasks = () => {}) {
  const frame = frameOf() || "Design", ws = words(text); if (!ws.length) return null;
  const LINK = new Set(["and", "but"]);   // the probe's clause linkers: they join clauses, they are never a slot
  const learned = learnedRoles(store), unknown = ws.filter(w => !LINK.has(w) && !Object.hasOwn(labels, w) && !Object.hasOwn(learned, w));
  const reviewable = ws.filter(w => !LINK.has(w) && Object.hasOwn(learned, w) && !Object.hasOwn(labels, w));
  if (!unknown.length) { const seen = loadSeen(); if (!seen.includes(text)) { seen.push(text); saveSeen(seen); } }
  const target = unknown[0] ?? reviewable[0];
  host.innerHTML = "";
  // the masks read first: position and relation by the bit operations, every dimension, led by the swarm's own frame
  const mr = readMasks(text, frame), maskLine = document.createElement("div"); maskLine.style.cssText = "font-size:12px;color:#ffd38a";
  if (mr) { const top = [...mr.reading.relations].sort((a, b) => b.weight - a.weight).slice(0, 3).map(r => `${r.from}→${r.to}`).join(", ");
    maskLine.textContent = `masks (${frame}, ${mr.reading.order ?? "sees all"} ${mr.reading.link ?? ""}): gates ${mr.gates.join(" ")} · lines changed ${mr.steps.map(x => x.lines.join("")||"–").join(" | ")}` +
      (top ? ` · ${top}` : "") + ` · fixed points ${mr.sentencePrimitive.expectedFixed}${mr.sentencePrimitive.primitive ? " (primitive)" : ""}`;
    onMasks(mr); }
  host.append(maskLine);
  const eqLine = document.createElement("div"); eqLine.style.cssText = "font-size:12px;color:#a9efda";
  const showEq = (eq, note = "") => { eqLine.textContent = eq.slots.length ? `equation${note} (from ${eq.frame}): ${eq.roles} → ${eq.vowels} → ${eq.primitives}` +
      (eq.gates.length ? ` → gate ${eq.gates.map(g => g.gate + " " + g.glyph).join(", ")}` : "") : ""; onEquation(eq); };
  if (!target) { const probe = grownProbe(store); showEq(equationOf(probe, ws, null, null, frame)); host.append(eqLine); return null; }
  const probe = grownProbe(store, "me", target), rv = new Review(store, "me", probe);
  // before asking: is it the same as something already met, in every context it has been in?
  const met = [...samples, ...loadSeen()], eqv = equivalents(target, ws, met), known = { ...labels, ...learnedRoles(store) };
  const sameRoles = [...new Set(eqv.same.map(w => known[w]).filter(r => r in names))];
  if (eqv.same.length && sameRoles.length === 1) {
    // one way only: the unknown stands where the known word stands; the reverse is never assumed. It still asks.
    const role = sameRoles[0];
    showEq(equationOf(probe, ws, target, role, frame), " (if it is as the context suggests)");
    const q = document.createElement("div"); q.style.cssText = "margin:4px 0;color:#e8e3ff";
    q.textContent = `In every context I've met “${target}” in (${eqv.contexts}), it stands where “${eqv.same.join("”, “")}” stands. Does it mean ${names[role]} here, the way “${eqv.same[0]}” does?`;
    const row = document.createElement("div"); row.style.cssText = "display:flex;gap:4px;flex-wrap:wrap;margin-top:4px";
    const answer = a => { let r; try { r = rv.read(ws.join(" "), target); } catch { return; }
      const chosen = a === "yes" ? role : a;
      if (chosen !== "skip") try { rv.teach(r, chosen); } catch (e) { q.textContent = e.message; return; }
      q.textContent = a === "skip" ? "ok, left it" : a === "no" ? `withdrawn — “${target}” is still open` : `learned: “${target}” → ${names[chosen]} (you confirmed)`;
      row.remove(); onLearn({ word: target, answer: a, role: a === "no" || a === "skip" ? null : chosen, sentence: text, by: "person", standsWhere: eqv.same }); };
    for (const a of ["yes", "no", "who", "what", "where", "when", "why", "skip"]) { const b = document.createElement("button"); b.textContent = a; b.onclick = () => answer(a); row.appendChild(b); }
    host.append(eqLine, q, row);
    return { status: "ask-context", role, same: eqv.same };
  }
  let r; try { r = rv.read(ws.join(" "), target); } catch { showEq(equationOf(probe, ws, null, null, frame), ` (“${target}” not placed yet)`); host.append(eqLine); return null; }
  // the equation is read before the meaning is known: the target's role comes from its position alone
  const posRole = r.role ?? r.guess ?? (r.evidence.position[1].length === 1 ? r.evidence.position[1][0] : null);
  showEq(equationOf(probe, ws, target, posRole, frame), posRole ? "" : ` (“${target}” not placed yet)`);
  const q = document.createElement("div"); q.textContent = r.message; q.style.cssText = "margin:4px 0;color:#e8e3ff";
  const meta = document.createElement("div"); meta.textContent = `similar cases: ${r.support} supported, ${r.counterexamples} contradicted`; meta.style.cssText = "font-size:11px;color:#8a8aa0";
  const row = document.createElement("div"); row.style.cssText = "display:flex;gap:4px;flex-wrap:wrap;margin-top:4px";
  const answer = a => { try { rv.teach(r, a); } catch (e) { meta.textContent = e.message; return; }
    const role = a === "yes" ? (r.role ?? r.guess) : (a in names ? a : null);
    q.textContent = a === "skip" ? "ok, left it" : a === "no" ? `withdrawn — “${target}” is still open` : `learned: “${target}” → ${names[role]}`;
    meta.textContent = ""; row.remove(); if (role) showEq(equationOf(probe, ws, target, role, frame));
    onLearn({ word: target, answer: a, role, sentence: text }); };
  const opts = (r.guess && !r.counterexamples && r.message.startsWith("I think")) || r.role ? ["yes"] : [];
  for (const a of [...opts, "no", "who", "what", "where", "when", "why", "skip"]) {
    const b = document.createElement("button"); b.textContent = a; b.onclick = () => answer(a); row.appendChild(b); }
  host.append(eqLine, q, meta, row);
  return r;
}

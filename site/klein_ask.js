// klein_ask.js — puts the Klein Reflection port (klein_review.js) on the page's tell bar.
// When something told to Synthia has a word she can't place, she asks who / what / where / when / why and keeps
// the answer as experience. Runs beside the tell bar's own handling; it never blocks it.
//
// One addition beyond the Python original (my closest understanding of "learn from what comes in", may not be 100%):
// a word the person gives a role to joins the lexicon, and a sentence whose words are all known becomes a seen
// example, so the next probe reads more. The original keeps a fixed vocabulary; that path is unchanged in klein_review.js.
import { Review, Probe, labels, samples, words, names, localStore } from "./klein_review.js";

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

export function kleinAsk(text, host, onLearn = () => {}, store = localStore()) {
  const ws = words(text); if (!ws.length) return null;
  const learned = learnedRoles(store), unknown = ws.filter(w => !Object.hasOwn(labels, w) && !Object.hasOwn(learned, w));
  const reviewable = ws.filter(w => Object.hasOwn(learned, w) && !Object.hasOwn(labels, w));
  if (!unknown.length) { const seen = loadSeen(); if (!seen.includes(text)) { seen.push(text); saveSeen(seen); } }
  const target = unknown[0] ?? reviewable[0]; if (!target) return null;
  const probe = grownProbe(store, "me", target), rv = new Review(store, "me", probe);
  let r; try { r = rv.read(ws.join(" "), target); } catch { return null; }
  host.innerHTML = "";
  const q = document.createElement("div"); q.textContent = r.message; q.style.cssText = "margin:4px 0;color:#e8e3ff";
  const meta = document.createElement("div"); meta.textContent = `similar cases: ${r.support} supported, ${r.counterexamples} contradicted`; meta.style.cssText = "font-size:11px;color:#8a8aa0";
  const row = document.createElement("div"); row.style.cssText = "display:flex;gap:4px;flex-wrap:wrap;margin-top:4px";
  const answer = a => { try { rv.teach(r, a); } catch (e) { meta.textContent = e.message; return; }
    host.textContent = a === "skip" ? "ok, left it" : a === "no" ? `withdrawn — “${target}” is still open` : `learned: “${target}” → ${a === "yes" ? names[r.guess] : names[a]}`;
    onLearn({ word: target, answer: a, role: a === "yes" ? r.guess : (a in names ? a : null), sentence: text }); };
  const opts = (r.guess && !r.counterexamples && r.message.startsWith("I think")) || r.role ? ["yes"] : [];
  for (const a of [...opts, "no", "who", "what", "where", "when", "why", "skip"]) {
    const b = document.createElement("button"); b.textContent = a; b.onclick = () => answer(a); row.appendChild(b); }
  host.append(q, meta, row);
  return r;
}

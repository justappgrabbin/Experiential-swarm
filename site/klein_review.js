// klein_review.js — faithful JavaScript port of releases/2026-12-19/klein (reflect.py + primitive_probe.py + the
// Lexicon and FiveWInformant parts of autoling_5w.py). Same behaviour: guess a role for an unfamiliar word from seen
// clause frames, ask who/what/where/when/why, and keep the person's answers as experience.
// Only change: the SQLite table becomes a row array in a store (browser localStorage by default, memory in Node).
// Python originals are unchanged and stay in the repository.

// ---- autoling_5w.py (used parts) ----
export const DIMENSION_OF = { who: "Space (derived)", what: "Evolution", where: "Movement", when: "Being", why: "Design" };

export class Lexicon {
  constructor(table, plural_marker = "S") {
    this.t = {}; for (const [k, v] of Object.entries(table)) this.t[k.toUpperCase()] = v;
    this.plural_marker = plural_marker.toUpperCase();
  }
  has(word) { return Object.hasOwn(this.t, word.toUpperCase()); }
  label(word, sentence) {
    let lab = this.has(word) ? this.t[word.toUpperCase()] : "?";
    if (lab.endsWith(":any")) {
      const plural = sentence.map(w => w.toUpperCase()).includes(this.plural_marker);
      lab = lab.split(":")[0] + (plural ? ":pl" : ":sg");
    }
    return lab;
  }
  frame(sentence) {
    const out = [];
    for (const lab of sentence.map(w => this.label(w, sentence))) if (!out.length || out.at(-1) !== lab) out.push(lab);
    return out;
  }
  reading(sentence) { return sentence.map(w => [w, this.label(w, sentence).split(":")[0]]); }
}

export class FiveWInformant {
  constructor(lex, linkers = []) { this.lex = lex; this.linkers = new Set(linkers.map(w => w.toUpperCase())); this.seen_frames = new Set(); this.asked = []; }
  clauses(sentence) {
    const out = []; let cur = [];
    for (const w of sentence) { if (this.linkers.has(w.toUpperCase())) { if (cur.length) out.push(cur); cur = []; } else cur.push(w); }
    if (cur.length) out.push(cur);
    return out;
  }
  observe(sentence) {
    const parts = this.clauses(sentence);
    if (parts.length > 1) for (const c of parts) this.seen_frames.add(JSON.stringify(this.lex.frame(c)));
    else this.seen_frames.add(JSON.stringify(this.lex.frame(sentence)));
  }
  call(sentence) {
    const parts = this.clauses(sentence);
    const ok = parts.length > 0 && parts.every(c => this.seen_frames.has(JSON.stringify(this.lex.frame(c))));
    this.asked.push([[...sentence], ok]); return ok;
  }
}

// ---- primitive_probe.py ----
export function words(s) { return s.toLowerCase().match(/[^\P{L}]+/gu) ?? []; }   // Python [^\W\d_]+ : letters only

export const labels = {};
for (const [r, ws] of Object.entries({ who: "maya noah she he", what: "reads writes books letters rests works stays travels",
  where: "home outside here", when: "today tomorrow yesterday", why: "curiosity necessity", f: "from" }))
  for (const w of ws.split(" ")) labels[w] = r;
export const samples = ["maya reads books", "noah writes letters", "maya rests today", "noah rests outside",
  "today maya works", "here noah stays", "she works from curiosity", "he travels home tomorrow",
  "she writes letters today", "tomorrow she reads books"];

const ROLES = Object.keys(DIMENSION_OF).sort();

export class Probe {
  constructor(lexicon, examples) {
    this.lex = new Lexicon(lexicon); this.inf = new FiveWInformant(this.lex, ["and", "but"]); this.frames = new Map();
    for (const s of examples) {
      const tokens = words(s); this.inf.observe(tokens);
      for (const c of this.inf.clauses(tokens)) {
        const f = c.map(w => this.lex.label(w, c));
        if (f.includes("?")) throw new Error("Unknown training label");
        const k = JSON.stringify(f); if (!this.frames.has(k)) this.frames.set(k, []); this.frames.get(k).push(s);
      }
    }
  }
  infer(s, target = "zavi", neighbors = true) {
    target = target.toLowerCase();
    if (this.lex.has(target)) throw new Error("Use a held-out target");
    const matches = [];
    for (const c of this.inf.clauses(words(s))) {
      if (!c.includes(target)) continue;
      let candidates = {};
      for (const role of ROLES) {
        const k = JSON.stringify(c.map(w => w === target ? role : this.lex.label(w, c)));
        if (this.frames.has(k)) candidates[role] = this.frames.get(k);
      }
      const i = c.indexOf(target);
      if (neighbors && i) {
        const anchored = {}; for (const [r, ex] of Object.entries(candidates)) anchored[r] = ex.filter(a => words(a)[i - 1] === c[i - 1]);
        const kept = Object.fromEntries(Object.entries(anchored).filter(([, v]) => v.length));
        candidates = Object.keys(kept).length ? kept : candidates;
      }
      matches.push(candidates);
    }
    if (!matches.length) throw new Error("Include the target");
    let common = new Set(Object.keys(matches[0])); for (const m of matches.slice(1)) common = new Set([...common].filter(r => r in m));
    const allNonEmpty = matches.every(m => Object.keys(m).length);
    const status = !allNonEmpty ? "unsupported" : !common.size ? "conflict" : common.size > 1 ? "ambiguous" : "unique";
    return [status, [...common].sort(), matches];
  }
}

// ---- reflect.py ----
export const names = { who: "a person", what: "a thing or action", where: "a place", when: "a time", why: "a reason" };

export function localStore(key = "synthia-klein-feedback") {   // replaces local-feedback.sqlite
  let mem = [];
  const ls = (() => { try { return globalThis.localStorage ?? null; } catch { return null; } })();
  return {
    load() { if (ls) { try { mem = JSON.parse(ls.getItem(key) ?? "[]"); } catch { mem = []; } } return mem; },
    save(rows) { mem = rows; if (ls) { try { ls.setItem(key, JSON.stringify(rows)); } catch {} } }
  };
}

export class Review {
  constructor(store = localStore(), speaker = "me", probe = null) {
    if (!speaker.trim()) throw new Error("Choose a profile");
    this.user = speaker; this.store = store; this.probe = probe;
  }
  _all() { return this.store.load(); }
  history() { return this._all().filter(r => r.user === this.user).sort((a, b) => a.id - b.id).map(r => [r.id, r.context, r.pattern, r.role, r.proposal]); }
  read(s, t = "zavi") {
    t = t.toLowerCase().trim();
    const tw = words(t); if (!(tw.length === 1 && tw[0] === t)) throw new Error("Use a single unfamiliar word");
    const p = this.probe ?? new Probe(labels, samples), ws = words(s);
    const context = JSON.stringify([ws, t]);
    const broad = p.infer(s, t, false), narrow = p.infer(s, t, true);
    const pattern = JSON.stringify(ws.map((w, i) => [i, w !== t ? p.lex.label(w, ws) : "*", i && w === t ? ws[i - 1] : ""]));
    const rows = this.history(), latest = {}; for (const r of rows) latest[r[1]] = r;
    const past = latest[context];
    const guess = narrow[1].length === 1 ? narrow[1][0] : null;
    const related = Object.values(latest).filter(r => r[2] === pattern && r[4] === guess && guess);
    const hits = related.filter(r => r[3] === guess).length, misses = related.length - hits;
    let status = "ask", role = null, message;
    if (past && past[3]) { status = "recalled"; role = past[3]; message = `You last said “${t}” meant ${names[role]} here. Is that still right?`; }
    else if (past) message = `I withdrew my previous reading. What does “${t}” refer to here?`;
    else if (!broad[1].length) message = `I cannot resolve “${t}” from these patterns. What does it mean here?`;
    else if (guess && !misses) message = `I think “${t}” refers to ${names[guess]}. Is that right?`;
    else message = `Does “${t}” refer to ${broad[1].map(x => names[x]).join(", ")}, or something else?`;
    return { user: this.user, status, role, message, guess, support: hits, counterexamples: misses, context, pattern,
      evidence: { position: broad, neighbor: narrow }, version: rows.length ? rows.at(-1)[0] : 0 };
  }
  teach(r, answer) {
    let a = answer.trim().toLowerCase();
    if (["skip", "", "unsure"].includes(a)) return;
    if (a === "yes") {
      if (r.role) return;
      if (!r.guess || r.counterexamples || !r.message.startsWith("I think")) throw new Error("Choose a role explicitly");
      a = r.guess;
    }
    if (a === "no") a = null;
    else if (!(a in names)) throw new Error("Use who, what, where, when, why, no or skip");
    const all = this._all(), h = this.history();
    if (r.user !== this.user || r.version !== (h.length ? h.at(-1)[0] : 0)) throw new Error("Stale or wrong profile; review again");
    const id = all.reduce((m, x) => Math.max(m, x.id), 0) + 1;
    this.store.save([...all, { id, user: this.user, context: r.context, pattern: r.pattern, role: a, proposal: r.guess, evidence: JSON.stringify(r.evidence) }]);
  }
}

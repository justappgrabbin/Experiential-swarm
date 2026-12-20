// novelty.mjs — how the swarm comes to know a word it has never met, without stopping (Dec 6 2026).
// Three of your existing engines, used as they are:
//   MORPHOLOGY        the new word is split into pieces the swarm already knows (inside the word)
//   SPACETIME         Burgess semantic spacetime (codex3 core/spacetime-semantics.js): the new word is placed
//                     by its links to the other words of the request (where the word sits)
//                       containment (Being)     the thing being made holds the words in front of it: "purple unicorn"
//                       causation   (Design)    the request causes the thing: "make" -> unicorn
//                       cooperation (Movement)  pieces compose into the word: uni, corn -> unicorn
//                       similarity  (Evolution) the known word whose links look most like the new word's
//   ATO               Klein's FeatureSpace (klein_ato.js): each word is a Boolean vector of its links;
//                     the nearest known vector (Hamming) gives the similarity link
// What is learned is kept, so the next request already knows it.
// UNRESOLVED (marked, not invented): what each piece MEANS (uni = one) needs a store of roots and affixes;
// here pieces are only words the swarm already holds. The roles of words come from word order alone.
import { SemanticSpacetime } from "./vendor_codex3/core/spacetime-semantics.js";
import { FeatureSpace } from "./vendor_synthia/klein-computer/klein_ato.js";

const ROLE = ["focus", "held", "cause", "part", "whole", "frame"];
// each role's dimension, from your mapping doc (Dec 2 2026, "Structural Mapping: The 5 Chains"):
//   Movement = verb / predicate, Being = noun phrase / subject, Evolution = modifier / aspect,
//   Space = locative / adverbial frame, Design = the grammar rule that joins them (the links themselves)
export const DIMENSION_OF_ROLE = { cause: "Movement", focus: "Being", held: "Evolution", frame: "Space", part: "Being", whole: "Being" };
const FRAME = new Set(["in", "on", "at", "under", "over", "near", "inside", "through", "across", "around", "behind", "above", "below"]);   // the features of a word = the link ends it sits on

export class Novelty {
  constructor(known, corpus = () => [], scale = "word") {
    this.known = known; this.corpus = corpus; this.scale = scale;                 // (word) => boolean, the swarm's own test of "do I know this"
    this.space = new SemanticSpacetime();
    this.fs = new FeatureSpace(ROLE);
    this.learned = new Map();
  }
  /** Split a word into the longest pieces the swarm already knows (pieces of 3+ letters). */
  split(word) {
    const w = word.toLowerCase(), n = w.length, best = Array(n + 1).fill(null); best[0] = [];
    for (let i = 0; i < n; i++) if (best[i]) for (let j = i + 3; j <= n; j++) {
      const p = w.slice(i, j); if (j - i === n) continue;          // the whole word is not its own piece
      if ((this.known(p) || this.recurs(p)) && (!best[j] || best[j].length > best[i].length + 1)) best[j] = [...best[i], p];
    }
    return best[n] ?? [];
  }
  /** The same thing one scale down: a piece is known if it recurs inside two or more known words.
   *  Pieces are not listed by hand; they come out of the letters of what the swarm already knows. */
  recurs(p) { let n = 0; for (const w of this.corpus()) if (w !== p && w.includes(p) && ++n >= 2) return true; return false; }
  /** Letters, read the way words are read: each letter causes the next (order), and all of them
   *  cooperate into the word (parts compose into the whole). Same spacetime, one scale down. */
  readLetters(word) {
    const L = [...word.toLowerCase()].map((c, i) => c + "@" + word + ":" + i);
    L.forEach((c, i) => { this._link(c, "cooperation", word); if (i) this._link(L[i - 1], "causation", c); });
    return L.length;
  }
  /** Read a request: place every word, learn the unknown ones. Returns what it learned. */
  read(request, unknown) {
    const words = String(request).toLowerCase().match(/[a-z]+/g) ?? [];
    const content = words.filter(w => w.length > 2), focus = content.at(-1), verb = content[0] !== focus ? content[0] : null;
    const roles = new Map(); const add = (w, r) => roles.set(w, new Set([...(roles.get(w) ?? []), r]));
    if (focus) {
      add(focus, "focus");
      if (verb) add(verb, "cause");
      let inFrame = false;                                  // words after "in / on / at ..." set the frame (Space), not the thing
      for (const w of words) { if (FRAME.has(w)) { inFrame = true; continue; } if (inFrame && w.length > 2) add(w, "frame"); }
      const frameWords = new Set([...roles].filter(([, r]) => r.has("frame")).map(([w]) => w));
      const thing = content.filter(w => !frameWords.has(w));
      const f2 = thing.at(-1) ?? focus;
      if (f2 !== focus) { roles.get(focus)?.delete("focus"); add(f2, "focus"); }
      if (verb) this._link(verb, "causation", f2);
      for (const w of thing.slice(verb ? 1 : 0, -1)) { this._link(f2, "containment", w); add(w, "held"); }
      for (const w of frameWords) this._link(w, "containment", f2);   // the frame holds the thing
      this._focus = f2;
    }
    const out = [];
    for (const w of unknown) {
      this.readLetters(w);
      const parts = this.split(w);
      for (const p of parts) { this._link(p, "cooperation", w); add(p, "part"); }
      if (parts.length) add(w, "whole");
      const v = this.fs.encode(...(roles.get(w) ?? []));
      const near = this.fs.nearest(v, 3).filter(([n, d]) => n !== w && d === 0)[0] ?? null;   // like = same links exactly (ATO strong equivalence)
      if (near) this._link(w, "similarity", near[0]);
      this.fs.define(w, v);
      const rs = [...(roles.get(w) ?? [])];
      const entry = { word: w, roles: rs, dimension: DIMENSION_OF_ROLE[rs.find(r => r !== "whole") ?? rs[0]] ?? "Space", parts, links: this.space.from(w), like: near?.[0] ?? null };
      this.learned.set(w, entry); out.push(entry);
    }
    for (const [w, r] of roles) if (!this.learned.has(w) && !(w in this.fs.concepts)) this.fs.define(w, this.fs.encode(...r));
    return { focus: this._focus ?? focus, verb, learned: out };
  }
  _link(a, type, b) { try { this.space.link(a, type, b); } catch { /* repeat or cycle: already known */ } }
  /** What the swarm now holds about a thing: its links, read from its own side. */
  describe(word) {
    const w = word.toLowerCase(), l = this.space.from(w);
    return { thing: w, within: [...new Set(l.filter(x => x.relation === "part-of").map(x => x.other))], holds: [...new Set(l.filter(x => x.relation === "containment").map(x => x.other))],
      madeOf: l.filter(x => x.relation === "composed-into" && !x.other.includes("@")).map(x => x.other),
      letters: l.filter(x => x.relation === "composed-into" && x.other.includes("@")).map(x => x.other.split("@")[0]).join(""),
      causedBy: [...new Set(l.filter(x => x.relation === "depends-on").map(x => x.other))],
      like: l.filter(x => x.relation === "similarity").map(x => x.other) };
  }
}

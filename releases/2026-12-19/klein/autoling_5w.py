"""autoling_5w.py : AUTOLING asks who / what / where / when / why instead of "CAN YOU SAY".

klein_autoling.py is untouched. This file adds an informant to it.

Klein's AUTOLING puts a generated sentence to a person ("CAN YOU SAY: ...") and learns from YES and NO. Here the
informant is a role check. Every word carries a W role (who, what, where, when, why) and, where agreement matters, a
feature (number). A generated sentence is accepted when the sequence of roles it makes has already been seen in the
inputs. So the learner needs no person, only a lexicon that says which question each word answers, and the classes it
learns are classes of ROLE: HER and HIM are both "who", NEED and WANT both "what".

Your mapping, used for the labels:  who -> Space (derived), what -> Evolution, where -> Being, when -> Movement,
why -> Design. (DIMENSION_OF below.)

What this does and does not do (tested at the bottom):
  * it reproduces the classes the yes/no informant gave on the report's English I and artificial-language transcripts
  * it separates words that answer different questions: "the dog eats fish / rice / tomorrow" gives {fish, rice} (what)
    and keeps "tomorrow" (when) out, without anyone being asked
  * number agreement is a FEATURE, not a role. With roles alone it accepts "EAT A CAT S", which the report's informant
    refuses. Giving determiners a number feature (a:sg, these:pl, the:either) fixes that and shows where Bantu-style
    noun-class concord would go in the lexicon.

Source check (done on your library): the three Bantu texts available here contain no passage called a "5W rule". What they
do contain: three locative noun classes (16-18) integrated in the class system, locative prefixes stacked on other nouns
('where'), interrogatives 'when?' and 'where?' that can sit between the verb and its objects, and 'who?' barred from the
preverbal subject slot in some languages (Creissels, Typology and variation, sections 2.1 and 3, notes 20 and 23).

Update (Nov 2): the page you were thinking of is Zentz's handout "Bantu wh-agreement" (type 3 extraction morphology: Duala, Kinande,
Akoose). It covers who, what and focused time words (when) plus a recipient; it has no where or why and no list of five. You now think
the "five" may have meant something else (a region or class number), so "Bantu has a 5W rule" is NOT established. The 5W
mapping used here comes from the Colors book p.40 (see five_w.py), not from Bantu.
"""
from __future__ import annotations
import re
from klein_autoling import Autoling, is_nt

DIMENSION_OF_EARLIER = {"who": "Space (derived)", "what": "Evolution", "where": "Being", "when": "Movement", "why": "Design"}   # before Colors book p.40 was read
DIMENSION_OF = {"who": "Space (derived)", "what": "Evolution", "where": "Movement", "when": "Being", "why": "Design"}          # p.40 (see five_w.py)


class Lexicon:
    """word -> label. A label is 'who', 'what', 'where', 'when', 'why', 'f' (function word), or 'role:feature' such as 'det:sg'."""

    def __init__(self, table, plural_marker="S"):
        self.t = {k.upper(): v for k, v in table.items()}
        self.plural_marker = plural_marker.upper()

    def label(self, word, sentence):
        lab = self.t.get(word.upper(), "?")
        if lab.endswith(":any"):                                    # agreement: resolved by the sentence's number
            plural = self.plural_marker in [w.upper() for w in sentence]
            lab = lab.split(":")[0] + (":pl" if plural else ":sg")
        return lab

    def frame(self, sentence):
        labs = [self.label(w, sentence) for w in sentence]
        out = []                                                     # collapse runs (recursion: X X X Y Y Y -> a b)
        for lab in labs:
            if not out or out[-1] != lab:
                out.append(lab)
        return tuple(out)

    def reading(self, sentence):
        return [(w, self.label(w, sentence).split(":")[0]) for w in sentence]


class FiveWInformant:
    """The informant for Autoling: accepts a sentence whose role frame has been seen in the inputs.
    With linkers (and, because, ...) a compound sentence is split into its clauses and accepted when every clause
    has a frame that was seen as a clause: a new combination of clauses and linkers is a fresh sentence, not a new frame."""

    def __init__(self, lex: Lexicon, linkers=()):
        self.lex = lex
        self.linkers = {w.upper() for w in linkers}
        self.seen_frames = set()
        self.asked = []

    def clauses(self, sentence):
        out, cur = [], []
        for w in sentence:
            if w.upper() in self.linkers:
                if cur:
                    out.append(cur)
                cur = []
            else:
                cur.append(w)
        if cur:
            out.append(cur)
        return out

    def observe(self, sentence):
        parts = self.clauses(sentence)
        if len(parts) > 1:
            for c in parts:
                self.seen_frames.add(self.lex.frame(c))
        else:
            self.seen_frames.add(self.lex.frame(sentence))

    def __call__(self, sentence):
        parts = self.clauses(sentence)
        ok = bool(parts) and all(self.lex.frame(c) in self.seen_frames for c in parts)
        self.asked.append((list(sentence), ok))
        return ok


class Autoling5W(Autoling):
    """Autoling whose classes must be classes of ONE role: a merge that would put a 'what' word and a 'when' word in the
    same class is refused before any sentence is generated, because they do not answer the same question."""

    def __init__(self, informant, lex):
        super().__init__(informant)
        self.lex = lex
        self.refused = []

    def terminals(self, sym, seen=()):
        if not is_nt(sym):
            return {sym}
        if sym in seen:
            return set()
        out = set()
        for r in self.members(sym):
            if not r.star:
                for x in r.rhs:
                    out |= self.terminals(x, seen + (sym,))
        return out

    def roles_of(self, words):
        return {self.lex.t.get(w.upper(), "?").split(":")[0] for w in words}

    def merge(self, other, new, p):
        a, b = other.rhs[p], new.rhs[p]
        ta, tb = self.terminals(a), self.terminals(b)
        if ta and tb:                                           # both sides are word classes or words (not sentence symbols)
            roles = self.roles_of(ta | tb)
            if len(roles) > 1:
                self.refused.append((sorted(ta | tb), sorted(roles)))
                return False
        return super().merge(other, new, p)


def make_learner(lex: Lexicon, linkers=()):
    inf = FiveWInformant(lex, linkers)
    al = Autoling5W(inf, lex)
    al.linkers = set(linkers)
    original_feed = al.feed

    def feed(sentence, _depth=0):
        words = sentence.split() if isinstance(sentence, str) else list(sentence)
        inf.observe(words)                                           # an input the person gave is acceptable by definition
        return original_feed(words, _depth)
    al.feed = feed
    return al, inf


# =============================== self-test ===========================================================================
def selftest():
    ok = True

    def check(label, cond, extra=""):
        nonlocal ok
        ok &= bool(cond)
        print(f"  [{'PASS' if cond else 'FAIL'}] {label} {extra}")

    # English I (report 3.2.2), no informant person: only the role lexicon
    L1 = Lexicon({**{w: "who" for w in "I YOU HE SHE HER HIM".split()}, **{w: "what" for w in "NEED WANT GO RUN".split()}, "TO": "f", "S": "f"})
    al, inf = make_learner(L1)
    for s in ["I WANT HIM TO GO", "I NEED HIM TO GO", "I WANT HER TO GO", "YOU WANT HER TO GO", "YOU WANT HIM TO RUN", "HE WANT S HER TO GO", "SHE WANT S HIM TO RUN"]:
        al.feed(s)
    cl = al.classes()
    want = [{"NEED", "WANT"}, {"HER", "HIM"}, {"YOU", "I"}, {"RUN", "GO"}, {"SHE", "HE"}]
    check("English I with the 5W informant: the report's five classes are found", all(any(v == w for v in cl.values()) for w in want), str([any(v == w for v in cl.values()) for w in want]))
    check("English I: an unseen sentence parses (SHE WANT S HER TO RUN)", al.parses("SHE WANT S HER TO RUN".split()))
    check("English I: the questions put to the informant were role questions, none needed a person", len(inf.asked) > 0, f"({len(inf.asked)} asked)")
    print("      reading of 'I WANT HER TO GO':", L1.reading("I WANT HER TO GO".split()))

    # artificial language: X and Y answer different questions
    L2 = Lexicon({"X": "what", "Y": "why"})
    a2, _ = make_learner(L2)
    for s in ["X Y", "X X Y Y", "X X X Y Y Y"]:
        a2.feed(s)
    check("artificial language: X^4 Y^4 and X^12 Y^12 parse", a2.parses(("X " * 4 + "Y " * 4).split()) and a2.parses(("X " * 12 + "Y " * 12).split()))
    check("artificial language: X X X Y Y (unbalanced) is not accepted", not a2.parses("X X X Y Y".split()))

    # roles separate words that answer different questions
    L3 = Lexicon({"the": "f", "dog": "who", "cat": "who", "eats": "what", "fish": "what", "rice": "what", "tomorrow": "when", "yesterday": "when"})
    a3, i3 = make_learner(L3)
    for s in ["the dog eats fish", "the dog eats rice", "the cat eats fish", "the dog eats tomorrow", "the cat eats yesterday"]:
        a3.feed(s)
    cl = a3.classes()
    check("roles: {fish, rice} (what) and {tomorrow, yesterday} (when) are separate classes", any(v == {"fish", "rice"} for v in cl.values()) and any(v == {"tomorrow", "yesterday"} for v in cl.values()), str(list(cl.values())))
    check("roles: 'fish' and 'tomorrow' are never merged", not any({"fish", "tomorrow"} <= v for v in cl.values()))
    check("roles: 'the cat eats rice' parses without ever being input", a3.parses("the cat eats rice".split()))
    check("roles: 'the dog eats' is not accepted", not a3.parses("the dog eats".split()))

    # English II: roles alone overgeneralise on number; a number feature fixes it
    base = {**{w: "who" for w in "I YOU".split()}, **{w: "what" for w in "EAT KNOW DOG CAT".split()}, "S": "f"}
    plain = Lexicon({**base, **{w: "det" for w in "A THE SOME THESE THOSE".split()}})
    seq = ["EAT THE CAT", "EAT A CAT", "EAT THE CAT S", "EAT A DOG", "KNOW THE DOG", "EAT THESE CAT S", "EAT SOME CAT S", "EAT SOME CAT", "EAT THOSE CAT S", "I EAT A CAT", "YOU EAT A CAT"]
    p, _ = make_learner(plain)
    for s in seq:
        p.feed(s)
    check("English II, roles only: accepts 'EAT A CAT S' (the report's informant said NO): number is a feature, not a role", p.parses("EAT A CAT S".split()))
    feat = Lexicon({**base, "A": "det:sg", "THE": "det:any", "SOME": "det:any", "THESE": "det:pl", "THOSE": "det:pl"})
    q, _ = make_learner(feat)
    for s in seq:
        q.feed(s)
    check("English II with a number feature on determiners: 'EAT A CAT S' is refused, as in the report", not q.parses("EAT A CAT S".split()))
    check("English II with the feature: 'EAT THE DOG' (never input) is accepted", q.parses("EAT THE DOG".split()))
    # compound sentences: coordination, subordination and chains of clauses
    L4 = Lexicon({"the": "f", "dog": "who", "cat": "who", "bird": "who", "eats": "what", "fish": "what", "rice": "what", "seed": "what", "and": "f", "because": "f", "but": "f"})
    a4, i4 = make_learner(L4, linkers=("and", "because", "but"))
    # inputs vary one word at a time (the report's learner merges single-unit differences), then compounds are given
    for s in ["the dog eats fish", "the cat eats fish", "the dog eats rice", "the cat eats rice", "the bird eats rice", "the bird eats seed",
              "the dog eats fish and the cat eats rice",
              "the bird eats seed because the dog eats fish",
              "the cat eats rice but the bird eats fish",
              "the dog eats fish and the cat eats rice and the bird eats seed"]:
        a4.feed(s)
    check("compound: the clause is learned once and reused (no sentence rule spells out a whole clause twice)", not any(r.star and len(r.rhs) > 5 for r in a4.rules), str([repr(r) for r in a4.rules if r.star]))
    check("compound: unseen clauses joined by 'and' parse (the cat eats fish and the bird eats rice)", a4.parses("the cat eats fish and the bird eats rice".split()))
    check("compound: unseen clauses joined by 'because' parse (the bird eats fish because the cat eats seed)", a4.parses("the bird eats fish because the cat eats seed".split()))
    check("compound: a chain of four clauses parses, though only three were given (A and B and C and D)", a4.parses("the cat eats fish and the dog eats rice and the bird eats seed and the cat eats seed".split()))
    check("compound: a clause cut short is still refused (the dog eats fish and the cat)", not a4.parses("the dog eats fish and the cat".split()))
    check("compound: a linker with no clause is refused (and the dog eats fish)", not a4.parses("and the dog eats fish".split()))
    print("ALL PASS" if ok else "SOME FAILED")
    return ok, al, a3, q, a4


if __name__ == "__main__":
    ok, al, a3, q, a4 = selftest()
    for name, g in (("English I", al), ("who/what/when probe", a3), ("English II with number feature", q), ("compound sentences", a4)):
        print(f"\n--- grammar learned: {name}")
        print(g.show())
    raise SystemExit(0 if ok else 1)

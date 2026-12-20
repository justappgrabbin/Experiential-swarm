// Rules gathered from the Bantu and spacetime-semantics sources, each tested against Human Design.
// Sources (all from the user's Drive):
//   CR = Creissels, "Bantu languages: Typology and variation" (2019 draft) — read in full
//   BM = Bresnan & Moshi, "Object Asymmetries in Comparative Bantu Syntax" (LI 1990) — intro, theory, parameter, conclusion
//   ZE = Zentz, "Bantu wh-agreement and the case against probe impoverishment" (ACAL 44, 2013) — read in full
//   CL = Clark, "Space, time, semantics, and the child" (1973) — core sections on P-space, polarity, complexity, time
// Status per rule: PASSED (tested on data), MATCHES (structural match, no numeric test yet),
// OPEN (needs a decision or data), labeled "closest understanding" where it is my inference.

export const RULES = [
  {
    id: 'concord',
    source: 'CR §3.1, §3.3.1',
    rule: 'A controller (head noun, antecedent, subject) fixes the class value; every dependent that agrees with it carries that class marker.',
    hd: 'Center and sign act as controllers: every gate inside a center carries that center\'s keywords; every gate inside a sign carries that sign\'s keywords.',
    status: 'PASSED',
    evidence: 'Gate pages: Sacral 9/9, G 8/8, Solar Plexus 7/7, Ajna 6/6+1, Throat 8/9+2, Gemini 6/6, Pisces 5/5; every mismatch is OCR noise, not a different word set.',
  },
  {
    id: 'template',
    source: 'CR §2.2.1 (Tswana, after Meeussen)',
    rule: 'Ordered slots -4..+5 around the root at 0. Left: negation, subject index, TAM, object indexes. Right: valency extensions, perfect, passive, final, post-final. Slot +4 (final) can never be empty.',
    hd: 'Gate is the root at 0. Closest understanding: the fields before the gate (planet, dimension, zodiac) are the left slots; line/color/tone/base and the DMS refinements are the right slots; the person (subject) sits at the subject slot, with four contributing dimensions around them.',
    status: 'OPEN',
    open: 'Which address field is the never-empty "final" slot.',
  },
  {
    id: 'extensions',
    source: 'CR §2.2.2, §4.2',
    rule: 'Suffixes on the root change who takes part: causative and applicative add a participant; passive, reciprocal, neuter remove or merge one; reversive means movement out of an original position; positional/impositive pair a state with putting into that state; reduplication means repeat or intensify. Order is fixed by the template.',
    hd: 'Closest understanding: channels act like applicatives (a second gate adds a participant to the first); definition across wheels acts like reciprocal; line changes are reversive moves out of a position.',
    status: 'MATCHES',
  },
  {
    id: 'monotonicity',
    source: 'BM §3.5 (Bresnan & Kanerva)',
    rule: 'Function specifications only add features; they never delete or change them.',
    hd: 'Same as the history rule: the record is append-only, the back button reverses one step without erasing what happened.',
    status: 'MATCHES',
  },
  {
    id: 'hierarchy',
    source: 'BM (58)',
    rule: 'Thematic hierarchy ag > ben > go > ins > pt/th > loc. The highest role becomes subject by default, the lowest a restricted object. One parameter (only one role may be unrestricted) splits languages into asymmetric and symmetric.',
    hd: 'Six roles in a fixed order, highest to lowest. Closest understanding: a ranked six-position order like the six lines, with the asymmetric/symmetric parameter deciding whether one or several positions can lead.',
    status: 'OPEN',
    open: 'Whether the six roles map to the six lines, and which way the ranking runs.',
  },
  {
    id: 'extraction',
    source: 'ZE §1',
    rule: 'When a constituent moves out of its place, the structure it left shows one of three marks: replacement (a less specific marker), deletion (some marking disappears), or addition (an extra marker appears).',
    hd: 'An activation present from only one wheel: the missing side does not just vanish, it leaves a mark. Same three outcomes for delete-and-restore of apps.',
    status: 'MATCHES',
  },
  {
    id: 'subset',
    source: 'ZE (11), Halle 1997 / Lahne 2008',
    rule: 'Insert the most specific vocabulary item whose features are a subset of the context\'s features.',
    hd: 'Rule for choosing a word for a slot: of the words available for that slot in that dimension, pick the most specific one the context fully supports.',
    status: 'MATCHES',
  },
  {
    id: 'complexity',
    source: 'CL, complexity hypothesis',
    rule: 'If term B needs all of term A\'s conditions plus more, A comes first.',
    hd: 'Gate → line → color → tone → base: each level needs everything above it plus one more condition, so resolution runs in that order.',
    status: 'MATCHES',
  },
  {
    id: 'directed-distance',
    source: 'CL, P-space',
    rule: 'Location is a directed distance from a reference point, line or plane; one direction is positive, the other negative.',
    hd: 'Position on the fixed wheel measured from the personality Sun is a directed distance; the arrow (left/right) gives the sign.',
    status: 'MATCHES',
  },
  {
    id: 'locatives',
    source: 'CR §3.2, §5.6',
    rule: 'Three locative classes inside the class system. The locative marker does not say whether it means location, source or direction; the verb decides, and an applicative can flip source into destination.',
    hd: 'Closest understanding: the three axes (Vertical, Horizontal/Lateral, Diagonal) as three locative classes, with direction set by the operation, not the position.',
    status: 'OPEN',
  },
  // ---- Werner, Introductory Sketch of the Bantu Languages (1919): chapter "The Alliterative Concord" ----
  {
    id: 'no-bare-root',
    source: 'Werner ch. II, "The Alliterative Concord"',
    rule: 'Roots are never found standing by themselves; a root always carries the prefix of the class it belongs to, and the agreeing words repeat that prefix (alliterative concord).',
    hd: 'A gate number never stands alone: it is always read with its dimension (and center/sign) as the class prefix, which is why the same number names something different in each dimension.',
    status: 'MATCHES',
  },
  // ---- Burgess, Spacetimes with Semantics (I), arXiv 1411.5563 (definitions and lemmas) ----
  {
    id: 'adjacency-is-space',
    source: 'Burgess, Assumption 1, Lemma 1',
    rule: 'Space is the connectivity of its elements; time is change in those relations; a finite system can only measure finitely many times.',
    hd: 'The wheel and body graph are a fixed adjacency (space); transits and changes of activation are the ticks (time).',
    status: 'MATCHES',
  },
  {
    id: 'promise-binding',
    source: 'Burgess, Def. 4-5',
    rule: 'An adjacency exists only as a bilateral binding: one agent offers (+) and the other accepts (-), both ways.',
    hd: 'A channel is defined only when both of its gates are active; one active gate alone is an offer without acceptance (a hanging gate).',
    status: 'MATCHES',
  },
  {
    id: 'boundaries',
    source: 'Burgess, Def. 7-10',
    rule: 'No outgoing (+) promise along a direction is a transmission boundary; no incoming (-) is an observation boundary (event horizon); a promise to an agent that does not exist is an edge.',
    hd: 'Closest understanding: a hanging gate is a boundary along that channel; an undefined (open) center is an observation boundary that takes in without transmitting its own.',
    status: 'OPEN',
  },
  {
    id: 'containment',
    source: 'Burgess, Def. 11',
    rule: 'Members promise +R/-R with a region; the region becomes a super-agent at a coarser grain.',
    hd: 'Center contains its gates and becomes a super-agent; this is the same structure as the concord test that passed.',
    status: 'MATCHES',
  },
  {
    id: 'speed-limit',
    source: 'Burgess, Lemma 2-3',
    rule: 'In a discrete system that measures its own time there is a maximum speed of one hop per tick; speed can only be inferred, and an observer\'s clock never runs backward while it interacts.',
    hd: 'Movement as the constant: one step per tick around the wheel (the shift register you sent: one bit, one cell per tick, wrapping). The never-backward clock is the append-only history.',
    status: 'MATCHES',
  },
  {
    id: 'concept-is-name-plus-context',
    source: 'Burgess, Def. 13-15',
    rule: 'A concept is a name plus a non-empty context; without context a name has no meaning. Scalars are invariant; vector components change with the frame (covariant).',
    hd: 'name(slot, value, dimension): the number is the name, the dimension is the context. Wheel position is the invariant scalar; each dimension\'s reading is the covariant part that rotates with the frame.',
    status: 'MATCHES',
  },
];

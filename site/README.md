# Swarm site (stage one)

Base: v64 / HexaSwarm Families (`releases/2026-12-17-18/packages/HexaSwarm-Families.zip`, folder `hexaswarm`) with the December 19 v64 additions from `releases/2026-12-19/v64` applied on top.

Front end: `living.html` (the Families page). Serve this folder (`python3 -m http.server 8901`) and open `living.html`.

Kept beside, not deleted:
- `living_dec19_overlay.html` — the Dec 19 overlay page. It lacks about 70 of the Families controls, so it is not the front end.
- `finish_dec19_overlay.js` — the Dec 19 finish.js. It lacks `finishAppWith`, which the page imports. Its two fixes (safe import names, quoted import paths) are merged into `finish.js`.

Checks: 37 of 39 node tests pass. `test_selfhost.mjs` and `test_selfknow.mjs` did not finish (timed out). 11 of 14 browser tests pass in Chrome. The other three need pieces not in this release: the bookshelf and scan tests need pdf.js/Tesseract and a test PDF, and the chamber test needs a `sovereign/` page.

## Klein Reflection on the tell bar

`klein_review.js` is a faithful JavaScript port of `releases/2026-12-19/klein` (reflect.py, primitive_probe.py, and the Lexicon and FiveWInformant parts of autoling_5w.py). The only change from the Python is that the SQLite feedback table becomes a row array in browser storage. `test_klein_review.mjs` ports all 12 test_review.py tests and the 12 probe cases with their rename checks, and all 25 pass. The Python originals are unchanged.

`klein_ask.js` connects it to the page. When something told to Synthia has a word she can't place, she asks who, what, where, when or why. The answer goes into the feedback store and into the swarm's `knowing` as evidence. A remembered word is still held out and reviewed: she asks you to confirm it, and counts support and counterexamples in new contexts, as in the original.

Addition, my closest understanding (may not be 100% correct): a word given a role joins the lexicon for reading other words, and a sentence whose words are all known becomes a seen example. The Python original keeps a fixed vocabulary.

Note: the tell bar's existing "new form" path still calls the coder in become.js, which loads a language model through transformers.js (WebGPU or WASM). That was already in the Families page and is unchanged here.

## Coder model off by default

The Qwen2.5-Coder 0.5B coder in become.js now sits behind a "Coder model" checkbox that is off by default, like the TinyLlama teacher. With it off, telling Synthia about a form she doesn't have makes no model download. She says she can't write a form from words alone and asks for an example. The rules-only coder is finish.js: drop an app whose functions are missing, along with asserts for what they must return, and the units build each function from the toolbox and learned abilities, then check it against the examples. Nothing was removed. Ticking the box brings the Qwen path back exactly as it was.

## Optional models: download buttons

Next to the Coder model and Teacher checkboxes are "Download coder" (Qwen2.5-Coder 0.5B Instruct) and "Download teacher" (TinyLlama 1.1B Chat). Nothing downloads until one is pressed. The button uses the same model id, CDN and dtype as the helper, so the files it caches are the ones that helper uses. Progress shows in MB, and when the download finishes that model is switched on. Untick it to turn it off; the files stay cached.

Fix: become.js and placememory.js chose WebGPU whenever `navigator.gpu` existed, which fails on browsers that expose WebGPU without a usable GPU. They now ask for an adapter first and fall back to CPU (WASM) when there isn't one. Tested: the coder downloads and turns on in Chrome with no GPU.

## The equation of what was said (klein_ask.js)

The tell bar asker (triggered by anything sent through the tell bar) now reads the equation of every sentence first, from position and relation rather than word meaning. Each word's who/what/where/when/why role comes from where it sits in the clause frames, even an unknown word. Role → dimension (Klein files: who Space, what Evolution, where Movement, when Being, why Design) → vowel (transition.js: I A E U O) → one of the four primitives (transition.js SI_XIANG 2-bit packs: 00 Space, 10 Movement, 01 Design, 11 Evolution). The equation goes into the swarm's knowing as evidence. It still asks about unknown words. Situate.js (the Situation reader's word field) stays as it is. The two come from different parts of the body.

My closest understanding (may not be 100% correct): Being has no pack, so a "when" word is the carrier, written E with no bits. Three packs in a row are read as one hexagram, bottom first (as transition.js reads a gate), which gives the gate whose qualities the situation carries. Example: "he travels home tomorrow" → who·what·where·when → OAIE → 00 11 10 E → gate 31.

## Equation frame comes from the swarm

The equation reader takes its frame from `S.leader`, the dimension the swarm leads with right now. The swarm sets that itself every step from its units (`OPS.leadingDimension`) unless someone pins it with the Lead selector. Nothing has to be specified. Where Being sits depends on the frame. My closest understanding (may not be 100% correct): the two 5W keys in the sources are the two positions, not a conflict. In the Design and Evolution frames, when = Being (Klein files, Colors p.40). In the others, where = Being (Spacetime spec-locked key). Example: "he travels home tomorrow" → O A I E from Evolution, O A E I from Movement. It still asks about words it can't place.

## Mask reading first (mask_reader.js)

What is said is read by its masks before any word meaning. Each word becomes a 6-bit mask, and all five dimensions read the set of masks through their own order and link, using `relationsIn` from dimensions.js unchanged: Movement uses King Wen (LEADS TO), Evolution uses Mawangdui (NEAR), Being uses Fuxi (CONTAINS), Design uses EXPRESSES, Space uses WHO. The swarm's leading dimension decides which reading leads. Between consecutive words it records which lines change (`changed` from calculator.js). Primitivity follows Puder & Parzanchevski, "Measure preserving words are primitive" (JAMS 2015): random permutations are substituted for each symbol and fixed points counted. A primitive word averages 1, anything else averages more. Checked: x → 1.00, x·x → 2, (xy)² → 1.98. The reading goes into the swarm's knowing as evidence. The 5W line and the asking stay below it.

My closest understanding (may not be 100% correct): a letter's mask is the low six bits of its character code, a word's mask is the XOR of its letters, and the fixed-point average is a sampled estimate.

## Context reading: one way, and it asks

After Zhou's contextual equivalence, but one way only. An unknown word is compared with known words that have filled the same hole (the masks of every other word, in place) in every context the unknown has appeared in. It never assumes the reverse. It never acts on this alone: it asks "it stands where “reads” stands; does it mean a thing or action here, the way “reads” does?" Only the person's answer is saved. If its contexts disagree, it asks the open question.

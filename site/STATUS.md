# Swarm site — status and plan (read this first, every session)

Repo: justappgrabbin/Experiential-swarm, branch `swarm-site`, folder `site/`. Front end: `site/living.html` (v64 Families base).
App vs shelf: `site/` is the app only (~6.7 MB, what ships). Stored copies live OUTSIDE it: `shelf/` (every swarm system, untouched) and `shelf/backups/` (originals before each change). Git history is the back button for every change; nothing stored goes in the app.
Goal (the user's words): the best dynamic, self-organizing, self-building, growing swarm possible. One body, one UI, five
layers (Movement, Evolution, Being, Design, Space); the UI is where the units cluster into the image you see.

## Rules that never change (keep every one in force)
- One body. No scrapbooking: no extra pages, panels, iframes or second loops beside it. Pieces go in as rules and abilities
  the same units carry. When two pieces do the same job, one wins; the other stays on the shelf (`shelf/`, outside the app).
- Never delete what is built. Keep originals beside changes. Every change reversible one at a time (back button).
- Mask math first (position and relation by bit operations), not word meaning. Ask when unsure; never assume.
- Human Design is morphology plus spacetime semantics: everything is calculated from rules, not hard-coded.
- Rules only by default. Optional language models stay optional (Settings), off unless switched on.
- Proof is the feature working in the real page, not a demo. Say plainly what is not done.

## Done (on `swarm-site`, tested)
- v64 Families base running in the browser; Dec 19 v64 additions applied; overlay copies kept beside.
- Klein Reflection on the tell bar (faithful port + tests); asks about unplaced words.
- Equation reader: 5W position -> vowels -> four primitives -> gate; frame from the swarm's own leading dimension.
- Mask reader: words as 6-bit masks read in all five dimension orders; Puder-Parzanchevski primitivity test.
- Context reader: one-way "stands where" relation; always asks.
- Settings: optional Qwen coder and TinyLlama teacher, download buttons, GPU adapter check with CPU fallback.
- `shelf/` (outside the app): every repo, branch and upload that serves the goal, copied untouched, audited (see shelf/README.md).

## Found that already exists (wire, don't rebuild)
- Autonomy: Codex3 branch `codex3-all-together` `core/autonomy.js` (AutonomousSwarm), 27/27 tests.
- Addressed metabolism ("you are what you eat", addressed, replayable): laughing-memory `feature/addressed-metabolism`, 5/5.
- Live morphogenesis (self-building descendants): Codex3 `swarm/live-morphogenesis-v64g`, test passes.
- Full HexCodec (address + picture + video): upload hexcodec_engine_dec4-6, 16/16.
- Epileptor twin (TVB, Jirsa 2014): faithful port with Bayesian per-node fitting. Basis for each person's twin.

## The twin (user's design, Dec 19)
- Fields: Personality Crystal = Personality (Space) + Mind (Evolution); Design Crystal = Body (Being) + Ego (Design);
  Magnetic Monopole = Individuality (Movement), the shared point. Space is the condition from their interaction, not a part.
- Each field a chart as a binary mask; the masks overlap (nested). 64 masks sit on the dodecahedron by count of on lines
  (1/6/15/20/15/6/1); complements (XOR 63) are the same faces from opposite sides.
- The twin: wiring and starting excitability from the person's charts; observations from what they do; inference fits it
  over time; "thin data" = ask. A life is superimposed (their trajectory) as prior experience. Any 61 (any level) triggers
  recall: enough evidence -> a memory surfaces; not enough -> "I don't know". An answer collapses that point; the rest of
  the trajectory is re-marked from it; the old projection is kept.
- Hallucination/synesthesia: one ratio per sense layer, inside drive (coupling) vs outside drive (input). Senses per
  dimension: Space hearing, Evolution taste, Being touch, Design smell, Movement seeing.
- Twin regions (user, Dec 19): ALL of them — it is the whole person. 64 gates, 9 centers, channels, and down through
  line, color, tone, base: nested (a line inside a gate inside a center), activity flowing within and between levels.
- Same twin for person, place, thing: origin -> address -> chart -> prior; observations -> fit; 5W slot gives the kind.

## Milestones (finish in order; each must work in living.html before the next)
1. Swarm builds itself: wire live morphogenesis into the one body so it grows its own descendants, judged by host health.
2. Metabolism: port the addressed metabolism so everything taken in gets an address and changes what units can become.
3. Autonomy: port AutonomousSwarm so units choose from observation and experience, and know when to ask.
4. Twin: Epileptor dynamics inside each unit; four fields as nested masks; fit from activity; 61 recall; collapse.
5. Picture: full HexCodec so the clusters form the image (no scrapbooking).

## Milestone 1 — DONE (Dec 19, late)
- Merged v64g live pieces into the base: lifecycle.js (resolve export, runHost entry), unitbuild.js (matchesGoal,
  constructRounds generator), morphogenesis.js (enterLive, health-only cycle), hosts.js (health-only appHost: the swarm finds
  the one missing import itself, no asserts required; + `files` getter). hostworld.js kept as base (base is newer).
  Originals kept in `shelf/backups/pre-live-morphogenesis/` (back button). two_environments.js + test brought in.
- living.html: every dropped file set now also goes through `finishLive` — the swarm enters, discovers the gap, builds it
  with units visibly moving toward their sources each frame, integrates, extracts, offers the grown file for download.
- Proof: 40/40 node tests pass. test_live_browser.mjs drops tests/fixtures/unfinished-app into the real page: missing
  `indicator` found, built nand → not by units, app works with the swarm gone, no page errors. Browser tests: charts, child,
  gate, kernel, pop pass; finish_browser and nn_browser fail identically on the pre-change page (finish needs a missing
  /tmp/app fixture) — pre-existing, not caused by this.
- Known limit: with no asserts in the dropped app, "healthy" only means "runs"; the app's own tests are what make the
  filled piece correct. Gaps it handles today: one missing function of bit inputs (up to LIFE.MAX_INPUTS).

## Execution spine — IN (Dec 19, late)
- Faithful port of Codex2 `computer/engines/unified-execution-spine` (Synthia Universal Execution Spine / UniversalExecutionBridge)
  into `site/engines/unified-execution-spine` (1.7 MB). One fix, recorded in its PROVENANCE.txt: its browser worker code could
  not parse (String.raw + escaped backticks), so every browser run failed; Node tests never hit it. 30/30 engine tests pass.
- living.html: every dropped file runs through the spine first (`runWithSpine`): runs as is, or builds its own runtime from
  rules when it can't (e.g. Python), remembers it, mirror-rebuild only when synthesis is exhausted. Files that import/export
  are parts of a multi-file app and are run together by the swarm's live build instead. Empty files say so (the spine
  reports ok on empty input — guarded on the page).
- Proof: test_run_browser.mjs drops add.py + the unfinished app: add.py builds its own runtime, prints 5; the app's missing
  piece is built and the app works with the swarm gone; no page errors.
- KNOWN ISSUE (narrowed, not solved): on the live page the build sometimes halts at exactly 86 tries. Not broken units
  (68/68 able every time), not the leader, not eating the .py file (all reproduce fine in Node across seeds/ages/leaders).
  Page-only. Retry-after-moving added (up to 3 attempts, shown on the page): ~50% -> 4/5 pass. One run stalled all 3
  attempts at 86, so something carries over between attempts — next: dump unit carriers/POP at the stall and diff.
- Rare page error "toLowerCase of undefined" seen twice, never reproduced on demand (12+ runs). Page now has an error
  recorder (localStorage "synthia-errors", last 30, with stack) so the next occurrence names its exact line.

## Container + Hover — IN (Dec 20, early)
- Android plan (user, Dec 20): decentralized. Each phone runs a small Android shell whose foreground service keeps a tiny
  Linux container on all the time (Alpine minirootfs ~4 MB, downloaded on first run, never baked into the APK; task-sized
  containers per job). Each phone holds its own state space; the mesh is only connections (at most a tiny rendezvous that
  introduces phones, holds no state). Phone battery is the owner's responsibility.
- Hover (SynthAi `hover/character-morph-follow-20261025`, the 5.8 Hover line) = the autonomous runtime that runs in the
  container: ObservationEngine (gaps/success -> proposals, consent), ScientistLoop, ToolSynthesizer (recurring gaps ->
  validated, mounted automaton), consent + rollback, deletion guard, Solo task worker. Its tests pass (autonomy governance
  8/8, twenty-task autonomy, solo shell, task worker, tool factory, live pipelines). Not copied into the app (67 MB).
- `container/start.mjs` (outside the app): serves site/ and passes /api/* to Hover unchanged, one address, no Hover edits.
- living.html: when the live build can't fill a gap and the page is opened through the container, the gap goes to Hover's
  tool factory. Members only: Hover refuses until the member's birth details are configured (it says so on the page).
- Proof: test_container_browser.mjs (container running, identity configured): impossible gap -> swarm tries 1040 ways,
  reports none healthy -> Hover builds and mounts its own tool for the need; no page errors. Note: Hover's tool is its own
  instrument for that need — it does not rewrite the dropped file.

## Milestone 1 — findings (kept)
- live-morphogenesis-v64g (Codex3 branch, Nov 26) vs base: 21 files identical, 5 differ, 2 new (two_environments.js, test).
- Both sides moved on: the base has newer work v64g lacks (hostworld passages and XNOR world checks, host validations,
  runHost changes); v64g has the live pieces the base lacks: `enterLive` (morphogenesis.js: the search runs as a generator
  so units move toward their sources every frame while it builds), `matchesGoal` + generator `constructRounds`
  (unitbuild.js), `resolve` export and `runHost(host, { entry })` (lifecycle.js).
- Plan: the base stays the body. Add v64g's live pieces into the base files (merge, no replacement), keep the v64g copies
  beside, bring in two_environments.js + its test, then call enterLive from living.html so the page shows the swarm
  building its descendants live. Done = test_two_environments passes AND every base test still passes AND it runs on the page.

## Open (ask the user, don't guess)
- How far the superimposed life projects before it stops.

## Dec 20 — live building shows itself, and builds text live
- Units carrying a step during a live build get a ring and their operation's name on the canvas, with lines from the
  units feeding them, plus "building · round · units carrying" at the top.
- The finishing path (builds from the app's own asserts/examples) now runs live too (finish.js / sandbox_bridge.js take
  `onFrame`). The bit-table live builder steps aside when the gap has examples, so text functions like slugify are
  built live by the units (lower → split → join, 3/3) instead of failing 3 attempts first.
- Proof: 40/40 node tests (selfhost/selfknow need >120 s), test_live_browser PASS, test_finish_browser PASS,
  live frames captured on living.html while slugify was built.

## Dec 20 — the electro-meshnetic field (meshes) is in the body
- swarm-core.mjs + swarm-core.test.mjs: SYNTH_AI_PARTICLE_SWARM_REFERENCE (Drive, Oct 25) copied in UNCHANGED (Kolar Eq.4,
  four modulators, persistent edges, expiring warm tokens, seeded — no Math.random). Its own test passes here.
- mesh_field.js (new): which links exist comes from emergent_net.js channelsBetween (gate channels from bhantugh_rules,
  line/color/tone harmony, base equal-or-mirror) between people and cells (clubs/pods). A transit loads links touching a
  lit gate; tick lets them expire into dormancy; the mesh itself is never consumed; use() learns via Eq.4.
- Closest understanding (labelled in the file): dissonance = line/color/tone one step apart (not base) blocks loading
  while lit; transit wakes a link when it lights either end's gate; kernel = gate's hexagram mask; channel = consent.
- test_mesh_field.mjs: PASS (34-20, 10-34, 57 club cell; dissonant pair blocked; dormancy; reload on a new transit).
- Not yet on the page: there are no people/charts in living.html for it to read. It's reachable by import; the first consumer
  is the twin / Simlish members.

## Dec 23 — every unit has its Human Design traits, and the 36 channels are couplings
- traits.js (new): the user's whole trait list (Dec 20), derived from each unit's address by rule and lived, not labelled: type, decisions
  (8), nine centres open/defined, six roles + the 12 combined, social design, sleep, six diets, 12 environments, six senses, Human/Rave,
  six views, six minds. Colour is read by where the unit sits (Personality Sun = mind, Design Sun = diet, Design Nodes = environment,
  Personality Nodes = view). Five designs: one per chart, and Space from the four together. How a trait becomes movement or feeding is
  our closest understanding, one small function each. A person's chart units rest when worn out; they do not break off.
- vendor/eco-simulator/eco.js (new): port of Brett Layman's Eco-Simulator core (see PROVENANCE.md; licence needs the link shown on the page
  or the source available). coupling.js (new): a gate makes what the gate at the other end of its channel needs.
- living.js fixes: the neighbour grid gave some different squares one key (units counted twice); crowd pushes were applied one at a time
  from the top left, so every swarm crept to that corner.
- living.html: switch "traits: on/off" (also ?traits=off, ?coupling=off), a status line, traits in the tapped-unit text. The page's own
  formation force steps aside while traits are on.
- Checks: test_traits.mjs, test_coupling.mjs, test_traits_browser.mjs. Older tests: 55 pass, the same 2 fail as before (mesh-ui, pocket).
- Not done: units holding a square of a picture do not use traits yet. The LLM does not feel this yet (next: channel flow -> steering).

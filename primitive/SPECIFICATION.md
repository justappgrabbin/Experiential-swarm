# Master specification v3 · Anti-drift edition

**Developer handoff • 20 December 2026 • Foundation reference**

1. **Preserve unknowns.** Fail the dependent operation explicitly. Keep unresolved fields, evidence and alternatives visible. Never synthesize missing source words or promote a hypothesis by repetition.
2. **Import one authority.** Apps and tests consume modules from `src/`. No copied core functions or lookup tables. Compare a new source against the lock before adopting it.
3. **Gate every phase.** Run `npm test` on Node 24 from the extracted package root. Before writing the next phase, require all baseline probes, the reduction comparison, replay, the 64-input oracle and the current phase's own acceptance tests. Store evidence for that revision. A missing test is a blocked gate.
4. **Keep computation local.** Give new modules descriptive names. Keep historical names only where needed for provenance or compatibility. No hosted LLM or diffusion service may replace a primitive, decision or renderer.

## What to build

A phone-first swarm that composes small, inspectable operations into reusable capabilities. The research question is whether one learned relationship can drive multiple forms while preserving identity and history. Demonstrate that by changing the relationship once and following its consequences into each output. Independent effects with matching labels do not demonstrate shared computation.

**First reproducible example.** In `tests/example.json`, seven observations and a line-3 address constrain a transformation. Ring consensus selects reverse → nuclear → flip line 3. Mask 13 becomes 44, then 30, then 26. The full trace lives in `evidence/replay.json`. The test checks the remaining 57 inputs against a separate oracle. Input 13 is a mask, never a King Wen ordinal.

**Scope.** This is a reconstructed v3 handoff. The earlier v2 document was unavailable. Section numbers below are v3 design decisions. The runnable reference covers contracts and selected mechanisms. Planned features below require their own acceptance evidence. See `OPEN_QUESTIONS.md` for unresolved source differences.

## Dependency and release policy

The numbered sections order the build. Inside the frozen foundation, rank 1 contains independent tables, operations, parsers' dependencies and the contact algorithm. Rank 2 contains dependent helpers such as hexagram description, evidence policy and the repaired dictionary wrapper. Rank 3 contains the seed compiler and primitive registry. The exact per-file ranks are in `schemas/lock.json`. A module may import only a lower rank. New source directories use `src/02_name/` through `src/20_name/`, rank 10 times the prefix. Split shared functions into an earlier rank. Tests and app entry points sit above the runtime. The schema snapshot is a test fixture. Only `src/01_core/core.mjs` owns the three runtime schema definitions.

| Phase | Sections | Exit evidence in addition to the baseline |
|---|---|---|
| A • representation | 1–7 | All layouts, nulls, bit order, analogies and failure cases |
| B • encounters | 8–10 | Locality, deterministic scheduling, learning ablation and ring isolation |
| C • construction | 11–14 | Held-out rewrite behavior, cost, provenance, rejected promotion and restore |
| D • expression | 15–16 | Same-event outputs, object continuity, timing and resource traces |
| E • autonomy | 17–20 | Permission, rollback, interruption, drift rejection and target-device evidence |

Recovered code from later stages is evidence to test. Its presence does not waive phase acceptance. Only baseline checks are supplied as a complete runnable suite. Do not mark phases B–E complete on that basis.

## 1. Four starting propositions

Preserve the owner's wording. “Everything is always in motion” requires an ordered transition history, including a recorded hold. “Nothing is ever just one thing” permits simultaneous roles. “We are the matter” requires generated structures to retain the units that constituted them. “You are designed” requires explicit constraints on legal transitions. These are design premises. A unique or minimal mathematical basis remains an experimental question.

**Test** one unit with two relationships. Change a constraint, replay and show exactly which transitions and projections changed.

## 2. Three questions for each unit

Structure records constituents and ports. Position records address, coordinate frame and time. Relation records participants, direction, strength and evidence. Give each unit a stable ID independent of its mask. Model a transition as next state = F(previous state, input, local context). Persist source IDs, ordered events, seed and operator versions. Never equate two units solely because their masks coincide.

**Test** two distinct units at the same mask retain different histories after a move.

## 3. Dimensions and configuration

Movement, Being, Evolution and Design contribute. Space is a derived condition of their interaction. Read source terms and five-word chains from `black-book-lexicon.js` through `policy.mjs`. Preserve nulls, including the glyph for Space. The proposed 5 × 5 organization, three carriers (Personality Crystal, Design Crystal, Magnetic Monopole) and nine hubs (bodygraph centers) are separate structures. They do not multiply into an address or establish an update law. Missing bindings block only the dependent feature.

**Test** a changed contributor invalidates the derived view. Independent writes to Space must fail. Verify exact mappings before activating them.

## 4. Source status and authority

Load the lexicon as source data. `term(table,...path)` returns a copy or null and rejects SECONDARY tables. Preserve printed variants. The Bantu rule file has 17 entries. Only concord is tagged PASSED. Twelve MATCHES describe proposed correspondences. Four OPEN entries need evidence. `requireRule(id)` blocks all but PASSED. These are the source author's statuses, not a fresh linguistic validation. Burgess-style offer and acceptance motivates the promise-binding analogy. Its MATCHES status cannot authorize a new bodygraph rule.

**Test** null, absent, unverified, open and structural-match inputs independently. No fallback synonyms.

## 5. Hexagrams, masks and bit order

Import `native/kingwen.js` and `native/hexagram.js`. Validate a mask as an integer 0–63 before any helper that truncates it. Validate an ordinal as 1–64 before lookup. `KW_MASK[ordinal-1]` maps to the mask. Ordinals 1, 2 and 3 map to 63, 0 and 17. Solid = 1. Line 1 is the low bit, line 6 the high bit. Lower trigram occupies bits 0–2. Upper occupies 3–5.

**Trap** `describe(1).lines` starts with 1, while `toBits(1,6)` ends with 1. One is bottom-first and the other is display order. Reverse once at the boundary. Never reinterpret a glyph, byte register or arbitrary Unicode point as a unique semantic identity.

**Test** all 64 round trips, 384 flips, opposite array orders and invalid inputs. Reference sequence [OEIS A102241](https://oeis.org/A102241).

## 6. Address records

Call `parse(schema,raw)` and retain `{schema,raw,fields}`. These are three independent dot-separated formats.

| ID | Ordered fields |
|---|---|
| rules1 | planetary · dimension · gate · line · color · tone · base · degree · minute · second · arcSecond · zodiac · house |
| nsnf1 | gate · line · color · tone · base · degree · minute · second · axis · zodiac · house |
| opening1 | dimension · planet · gate · line · zodiac · gateline · color · tone · base · degree · minute · second · house |

Maximum raw length 512. Empty slots and ? parse to null. Preserve the raw spelling on serialization. Gate 1–64, line/color/tone 1–6, base 1–5, degree 0–29, minute/second 0–59 and arcSecond 0–99. Other populated fields remain strings. Do not infer axis, planet aliases, house bounds or a geographic projection. Cross-schema comparison reports different schema. The packed 36-bit codec in `hexcodec.mjs` belongs to a separate domain. No lossless crosswalk has been established.

**Test** leading zeroes, nulls, wrong arity, upper/lower bounds and mismatched schemas. Reuse requires the original schema and raw spelling.

## 7. Boolean algebra and Klein analogy

Import `native/klein4.js`. For each operator code 0–15, input bits a,b select bit 2a+b. NAND constructs XOR in four calls and XNOR with one further self-NAND. Only codes 6 and 9 recover either operand when the other is given. This is conditional invertibility. Two bits cannot be recovered from one output bit alone.

Compute relation R = op(A,B), then D = op(C,R) for equal-width binary vectors. XOR and XNOR yield complementary intermediate relations and the same completed D when used twice. Preserve R and the operator ID. K4 acts on two-bit words. A candidate four-place Boolean proportion still needs its own acceptance rule.

**Test** all 16 codes, printed K4 table, all 4,096 six-bit pairs and the legacy registry's XNOR agreement. Reject unequal widths before invoking low-level helpers.

## 8. Local contact

`mesh.mjs` distributes observations round-robin to at most seven nodes. For a nonempty shared catalog ordered by depth, each node marks hypotheses satisfying all local observations. At each of five synchronous rounds, snapshot both neighbors before updating. Intersect candidate bits and union coverage. Require every shard before deciding. Select all surviving candidates at the first surviving depth. Preserve ambiguity.

**Test** the supplied case reaches coverage at round 3 and exchanges 70 messages over five rounds. Isolated nodes remain incomplete. This is distributed filtering of a shared catalog. Local generation of that catalog is a separate requirement.

## 9. Local learning and morphogenesis

Keep evidence exchange distinct from weight adjustment. A proposed learner must specify the neighborhood, state vector, learning rate, normalization, step order, memory limit and stop rule. Record pre/post prediction error on unseen contacts. Compare with frozen weights under identical input and seed. Penalize added representation cost in a declared code length. No fitted weights enter the foundation by default.

**Test** suppress one edge and show effects travel only through allowed contacts. Require evidence for stability after perturbation before claiming growth or repair.

## 10. Resolution and consensus

`compile(request)` receives schema, raw, pairs, optional peer, mode and prior. Accept 1–64 mask pairs and reject conflicting outputs. Search by increasing depth through 5. Deduplicate by complete 64-output table. Add line flip only with a known line and XNOR only with a peer. Prior reuse is limited to depth 3 at the exact same record. A ready program is unique among the shortest consistent tables. Return a distinguishing probe on ambiguity. Never execute incomplete, unresolved or ambiguous results.

**Test** contradict a pair, remove the line, isolate the ring, change prior scope and alter a replayed output. All must stay distinguishable.

## 11. Primitive registry and syntax

`primitives.mjs` registers 20 original candidates, eight additional operations and 18 musical variants. A registered operation is a candidate for decomposition. It may already contain many smaller steps. Keep the proposed 22-tool inventory separate. Parse code with Acorn, track syntax tree node kinds, scope, external effects and source spans. Never execute an uploaded file to discover its structure.

**Test** all 46 probe sets with `await check()`. Compare the complete `reducibility()` report for 44 synchronous targets against the saved fixture. The two asynchronous entries still require probes. A matching one- or two-operation chain is only evidence on the tested inputs. Do not automatically replace its target.

## 12. Klein tools and training

Treat MESSY as expression intake, AUTOLING as grammar induction, DISEMINER as source-grounded semantic resolution and AutoNovel as narrative construction. This is a proposed integration of existing tools. The supplied registry includes a DISEMINER dependency, not every historical engine. Preserve the SPEC-2 contract for co-active tools attached to gates. Evaluate in explicit joint context, expose relation, intensity and direction, and retain up to three child tools. Keep unwitnessed, evaluated with no relation, and witnessed relation distinct.

The Simulation Training Center replays examples, asks for distinguishing evidence, holds examples out and records failures. Record the operator version and evidence behind each decision. For a role test, hold out one word and compare compatible frames with and without its neighboring word. Return multiple surviving roles when necessary.

**Test** an unchanged context replays identically. A change in a result must have a traceable changed input. A single unknown slot may not silently acquire a label.

## 13. Recipes and compression

Proposed bounded algorithm for a batch of traces, including a batch of 100.

1. Separate training and held-out traces by origin. Normalize bound variable names without erasing types, capture, order, effects or source locations.
2. Index repeated pure subtrees by structural signature and confirm exact structure after lookup. Generalize aligned differences into typed parameters. Reject incompatible scope and effects.
3. Score a candidate by the saved bytes of canonical UTF-8 serialization. Subtract the stored definition, parameter types, all replacement calls and metadata. Use the same serializer before and after. This is an engineering proxy for description length.
4. Rank positive savings first, break ties by canonical representation, replace non-overlapping occurrences and replay. On any mismatch discard the candidate. Repeat until no positive verified gain remains or the declared budget expires.
5. Save the winning recipe, source spans, dependencies, version, before/after cost, tests and rollback pointer in Foundry. A new operation may reference only previously accepted versions.

**Test** repeated fragments compress, one-off fragments need not, and a side-effecting lookalike cannot be merged. Require all 64 outputs where the function domain permits exhaustive checking. A finite sample elsewhere does not prove equivalence.

## 14. Shared state and event lineage

A formation records stable ID, ordered unit IDs, address, active relations, constraints, seed, recipe version and prior event. Treat language, scene and sound as projections of that formation. A projection cannot write back an invented fact. Feedback enters as a new observation. Replay the recorded event before promotion or export.

**Test** change one relation and retain all unaffected IDs. Restore the prior event and compare projections. The seed replay uses exact JSON serialization, including property order. Preserve that format until a versioned migration exists.

## 15. Images and geometry

The verified extract in `sobel.js` accepts row-major grayscale values in [0,1]. Require finite samples and positive integer dimensions with exactly width × height samples. Normalize by frame range when nonconstant. Clamp boundary samples, compute Sobel magnitude and fill five cumulative darkness layers. `pictureTargets` assigns available cells using dimension order, edge strength and an ID-based tie term. Validate dimensions before lookup. A layer called Space is a display projection. Do not create an independent Space population from that name.

**Test** check a flat image, a step edge, a single-pixel input, scarcity and repeatability with a stable unit order. Photorealism remains a separate rendering target requiring surfaced geometry, materials, lighting, camera and reference comparisons. The supplied routine maps an existing image to targets.

## 16. Time, sound and video

Carry unit and object IDs, geometry, velocity, camera and visibility across ticks. Advance simulation on a recorded clock. Project frames from that history. Derive audio from timestamped events. Define a separate export adapter for the chosen local codec. Keep frame rate, resolution, frame time, peak memory and dropped frames in the report. Framewise intensity normalization can introduce flicker. Compare it against a fixed calibration before adopting either for video.

**Test** static-scene frame differences, occlusion and return, a moving edge, output duration and synchronization. Exporting MP4 alone does not demonstrate generation or temporal stability. Musical dependency parsing stays blocked.

## 17. Autonomous construction

Accept a typed goal with examples, constraints, budget and acceptance oracle. Discover candidate primitives, construct a bounded plan, check types, simulate locally, compare with the oracle, save verified recipes, then reapply to a distinct task. Expose rejected candidates and reasons. A failure consumes budget. Never repeat an unchanged failed plan indefinitely. No unsupervised edits to the frozen contracts.

**Test** a new task reuses a previously accepted subplan. A failed candidate leaves the previous recipe and persisted state intact.

## 18. Local execution and resource limits

Default to offline CPU execution. Cap units, edges, candidate tables, search depth, retained history and frame buffers independently. Treat 256 MB as a project constraint whose measurement scope must be decided before release. Measure package bytes and peak memory separately on the target Android phone. Deny network, filesystem and external execution effects unless a corresponding local permission is granted. Keep stop, resume, history and rollback available.

**Test** interrupt at each persistence boundary, recover last verified state and verify the offline path with connectivity disabled. The reference evaluator is for trusted fixtures only.

## 19. Drift prevention and migration

Run `node tools/guard.mjs` before the functional suite. The guard checks source digests, dependency rank, named duplicates, inline integer arrays of length 64, static app entry points and prohibited dynamic calls. It uses Acorn and acorn-walk. Review renamed or transformed clones manually. Static checks cannot establish semantic uniqueness or control when someone writes code.

For every contract change, retain the old version, proposed diff, exact source, affected callers, migration and rollback. Run old/new fixtures independently. Review any change to the lock, guard or oracle separately. Never regenerate expected evidence as part of a normal test run. Configure repository branch protections separately when integrating.

**Test** one altered digest, one duplicate definition, one upward import and one inline HTML script must fail. The guard includes these controls.

## 20. First end-to-end acceptance

Start from the supplied seven observations. Demonstrate the held-out 13 → 26 result, replay, and the isolated-ring failure. Then require a formation whose changed relationship affects both a visual target and a second modality. Inspect the changed event, stable identities, retained recipe, resource report and rollback. Repeat with the smallest constituent disabled. A useful primitive is one whose contribution the evidence can distinguish.

**Release record** must state revision, source hashes, exact command, host, device, seed, passed/failed/skipped checks, open decisions and artifact location. Keep experimental claims separate from demonstrated behavior. This package establishes the first example and baseline only.

## Source map and research limits

- [Laughing Memory, pinned snapshot](https://github.com/justappgrabbin/laughing-memory/tree/10faceffda5c164cb8b24162272bb6cd69d0ef21/integrations/synthia-living-organism-dec11) supplies the primitive registry lineage. Its registry matches the saved cumulative archive. The included legacy ATO is a compatibility dependency checked against the canonical XNOR. New consumers use native/klein4.js.
- [Original master architecture, especially §8](https://docs.google.com/document/d/18WO3PekvXGNy8SWNDB8gZlgKT0FY21kKiOg6LiEHPdM/edit) supplies co-activation, recursive tool roles and research boundaries. [Addressing and swarm mechanics](https://docs.google.com/document/d/1m4jCA-T-KntEXQ137pYEbaVQns6Ga36-pwCmH51DYbA/edit) supplies context.
- Gan and Stromberg, [On Universal Primitive Functions](https://chatgpt.com/library?file_id=libfile_d3144e8031248191b342d18731887c0c&account_id=personal), concerns almost-everywhere convergence along subsequences of difference quotients. It motivates scale experiments. It gives no finite rendering algorithm or proof of computational minimality.
- Baxi and Bhatt, [computational morphology survey](https://arxiv.org/abs/2406.05424), motivates segmentation and composition in language. The transfer to other media is a hypothesis.
- Klein, [Analogical Foundations](https://chatgpt.com/library?file_id=libfile_716221e97ba481918881174c9fcf5079&account_id=personal), informs the Boolean tables. [Surrealistic Imagery](https://chatgpt.com/library?file_id=libfile_019313c966b0819196151f42bf8baebb&account_id=personal) motivates common semantic origins for multiple outputs.
- [Stitch](https://arxiv.org/abs/2211.16605) is further reading on library learning. Section 13 specifies a proposed local baseline independently.
- The frozen lexicon cites JUT pp. 109–119. The rules module retains source labels CR, BM, ZE, CL and Burgess. Preserving these files does not independently certify every transcription.

See PROVENANCE.md for the archive paths. Links to private material require the owner's access. All baseline tests run offline.

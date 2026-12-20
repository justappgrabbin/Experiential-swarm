# Ontological metabolism — additive experiment

Open [Synthia-Addressed-Organism.html](Synthia-Addressed-Organism.html) in a current browser. It is the original cumulative organism scene, rebuilt with an addressed-food panel and the two-line opt-in DynamicSwarm request gate. Original food, voice, senses, artwork, hum, state replay, and body renderer remain present. Separate persistence namespace prevents replacing the original journal.

1. Select an example cell and click **Use synthetic test address** (or paste a complete address from your own addressing system). Examples use the actual cell's longitude and an explicitly synthetic ascendant of zero, not a natal calculation.
2. Enter JSON material (string, array, or object) and select virtual resource quantity. **Feed addressed material** sends it to the body and ticks once.
3. Let the swarm tick. Watch its existing anatomical projection, the local processing and tissue receipt, and the actual output-form labels in the moving body. Export the journal to preserve the experience.

## What is executed
- A complete source address is retained without removing fields. Both the r65 thirteen-field arc representation and the existing GAS strict structured arcAxis representation are accepted without silently translating one into the other. Incomplete/malformed inputs do not enter the body. Existing geometric arrangement for the r65 representation is used; arcAxis-to-arc geometry remains unresolved.
- Every cell applies its existing gate/channel topology and no-skip match depth. Eligible cells receive virtual reserve proportionally to depth (a new experimental resource allocation policy), bounded by existing reserve capacity. Unrelated cells continue rehearsal but cannot process this request or form a request bond with an excluded cell.
- The existing DynamicSwarm runs actual primitives on the ingested material. Successful local requested execution plus available reserve grows tissue according to the unchanged Organism metabolism; failed processing incurs the existing cost. Output shape determines the interface form using DynamicSwarm.kindOf. Mixed meals may share existing reserve: growth is contemporaneous with the addressed request, not an exclusive mass attribution. No permanent species assignment or fixed gate-good/gate-bad rating is invented.
- All 64 gate vocabulary records (including line metadata and donor conflict provenance) are sourced from GAS, not invented. The executable *connection* law is from r65. The 64 descriptions are not all executable semantic transformation laws; those remain unresolved. Space remains emergent/unresolved rather than independent steering.
- Adventure host can opt into `addressedMetabolism:true` with explicit `feed-addressed` body contracts; authorization still goes through all existing four-chart constraint logic, rollback and replay. Tests use synthetic authorization rules, not actual calculated chart data.

## Source provenance
- Cumulative organism baseline: Laughing Memory commit 10faceffda5c164cb8b24162272bb6cd69d0ef21; YOU-N-I-VERSE donor d82d81def4fc0fa8af476b6066e2f828935fb345. Original archives and artwork remain untouched.
- GAS commit [ce1704d](https://github.com/justappgrabbin/Generative-address-system/commit/ce1704d5d53d5729b499463f7eeaf5dcd5091550); original `authority/human-design.js` Git blob d7204d94a29f7b21b8feb49b300b2ede75bb1209, exact donor file; `authority/strict-address.mjs` blob 13923ca77fdc122b761d6ee109dbd29cb99ff044. The former is stored verbatim for reference; `extract-gates.mjs` extracts only the GATES literal with AST validation, and the runtime consumes that JSON; the full donor's dependencies are not included or executed.
- r65 source in original cumulative archive, `vendor_r65/address.js` and `dimensions.mjs`; no donor address rules altered.

## Reproduce
Node 24.24.0:
```sh
node --test src/simulation/*.test.mjs
(cd integrations/synthia-living-organism-dec11 && node --test *.test.mjs)
(cd extensions/ontological-metabolism && node extract-gates.mjs && node build-addressed-view.mjs && node --test addressed-organism.test.mjs addressed-view.test.mjs)
# Optional native canvas capture, needs @napi-rs/canvas on the local Node module path
(cd extensions/ontological-metabolism && SYNTHIA_CAPTURE=1 node --test addressed-view.test.mjs)
```
The HTML's exact embedded script was exercised in a DOM/canvas API harness; the capture files are real native-canvas renders of its exact drawing routine (not browser screenshots). Playwright Chromium attempt failed before page launch because /usr/lib/chromium/chromium is missing. On a machine with Chromium, run `python browser-check.py`. Actual local GGUF inference not verified: localhost Ollama refused connection and no llama-cli or GGUF was found. No APK, device sensor verification, or full Morph3D claim.

## Observed result
The synthetic gate-19 Lexer example with the string "living words" and virtual Umami (18 units) accepted 4, rejected 14 as excess. At tick 35, 4 eligible requests processed, 4 rejected, net tissue 0.18, one cell differentiated to list form. Replay matched exactly. Native canvas captures and logs are retained. These are simulated digital quantities, not actual biology or empirical Human Design claims.

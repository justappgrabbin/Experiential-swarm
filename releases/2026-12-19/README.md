# Synthia • December 19 additions

This collection supplements the [December 17–18 release](../2026-12-17-18/). The projects run independently. Existing GitHub files are unchanged.

| Component | Entry point | Checked here |
| --- | --- | --- |
| Klein Reflection and LCM Primitive Probe | [Feedback](klein/reflect.py) and [probe](klein/primitive_probe.py) | 12 tests passed. Both language examples ran. The feedback database stays local. |
| Gossip Evidence Lab | [Offline replay](gossip/index.html) and [model](gossip/lab.mjs) | Balanced exchange classified 32/32 synthetic patterns. Maximum drift in signed evidence was below 1e-9. |
| Dream Swarm v0.2 | [Download the source](Dream-Swarm-v0.2.0.zip) | 7 component checks and 6 integration checks passed after extracting the archive. Includes the v0.1 integration tests. Use local test data. |
| Causal and continuity layer | [Computer bridge](continuity/src/computer-bridge.mjs) | 21 checks passed, including resuming state in a new Node process. The host fixture is separate from the Android app. |
| Formation v3 | [Runtime](formation/swarm.js) and [regression test](formation/check.cjs) | Five runs with nine and three agents. Each agent advanced, coordinates stayed finite, and shutdown emptied the scheduler. Convergence and general self-repair remain unverified. |
| v64 Unified Complete selections | [Gate 61 reader](v64/auto_book.js) and [source inspection](v64/source_ast.js) | Focused routing, parsing and motion checks passed. The overlay passed 7 reading, 50 local Klein, 8 completion and 11 morphogenesis checks. |
| Android morphology | [Swarm engine](android/core/autocode/MorphologySwarmEngine.kt) | Includes ATO units, assemblies, resonance learning and tool generation. Source only. |
| Android evaluation | [Evaluator](android/core/autocode/AutonomousEvaluator.kt) and [JUnit tests](android/test/CodexEngineUnitTest.kt) | All 22 named local imports in the Kotlin subset resolve by source inspection. Kotlin compilation and the five JUnit tests still need an Android toolchain. |

## Replay from this directory

Use Node 24 and Python 3. Keep the repository structure for Gossip. It reuses the original HexCodec modules. This commit restores their five missing JavaScript dependencies and two module declarations.

```sh
(cd klein && python3 -B test_review.py -v && python3 -B primitive_probe.py && python3 -B autoling_5w.py)
(cd gossip && node test.mjs && node edge.mjs balanced)
(cd continuity && node --test test/*.test.mjs)
node formation/check.cjs
node v64/check.mjs
unzip Dream-Swarm-v0.2.0.zip -d local-test
(cd local-test/dream && node scripts/verify.mjs)
```

For the additional v64 checks, use a temporary copy of the previous release. The overlay restores changed runtime files from the active Lean AST tree. Historical conflict revisions, third-party research archives and optional PDF/OCR assets are excluded. Browser intake and OCR were not tested.

```sh
tmp=$(mktemp -d)
unzip -q ../2026-12-17-18/packages/HexaSwarm-Families.zip -d "$tmp"
cp -R v64/*.js v64/overlay/* v64/vendor v64/lessons "$tmp/hexaswarm/"
(cd "$tmp/hexaswarm" && node test_reading.mjs && node test_local.mjs && node test_finish.mjs && node test_morphogenesis.mjs)
```

The Android subset comes from the December 16 untitled world project. Its core belongs under app/src/main/java/com/example/core, with the JUnit file under app/src/test/java/com/example. It has no login screen or standalone APK. The existing Human Design sign-in flow is unchanged.

## Changes to public copies

The formation copy uses separate real and imaginary values in the pseudo-Zernike calculation, assigns IDs before insertion, maps shadow positions through the existing pairing table, passes the ordered moment values to the controller, and schedules equal-priority coroutines in arrival order. Importing the module no longer launches the demo. The original private archives are intact.

The Dream package omits local provenance logs and generalizes a personal name. The continuity notes omit a private document URL. The feedback database, private journals, credentials and training books are excluded. Check the published files from the repository root with `sha256sum -c releases/2026-12-19/SHA256SUMS`.

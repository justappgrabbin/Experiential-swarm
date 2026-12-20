# Laughing Memory — Synthia living organism

This is the recovered, tested cumulative organism from December 11, 2026. It is an independent copy, not a replacement for the YOU-N-I-VERSE adventure. The immutable [original archive](originals/Synthia-Living-Organism-Cumulative.zip) is byte-identical to the Library original. The Internet Tree atlas and the four original art references are retained unchanged.

## Run
Open [Synthia-Living-Organism.html](integrations/synthia-living-organism-dec11/Synthia-Living-Organism.html) in a browser after downloading, or serve the repository locally with `python3 -m http.server 8765`. See [original run instructions](integrations/synthia-living-organism-dec11/ORGANISM-RUN.md). The body is a real DynamicSwarm with local virtual resource accounting, primitive execution, bonds and growth. Its voice supplies material, not a central controller.

Test using Node 24:
```sh
node --test src/simulation/*.test.mjs
(cd integrations/synthia-living-organism-dec11 && node --test *.test.mjs)
```

Source: [YOU-N-I-VERSE verified commit d82d81d](https://github.com/justappgrabbin/You-n-i-verse-/commit/d82d81def4fc0fa8af476b6066e2f828935fb345). The extracted runnable modules, original assets and passing evidence are staged separately; historical unsuccessful attempt logs and the original Git bundle are retained inside the immutable ZIP rather than published as separate files. No original file was modified. Node 24.24.0: 7 adventure and 36 cumulative tests pass. CPU model generation, Android APK and full Morph3D integration are not verified by these tests. Chart tests use explicit test rules, not invented Human Design interpretations.

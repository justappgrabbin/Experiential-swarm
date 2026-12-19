# systems/: every swarm piece, copied in untouched

Each folder is a full copy of one of the user's systems, unchanged, kept in its own folder so file names never clash with the base. Wiring into the page happens one system at a time. A system counts as in only once the page can reach and use it.

| folder | from |
|---|---|
| hexcodec | Experiential-swarm/source/hexcodec |
| organism | Experiential-swarm/source/organism |
| dual-swarm | Experiential-swarm/source/dual-swarm |
| living-organism-dec11 | laughing-memory/integrations/synthia-living-organism-dec11 |
| dream-swarm | Experiential-swarm/releases/2026-12-19/Dream-Swarm-v0.2.0.zip |
| spacetime-morphment | Experiential-swarm/releases/2026-12-17-18/packages/Spacetime-Morphment.zip |
| continuity | Experiential-swarm/releases/2026-12-19/continuity |
| lcm-klein-mesh | LCM-State-space-/synthia-klein-mesh-poc-7.zip (githubRAG and the Klein mesh tools) |
| lcm-session-build | LCM-State-space-/session_build-1.zip (codon_mapping, stateSpace, hopfieldAttractor) |
| learning-and-android-bridge, morphoswarm-native, seed-encounters-contact | Experiential-swarm/releases/2026-12-17-18/packages |
| synthaiswarm | justappgrabbin/SynthAIsWARM |
| codex3 | justappgrabbin/Codex3 (Adaptive Dual Swarm, browser build, Unity project) |
| swarm-works | justappgrabbin/Swarm-works- |
| videoswarm | justappgrabbin/Videoswarm |

## branches/: work that only lives on a non-main branch

The filter for everything here: does it make the swarm more dynamic, self-organizing, self-building and growing? Pieces that don't are kept as reference only and never wired.

| folder | branch | checked |
|---|---|---|
| laughing-memory_feature-addressed-metabolism | laughing-memory `feature/addressed-metabolism` | 5/5 tests. Addressed material is fed to the organism. Cells take it in by gate/channel topology. DynamicSwarm runs real primitives on it. Tissue grows only when processing succeeds. Replayable. |
| codex3_swarm-live-morphogenesis-v64g | Codex3 `swarm/live-morphogenesis-v64g` | test passes. Live morphogenesis on v64. Function/Form units; host health evaluates generated descendants. |
| codex3_codex3-all-together-20261113 | Codex3 `codex3-all-together-20261113` | 27/27 tests. Includes `core/autonomy.js` (AutonomousSwarm: bounded, rule-governed, chooses from observation and experience), ATO-core, primitive swarm, semantic agents, production. |

Still to check: SynthAIsWARM donor branches (Neural-Network-Builder, v64 variants), the other Codex3 branches, the LCM branches.

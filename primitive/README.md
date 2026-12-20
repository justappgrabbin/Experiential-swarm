# Start here

Extract the complete ZIP. Use Node 24, open a terminal in the extracted folder and run `npm test`. No install step. Read AGENTS.md, SPECIFICATION.md and OPEN_QUESTIONS.md before coding. This is a developer reference and contract suite. It contains no Android build or production renderer.

If npm is unavailable, run `node tools/guard.mjs` and then `node tests/contracts.mjs`. Both must exit successfully. Inspect evidence/replay.json for the recorded example. Do not regenerate evidence to silence a mismatch.

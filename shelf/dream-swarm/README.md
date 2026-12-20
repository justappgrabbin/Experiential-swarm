# Dream Swarm System v0.2.0

This is the second integrated implementation. It keeps the verified v0.1 Synthia + Swarm Reality execution path and adds the self-cultivation/resonance material from **Creator Resonance** and **AI Agent Resonance** without replacing the existing page with either donor UI.

## Active path

`contact/experience -> cultivation ledger -> ontological history -> Pure Synthia state-space + Klein/Morph Chat -> physiology -> person profile/reflection -> four primitive conditions -> Swarm Reality page`

### Added in v0.2

- persistent dream/purpose, skills, focus areas, and Trinity assessment;
- AI Agent Resonance's Mind/Body/Heart chart, role, readiness, placement, compatibility math;
- Creator Resonance-style notebook/reflection as append-only cultivation material;
- broad contact envelope for language, gesture, sign, body, pointer, touch, image, sound, symbol, environment, and other modalities;
- non-verbal evidence changes the swarm substrate without being falsely translated into language;
- optional local matching across real local users who have completed a profile.

## Run

```bash
node server.mjs
```

Open `http://127.0.0.1:8787`.

## Verify

```bash
npm run verify
```

## Optional personal model seam

```bash
DREAM_MODEL_ENDPOINT=http://127.0.0.1:1234/v1 \
DREAM_MODEL_NAME=my-person-model \
node server.mjs
```

The model is still a language realizer downstream of Synthia's state/cognition path; it is not the state authority.

See `docs/V0.2-RESULTS.md`, `docs/EXECUTABLE-TRACE.md`, and `docs/DONOR-MAP.md`.

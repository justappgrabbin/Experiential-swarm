# Existing HexaSwarm mesh: neural hot loop optimization

Original source: HexaSwarm-Mesh-Source.zip, copied from the user's saved files.
No new rules, field mappings, neural weights, or governing agents. Existing channel
eligibility, propagation, Hebbian learning, decay, weights and morphology remain intact.

Change: count synapses per pair once using a compact typed array; remove repeated
string creation and map lookup during propagation. Same insertion order and division.
Original reference implementation retained in native/tests/fixtures solely for regression.
The current public API does not mutate the synapse map after initialization.

Run from native:
- node test_emergent_net.mjs
- node tests/emergent-net-parity.mjs
- python3 bundle.py
- bash verify-mesh.sh

The neural suite passed 7/7. All 11 existing mesh runner scripts passed.
Parity compared exact activity, serialized weights and net membership at 64, 128,
256 and 512 synthetic units. The benchmark is desktop Node, not phone or browser.
See native/evidence/mesh/emergent-net-parity.log. The existing all-pairs eligibility
graph remains potentially quadratic in memory. No 256 MB end-to-end or browser
frame-time claim. Full field/mesh/morphology integration is not yet accomplished.

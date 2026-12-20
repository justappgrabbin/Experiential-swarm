// the electro-meshnetic field: channels make the meshes, transits wake them, dissonance discombobulates, time puts them to sleep
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { MeshField, dissonanceBetween } from "./mesh_field.js";
const rules = JSON.parse(readFileSync(new URL("./bhantugh_rules.json", import.meta.url)));
const F = new MeshField(rules, { warmTTL: 3 });
// line/color/tone chosen so no line/color/tone harmony happens by accident; only the gate channels connect
F.add("ana", [{ gate: 34, line: 3, color: 2, tone: 4, base: 2, dimension: "Movement" }]);
F.add("ben", [{ gate: 20, line: 5, color: 6, tone: 1, base: 1, dimension: "Design" }]);
F.add("cy",  [{ gate: 10, line: 2, color: 1, tone: 6, base: 3, dimension: "Being" }]);      // line 2 vs ana's 3: dissonant
F.add("football club", [{ gate: 57, line: 1, color: 4, tone: 4, base: 1, dimension: "Space" }]);  // a cell
const s = F.state(), has = (x, y) => s.find(l => l.between.includes(x) && l.between.includes(y));
assert.ok(has("ana", "ben")?.channels.includes("34-20") || has("ana", "ben")?.channels.includes("20-34"), "34 meets 20: channel completes across them");
assert.ok(has("ana", "football club") && has("ben", "football club"), "each member meshes with the club cell through its gate");
assert.ok(has("ana", "cy"), "10-34 completes too");
assert.equal(s.filter(l => l.loaded).length, 0, "nothing is loaded until a transit comes");
assert.deepEqual(dissonanceBetween({ line: 2 }, { line: 3 }).map(d => d.level), ["line"]);
assert.deepEqual(dissonanceBetween({ base: 2 }, { base: 3 }), [], "base has no dissonance rule");
// transit lights gate 34
const t = F.transit([34]);
const woke = t.woke.map(w => w.channels.join()), blocked = t.blocked.map(b => [b.a, b.b].join());
assert.ok(t.woke.length >= 2, "links touching 34 load");
assert.ok(blocked.some(x => x.includes("cy")) && !t.woke.some(w => w.a.startsWith("cy") || w.b.startsWith("cy")), "ana–cy is dissonant: discombobulated, does not load");
assert.ok(!F.state().find(l => l.between.includes("ben") && l.between.includes("football club")).loaded, "ben–club touches no lit gate: stays dormant");
// using a loaded mesh learns (Eq.4); the relationship is never consumed
const before = F.swarm.nodes.get("ana#0").probabilities.get("ben#0");
const used = F.use("ana", "ben", { reward: 1, surprise: 0, novelty: 0.3, stability: 0.6 });
assert.equal(used.ready, 1, "it was already loaded by the transit");
assert.ok(F.swarm.edges.size === F.links.size, "meshes persist after use");
// time passes: loaded links go dormant, meshes stay
for (let i = 0; i < 4; i++) F.tick();
assert.equal(F.state().filter(l => l.loaded).length, 0, "transit passed: all dormant");
assert.equal(F.state().length, F.links.size);
F.transit([20]);
assert.ok(F.state().find(l => l.between.includes("ben") && l.between.includes("football club")).loaded, "a new transit reloads a dormant mesh");
console.log("PASS mesh field: channels make meshes; transits load them; dissonance blocks; tick puts them to sleep; reload works", { before: +before.toFixed(3), woke: t.woke.length, blocked: t.blocked.length });

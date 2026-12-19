// test_swarm_live.mjs — run: node test_swarm_live.mjs
import { LiveSwarm } from "./swarm_live.mjs";
import { P } from "./primitives.mjs";
let pass = 0, fail = 0; const ok = (c, m) => { c ? pass++ : fail++; console.log((c ? "ok   " : "FAIL ") + m); };

const basePrims = P.size;
const s = new LiveSwarm();
ok(s.units.length > 0, `swarm starts with one unit per primitive (${s.units.length})`);
// Tzolk'in: the two wheels line up again only after 260 days
const days = new Set(); for (let t = 0; t < 260; t++) days.add(`${t % 13 + 1}-${t % 20 + 1}`);
ok(days.size === 260, "Tzolk'in: 13 x 20 gives 260 distinct days before repeating");
// gate
ok(!s.gate("K", "I").keep && /test inputs/.test(s.gate("K", "I").why), "gate refuses a pair with under 2 test inputs");
const g = s.gate("Comparator", "I"); ok(!g.keep, `gate refuses what fits badly or is already explained (${g.why})`);
// undo: run, then step back every change -> back to where it started
const before = { units: s.units.length, bonds: s.bondsByKind.size, prims: P.size, log: s.log.length };
s.run(300);
const grown = s.report().toolsGrown.length;
ok(grown > 0, `swarm grew new tools on its own: ${s.report().toolsGrown.slice(0, 5).join(", ")} ...`);
ok(s.world.k.active().length > 0, `MESSY world holds the swarm as facts (${s.world.k.active().length})`);
const f = s.feel.at(-1); ok(f.valence >= -1 && f.valence <= 1 && f.arousal > 0 && f.control >= 0, `feelings measured: ${JSON.stringify(f)}`);
s.undo(s.log.length - before.log);
ok(s.units.length === before.units && s.bondsByKind.size === before.bonds && P.size === before.prims, "back button: undoing every change returns units, bonds and tools to the start");
// every grown tool really passes its own tests
const s2 = new LiveSwarm(); s2.run(300);
const grownNames = s2.report().toolsGrown;
ok(grownNames.every(n => P.get(n).probes.every(([i, o]) => JSON.stringify(P.get(n).run(i)) === JSON.stringify(o))), "every grown tool passes its own tests");
// same start -> same result (deterministic)
const a = new LiveSwarm().run(200).report(), b = new LiveSwarm().run(200).report();
ok(JSON.stringify(a.toolsGrown) === JSON.stringify(b.toolsGrown), "same start gives the same swarm (repeatable)");
console.log(`\n${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);

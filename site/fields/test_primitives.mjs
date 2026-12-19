// test_primitives.mjs — run: node test_primitives.mjs
import { P, check, reducibility } from "./primitives.mjs";
const c = await check(); let bad = 0;
for (const r of c) { if (!r.ok) bad++; console.log(r.ok ? "ok  " : "FAIL", r.name.padEnd(11), "|", r.source, r.err ? " ERR " + r.err : ""); }
console.log(`\n${c.length - bad}/${c.length} primitives give their stated outputs`);
console.log("\nreducibility (chains of one or two other primitives, on the probes):");
for (const r of reducibility()) console.log("  ", r.name.padEnd(11), r.reproducedBy.length ? "REPRODUCED BY " + r.reproducedBy.join(", ") : "not reproduced");
process.exit(bad ? 1 : 0);

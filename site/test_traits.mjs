// every trait on the user's list: (1) comes out of real births by rule, (2) changes what the swarm does, (3) in the direction it says
import { LivingSwarm } from "./living.js"; import { fourCharts } from "./charts.js"; import * as T from "./traits.js"; import { COUPLING } from "./coupling.js"; import { loadRules } from "./resonance_rules.js"; import { CENTERS } from "./address.js";
await loadRules(); let pass = 0, fail = 0; const ok = (c, m) => { c ? pass++ : (fail++, console.log("FAIL", m)); };
const birth = q => fourCharts({ date: `${1950 + q % 60}-${String(1 + q * 7 % 12).padStart(2, "0")}-${String(1 + q * 11 % 28).padStart(2, "0")}`, time: `${String(q * 5 % 24).padStart(2, "0")}:${String(q * 13 % 60).padStart(2, "0")}`, zone: "UTC" });
// (1) reachable from births
const seen = {}, see = (k, v) => (seen[k] ??= new Set()).add(v), N = 260;
for (let q = 0; q < N; q++) { const C = birth(q), D = T.designsOf(C.charts); ok(Object.keys(D).length === 5, "five designs"); for (const [dim, d] of Object.entries(D)) { see("type", d.type); see("authority", d.authority); see("role", d.role); if (d.social) see("social", d.social); see("bedtime", d.bedtime); for (const c of CENTERS) see("centre", c + (d.defined.has(c) ? " defined" : " open")); ok(d.roleWords, "role " + d.role); }
  for (const [dim, c] of Object.entries(C.charts)) for (const a of c.addresses) { const t = T.traitsOf(a, D); ok(t.home === dim, "home"); see("state", t.state); see("sense", t.sense); see("own", t.own); see("brain", t.brainKind); see("mindKind", t.mindKind); for (const k of ["mind", "diet", "environment", "view"]) see(k, t[k].n + t[k].side); } }
const all = (k, list) => { for (const v of list) ok(seen[k]?.has(v), `${k} never appears: ${v}`); }, both = [1, 2, 3, 4, 5, 6].flatMap(n => [n + "left", n + "right"]);
all("type", T.TYPE_NAMES); all("authority", Object.keys(T.AUTHORITY)); all("centre", CENTERS.flatMap(c => [c + " defined", c + " open"])); all("state", ["defined", "bridged", "open"]); all("sense", [1, 2, 3, 4, 5, 6]); all("social", ["Collective", "Communal", "Individualistic", "Self-survival"]);
all("role", ["1/3", "1/4", "2/4", "2/5", "3/5", "3/6", "4/6", "4/1", "5/1", "5/2", "6/2", "6/3"]); all("own", ["mind", "diet", "view", "environment"]); all("bedtime", [true, false]); all("brain", ["Human", "Rave"]); all("mindKind", ["Human", "Rave"]); for (const k of ["mind", "diet", "environment", "view"]) all(k, both);
// (2) each value makes a different swarm: same birth, same seed, only that trait set
const make = async (set, steps = 150, q = 3) => { const C = birth(q), S = new LivingSwarm({ seed: 11 }); for (const a of [...C.charts.Being.addresses, ...C.charts.Movement.addresses]) S.add(a, "person"); await T.giveTraits(S, C.charts);
  for (const u of S.units) { Object.assign(u.traits, { type: "Worker", authority: "life-force", bedtime: false }); set?.(u.traits, u); } for (let i = 0; i < steps; i++) S.step(); return S; };
const sig = S => S.units.map(u => u.x.toFixed(4) + u.y.toFixed(4) + u.health.toFixed(4)).join();
const same = [sig(await make()), sig(await make())]; ok(same[0] === same[1], "same seed, same life");
const families = { type: T.TYPE_NAMES.map(v => [v, t => { t.type = v; }]), authority: Object.keys(T.AUTHORITY).map(v => [v, t => { t.authority = v; }]), social: ["Collective", "Communal", "Individualistic", "Self-survival"].map(v => [v, t => { t.social = v; }]),
  state: ["defined", "bridged", "open"].map(v => [v, t => { t.state = v; }]), centre: CENTERS.flatMap(c => ["defined", "open"].map(s => [c + " " + s, t => { t.center = c; t.state = s; }])), sense: [1, 2, 3, 4, 5, 6].map(v => [T.SENSES[v], t => { t.sense = v; t.mind.n = 3; }]), bedtime: [true, false].map(v => ["bedtime " + v, t => { t.bedtime = v; }]),
  line: [1, 2, 3, 4, 5, 6].map(v => [T.ROLES[v], t => { t.line = v; }]), role: [...["1/3", "1/4", "2/4", "2/5", "3/5", "3/6", "4/6", "4/1", "5/1", "5/2", "6/2", "6/3"]].map(v => [v, t => { t.role = v; }]) };
for (const k of ["mind", "diet", "environment", "view"]) families[k] = [1, 2, 3, 4, 5, 6].flatMap(n => ["left", "right"].map(side => [`${k} ${n} ${side}`, t => { t[k] = { n, side }; }]));
const twins = []; for (const [f, vs] of Object.entries(families)) { const out = new Map(); for (const [name, set] of vs) { const s = sig(await make(set, ["authority", "line", "role"].includes(f) ? 500 : 150)); if (out.has(s)) twins.push(`${f}: ${name} = ${out.get(s)}`); out.set(s, name); } console.log(f.padEnd(12), `${out.size} of ${vs.length} act differently`); }
// innocence has no reason of its own to move, so it is the same on either side; nothing else may be alike
const allowed = x => /mind 6 right = mind 6 left/.test(x); for (const x of twins) allowed(x) ? console.log("  alike by design:", x) : ok(false, "no difference — " + x); pass += twins.filter(allowed).length;
// (3) direction
const avg = (S, f) => S.units.reduce((s, u) => s + f(u), 0) / S.units.length, env = (n, side = "left") => make(t => { t.environment = { n, side }; }, 400);
ok(avg(await env(4), u => u.y) < avg(await env(5), u => u.y) - 0.05, "Mountains live higher than Valleys");
const spread = S => { const x = avg(S, u => u.x), y = avg(S, u => u.y); return avg(S, u => Math.hypot(u.x - x, u.y - y)); };
const acts = async (type, authority) => avg(await make(t => { t.type = type; t.authority = authority; }, 300), u => u.life.acts); const w = await acts("Worker", "life-force"), sp = await acts("Supporter", "life-force"), emo = await acts("Worker", "emotional"), ins = await acts("Worker", "instinct"); console.log("acts in 300 steps — Worker", w.toFixed(0), "Supporter", sp.toFixed(0), "emotional Worker", emo.toFixed(0), "instinct Worker", ins.toFixed(0));
ok(emo < w * 0.6, "emotional waits"); ok(ins < w * 0.6, "instinct acts only at first contacts");
{ const u = { life: { heading: [0, 0] } }, mk = v => [{ o: { health: 1, life: { heading: [v, 0] } }, w: 1 }]; ok(T.DIET[4](null, u, mk(0), "left") > T.DIET[4](null, u, mk(0.006), "left"), "calm eats when it is still"); ok(T.DIET[4](null, u, mk(0.006), "right") > T.DIET[4](null, u, mk(0), "right"), "nervous eats when it is stirred"); }
{ const day = { t: T.TRAITS.DAY / 4 }, night = { t: T.TRAITS.DAY * 3 / 4 }; ok(T.DIET[6](day, 0, 0, "left") > T.DIET[6](night, 0, 0, "left") && T.DIET[6](night, 0, 0, "right") > T.DIET[6](day, 0, 0, "right"), "direct light by day, indirect by night"); }
{ const flow = S => S.units.reduce((s, u) => s + u.life.gave, 0); ok(flow(await make(t => { t.social = "Self-survival"; })) === 0, "self-survival keeps its own"); ok(flow(await make(t => { t.social = "Collective"; })) > 0, "collective shares"); }
// the switch gives the earlier way back
T.TRAITS.ON = false; { const S = await make(null, 60); ok(S.units.every(u => u.life.acts === 0), "off means off"); } T.TRAITS.ON = true;
console.log(`${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);

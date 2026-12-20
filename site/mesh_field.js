// mesh_field.js — the electro-meshnetic field (Celestial's name for it).
// Meshes form where a CHANNEL completes between two people (or a person and a cell such as a club/pod), at any level.
// They are always there; a transit wakes them (warm, loaded) and they go dormant again (offloaded) when it passes.
//
// Which links exist: emergent_net.js channelsBetween — gate channel, line/color/tone harmony, base equal-or-mirror.
// How links wake, fade and learn: swarm-core.mjs (SYNTH_AI_PARTICLE_SWARM_REFERENCE, Kolar Eq.4 + four modulators),
//   used unchanged: persistent edges are never consumed; warm tokens are the "loaded" state and expire into dormancy.
//
// MY CLOSEST UNDERSTANDING (labelled; a correction touches only these lines):
//  - dissonance = line, color or tone one step apart (base excluded, as base has no harmony of the same). A dissonant
//    pair is not a mesh link; while a transit lights it, it "discombobulates": the links between those two units can't
//    warm that tick.
//  - a transit wakes a link when it lights either end's gate.
//  - a particle's kernel is its gate's hexagram mask; its five bits mark the dimension it is read in.
//  - the channel completing IS the consent for the link (swarm-core requires an explicit approval to connect).
import { SemanticSwarm, DIMENSIONS } from "./swarm-core.mjs";
import { loadChannels, channelsBetween } from "./emergent_net.js";
import { maskFromKingWen } from "./kingwen.js";

const STEP = ["line", "color", "tone"];
const pair = (a, b) => (a < b ? `${a}|${b}` : `${b}|${a}`);
const coreKey = (a, b) => [a, b].sort().join("\u241f");   // swarm-core's own pair key (unchanged file)

export function dissonanceBetween(A, B) {
  return STEP.filter(k => A[k] != null && B[k] != null && Math.abs(A[k] - B[k]) === 1).map(k => ({ level: k, between: `${A[k]}-${B[k]}` }));
}

export class MeshField {
  constructor(rules, { warmTTL = 12, seed = 42, memorySlots = 5 } = {}) {
    this.channels = loadChannels(rules);
    this.swarm = new SemanticSwarm({ seed, warmTTL });
    this.memorySlots = memorySlots;
    this.units = new Map();      // particle id -> { owner, unit }
    this.owners = new Map();     // owner (person or cell) -> particle ids
    this.links = new Map();      // pair -> channels between the two units (the mesh)
    this.dissonant = new Map();  // pair -> dissonances
  }
  /** a person or a cell (club / pod): its activations, each {gate, line, color, tone, base, dimension} */
  add(owner, activations) {
    if (this.owners.has(owner)) throw new Error(`already in the field: ${owner}`);
    const ids = activations.map((u, i) => {
      const id = `${owner}#${i}`;
      const bits = Object.fromEntries(DIMENSIONS.map(d => [d, d === u.dimension ? 1 : 0]));
      this.swarm.addParticle({ id, kernel: maskFromKingWen(u.gate), bits, memorySlots: this.memorySlots, address: { ...u } });
      this.units.set(id, { owner, unit: u });
      return id;
    });
    for (const [other, oids] of this.owners) for (const a of ids) for (const b of oids) {
      const A = this.units.get(a).unit, B = this.units.get(b).unit;
      const ch = channelsBetween(this.channels, A, B, { dimension: false });
      if (ch.length) { this.links.set(pair(a, b), ch); this.swarm.connect(a, b, { type: ch.map(c => c.channel).join(" + "), approved: true }); }
      const ds = dissonanceBetween(A, B);
      if (ds.length) this.dissonant.set(pair(a, b), ds);
    }
    this.owners.set(owner, ids);
    return ids;
  }
  /** a transit lights gates: links touching a lit gate load (warm), unless the pair is discombobulated by dissonance */
  transit(gates) {
    const lit = new Set(gates), sw = this.swarm, woke = [], blocked = [];
    for (const [k, ch] of this.links) {
      const [a, b] = k.split("|"), A = this.units.get(a).unit, B = this.units.get(b).unit;
      if (!lit.has(A.gate) && !lit.has(B.gate)) continue;
      if (this.dissonant.has(k)) { blocked.push({ a, b, dissonance: this.dissonant.get(k) }); continue; }
      const key = coreKey(a, b);
      if (sw.warmTokens.has(key) || sw.occupancy(a) >= sw.nodes.get(a).memorySlots || sw.occupancy(b) >= sw.nodes.get(b).memorySlots) continue;
      sw.warmTokens.set(key, { a, b, created: sw.time, expires: sw.time + sw.warmTTL });
      sw.events.push({ time: sw.time, type: "link_prewarmed", a, b, by: "transit" });
      woke.push({ a, b, channels: ch.map(c => c.channel) });
    }
    return { woke, blocked };
  }
  /** time passes: loaded links whose transit has gone expire into dormancy (the mesh itself stays) */
  tick() { return this.swarm.tick({ prewarm: false }); }
  /** use a mesh between two owners: routes over their links, learns from the outcome (Eq.4 + modulators) */
  use(fromOwner, toOwner, feedback) {
    let best = null;
    for (const a of this.owners.get(fromOwner) ?? []) for (const b of this.owners.get(toOwner) ?? []) {
      const r = this.swarm.route(a, b); if (r && (!best || r.length < best.path.length)) best = { a, b, path: r };
    }
    return best ? this.swarm.request(best.a, best.b, { feedback }) : null;
  }
  /** what is loaded now vs dormant, per pair of owners */
  state() {
    const loaded = new Set([...this.swarm.warmTokens.values()].map(t => pair(t.a, t.b))), out = [];
    for (const [k, ch] of this.links) {
      const [a, b] = k.split("|");
      out.push({ between: [this.units.get(a).owner, this.units.get(b).owner], units: [a, b], channels: ch.map(c => c.channel), loaded: loaded.has(k) });
    }
    return out;
  }
}

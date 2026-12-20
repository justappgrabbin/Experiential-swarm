/* SYNTH AI classical semantic particle-swarm reference engine.
   Research-inspired prototype, not a quantum entanglement simulator or a tool executor.
   Zero external dependencies; Node 20+ or modern JS runtimes. */

export const DIMENSIONS = Object.freeze(['Movement', 'Evolution', 'Being', 'Design', 'Space']);
const clamp = (v, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, v));
const norm = p => [...p.values()].reduce((a, b) => a + b, 0);
const key = (a, b) => [a, b].sort().join('\u241f');

/** Kolar et al. Eq. 4: preserve used pre-warmed choices (S),
 *  transfer alpha of unused probability mass to requested cold choices (V),
 *  distribute leftover equally over unused neighbors (U). */
export function updateProbabilities(probabilities, S, V, alpha) {
  if (!(probabilities instanceof Map)) throw new TypeError('probabilities must be a Map');
  if (!(S instanceof Set) || !(V instanceof Set)) throw new TypeError('S and V must be Sets');
  if (!Number.isFinite(alpha) || alpha < 0 || alpha > 1) throw new RangeError('alpha must be in [0,1]');
  for (const n of [...S, ...V]) if (!probabilities.has(n)) throw new Error(`Unknown neighbor ${n}`);
  for (const n of S) if (V.has(n)) throw new Error('S and V must be disjoint');
  if (Math.abs(norm(probabilities) - 1) > 1e-8 && probabilities.size) throw new Error('Inputs not normalized');
  if (V.size === 0) return new Map(probabilities);
  const U = [...probabilities.keys()].filter(n => !S.has(n) && !V.has(n));
  if (U.length === 0) return new Map(probabilities);
  const available = U.reduce((sum, n) => sum + probabilities.get(n), 0);
  const p = new Map(probabilities);
  for (const n of V) p.set(n, probabilities.get(n) + alpha * available / V.size);
  for (const n of U) p.set(n, (1 - alpha) * available / U.length);
  return p;
}

/** Analogue of Mei et al. Eq. 14; contextual values, NOT chemical concentrations.
 * Cross-channel terms let signals interact; timescales prevent instantaneous switching. */
export function evolveModulators(old, signals = {}, dt = 1) {
  const m = old ?? {DA: .5, NA: .15, ACh: .25, HT: .5};
  const reward = clamp(signals.reward ?? 0, -1, 1);
  const surprise = clamp(signals.surprise ?? 0);
  const novelty = clamp(signals.novelty ?? 0);
  const stability = clamp(signals.stability ?? .5);
  const targets = {
    DA: clamp(.5 + .35 * reward + .06 * m.ACh),
    NA: clamp(.08 + .8 * surprise + .06 * m.DA),
    ACh: clamp(.13 + .68 * novelty + .07 * m.NA),
    HT: clamp(.2 + .65 * stability - .04 * m.NA)
  };
  const tau = {DA:4, NA:3, ACh:7, HT:12};
  const next = {};
  for (const k of Object.keys(tau)) next[k] = clamp(m[k] + clamp(dt / tau[k]) * (targets[k] - m[k]));
  return next;
}

/** One modulator can affect several parameters, and each parameter multiple modulators. */
export function modulatedControls(m) {
  return {
    alpha: clamp(.07 * Math.exp(.45 * m.DA + .55 * m.NA + .25 * m.ACh - .35 * m.HT), 0, .3),
    exploration: clamp(.12 + .45 * m.NA + .25 * m.ACh - .12 * m.HT, .05, .85),
    consolidation: clamp(.25 + .5 * m.HT + .2 * m.DA - .15 * m.NA, .05, 1)
  };
}

export class SemanticSwarm {
  constructor({seed = 42, warmTTL = 12} = {}) {
    this.seed = seed >>> 0 || 1;
    this.warmTTL = warmTTL;
    this.time = 0;
    this.nodes = new Map();
    this.edges = new Map();    // persistent relationship graph, never automatically erased
    this.warmTokens = new Map(); // consumable, capacity-bound short-lived readiness
    this.events = [];         // append-only for prototype; use immutable persistence in production
  }
  random() { // seeded xorshift32 for reproducible tests
    let x = this.seed;
    x ^= x << 13; x ^= x >>> 17; x ^= x << 5;
    this.seed = x >>> 0;
    return this.seed / 4294967296;
  }
  addParticle({id, kernel, bits, capabilities = [], memorySlots = 5, address = null}) {
    if (typeof id !== 'string' || !id.trim() || this.nodes.has(id)) throw new Error('Invalid/duplicate particle id');
    if (!Number.isInteger(kernel) || kernel < 0 || kernel > 63) throw new RangeError('kernel must be 0..63');
    if (!bits || DIMENSIONS.some(d => bits[d] !== 0 && bits[d] !== 1)) throw new Error('Five binary projections required');
    if (!Number.isInteger(memorySlots) || memorySlots < 1) throw new Error('memorySlots must be a positive integer');
    const p = {id, kernel, bits: {...bits}, address, capabilities: [...capabilities], memorySlots,
      neighbors:new Set(), probabilities:new Map(), modulators:{DA:.5, NA:.15, ACh:.25, HT:.5}};
    this.nodes.set(id,p);
    this.events.push({time:this.time, type:'particle_registered', id, kernel});
    return p;
  }
  connect(a, b, {type='can-collaborate', approved=false} = {}) {
    if (a === b || !this.nodes.has(a) || !this.nodes.has(b)) throw new Error('Pair must contain two existing particles');
    if (!approved) throw new Error('Explicit owner approval required to authorize an adjacency');
    if (this.edges.has(key(a,b))) return false;
    this.edges.set(key(a,b), {a,b,type,created:this.time,approved:true});
    for (const [u,v] of [[a,b],[b,a]]) {
      const p=this.nodes.get(u);p.neighbors.add(v);
      // Grow topology without erasing learned relative preferences among old neighbors.
      const d = p.neighbors.size;
      const previous = p.probabilities;
      p.probabilities = previous.size === 0
        ? new Map([[v, 1]])
        : new Map([...previous].map(([oldId,oldWeight]) => [oldId, oldWeight * (d-1)/d]));
      if(previous.size) p.probabilities.set(v, 1/d);
    }
    this.events.push({time:this.time,type:'relationship_approved',a,b,relation:type});
    return true;
  }
  occupancy(id) {
    let total=0;
    for (const token of this.warmTokens.values()) if(token.a===id || token.b===id) total++;
    return total;
  }
  choose(p) {
    const r=this.random(); let mass=0; let last;
    for(const [id,weight] of p.probabilities){ mass+=weight;last=id;if(r<mass)return id; }
    return last;
  }
  prewarm() {
    let created=0;
    for(const p of this.nodes.values()) {
      if (!p.neighbors.size || this.occupancy(p.id) >= p.memorySlots) continue;
      const n=this.choose(p), other=this.nodes.get(n), k=key(p.id,n);
      if (this.warmTokens.has(k) || this.occupancy(n)>=other.memorySlots) continue;
      this.warmTokens.set(k,{a:p.id,b:n,created:this.time,expires:this.time+this.warmTTL});
      created++;
      this.events.push({time:this.time,type:'link_prewarmed',a:p.id,b:n});
    }
    return created;
  }
  tick({prewarm=true}={}) {
    this.time++;
    for(const [k,token] of this.warmTokens) if(token.expires<=this.time){
      this.warmTokens.delete(k);
      this.events.push({time:this.time,type:'warm_link_expired',a:token.a,b:token.b});
    }
    return prewarm ? this.prewarm() : 0;
  }
  /** Dijkstra on authorized neighbor relationships; warm paths are cheaper to prepare. */
  route(from,to) {
    if(!this.nodes.has(from)||!this.nodes.has(to))throw new Error('Unknown particle');
    const dist=new Map([[from,0]]),prev=new Map(),done=new Set();
    while(true){
      let u=null,best=Infinity;
      for(const [n,d] of dist)if(!done.has(n)&&d<best){u=n;best=d;}
      if(u===null)break;
      if(u===to)break;
      done.add(u);
      for(const v of this.nodes.get(u).neighbors){
        const step=this.warmTokens.has(key(u,v)) ? .1 : 1;
        const candidate=best+step;
        if(candidate<(dist.get(v)??Infinity)){dist.set(v,candidate);prev.set(v,u);}
      }
    }
    if(!dist.has(to))return null;
    const path=[to]; let cur=to;
    while(cur!==from){cur=prev.get(cur);path.unshift(cur);}
    return path;
  }
  request(from,to,{feedback={reward:0,surprise:0,novelty:0,stability:.5}}={}) {
    const path=this.route(from,to);
    if(!path){this.events.push({time:this.time,type:'unroutable',from,to});return null;}
    const byNode=new Map(path.map(id=>[id,{S:new Set(),V:new Set()}]));
    const prior=[],missing=[];
    for(let i=1;i<path.length;i++){
      const a=path[i-1],b=path[i],k=key(a,b);
      const ready=this.warmTokens.has(k);
      (ready?prior:missing).push([a,b]);
      // Update local policy at both endpoints, using exactly the neighbors on this route.
      for(const [u,v] of [[a,b],[b,a]])byNode.get(u)[ready?'S':'V'].add(v);
      if(ready) this.warmTokens.delete(k); // readiness one-shot, relationship persists
    }
    for(const [id,groups] of byNode){
      const p=this.nodes.get(id);
      p.modulators=evolveModulators(p.modulators,feedback);
      p.probabilities=updateProbabilities(p.probabilities,groups.S,groups.V,modulatedControls(p.modulators).alpha);
    }
    const result={time:this.time,from,to,path,ready:prior.length,onDemand:missing.length,
      // Logical formation cost; NOT wall-clock latency and NOT quantum fidelity.
      simulatedFormationTicks:missing.length};
    this.events.push({type:'route_prepared',...result,feedback:{...feedback}});
    return result;
  }
  snapshot() {
    return {time:this.time,nodes:[...this.nodes.values()].map(p=>({id:p.id,kernel:p.kernel,bits:p.bits,
      capabilities:p.capabilities,memorySlots:p.memorySlots,address:p.address,
      probabilities:Object.fromEntries(p.probabilities),modulators:p.modulators})),
      edges:[...this.edges.values()],warmTokens:[...this.warmTokens.values()],events:[...this.events]};
  }
}

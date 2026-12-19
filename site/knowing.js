// knowing.js — epistemic integrity, metacognition and relational discovery for the swarm.
// Words are the ones in the project's own statement: knowledge, belief, inference, evidence, uncertainty,
// impossibility, limitation, best guess. Nothing here invents a conclusion:
//   • every thing the swarm holds carries HOW it came to hold it (evidence, inference, belief, best guess)
//   • its STANDING is derived from that, never set by hand:
//       knowledge     evidence, and all evidence agrees
//       inference     worked out from other things; never stronger than the weakest thing it rests on
//       belief        told, not checked (everything heard from another intelligence starts here)
//       best guess    the swarm's own guess, labelled as one
//       uncertainty   evidence disagrees — every side is kept, none is chosen
//       impossibility evidence rules it out (only evidence can; a guess or belief never makes something impossible)
//   • nothing is erased: a position, once held, stays held; newer evidence is added beside it (append-only)
// Metacognition = the swarm reading its own standings: what it knows, what it only believes or guesses, what is
// uncertain, and what it was asked and could not answer (its limitations).
// Relational discovery = for a gap, finding which other intelligences on the mesh hold that thing more strongly.
// Kinigami's result labels (kin_physics.js) map in: fixture / validated_acceptance → evidence, oracle → evidence,
// exploratory → best guess, uncertain → uncertainty.

const RANK = { knowledge: 4, inference: 3, belief: 2, "best guess": 1, uncertainty: 0, impossibility: 0, unknown: -1 }
const HOW = new Set(["evidence", "inference", "belief", "guess", "rules out"])

export class Knowing {
  constructor({ name = "swarm", key = "swarm-knowing", store = globalThis.localStorage } = {}) {
    this.name = name; this.key = key; this.store = store
    try { this.log = JSON.parse(store?.getItem(key) || "[]") } catch { this.log = [] }
    this.asked = new Map() // about -> times asked and not answered
  }
  #save() { try { this.store?.setItem(this.key, JSON.stringify(this.log)) } catch {} }

  // hold something. how: evidence | inference | belief | guess | rules out. from: what it rests on (abouts), or who told it
  hold(about, says, how, { from = [], by = null } = {}) {
    if (!HOW.has(how)) throw new Error("how must be one of: " + [...HOW].join(", "))
    const e = { about, says, how, from, by, t: this.log.length }
    this.log.push(e); this.#save(); return e
  }
  // from a Kinigami result label
  holdResult(about, says, label) {
    const how = { fixture: "evidence", validated_acceptance: "evidence", oracle: "evidence", exploratory: "guess", uncertain: null }[label]
    if (how === null) { this.hold(about, says, "evidence"); return this.hold(about, { not: says }, "evidence") } // uncertain: both sides kept
    return this.hold(about, says, how ?? "guess")
  }

  // standing of a thing, derived from everything held about it
  standing(about, seen = new Set()) {
    const all = this.log.filter(e => e.about === about)
    if (!all.length) { this.asked.set(about, (this.asked.get(about) ?? 0) + 1); return { about, standing: "unknown", says: null } }
    const key = v => JSON.stringify(v)
    const ruled = new Set(all.filter(e => e.how === "rules out").map(e => key(e.says)))
    const ev = all.filter(e => e.how === "evidence"), vals = new Map()
    for (const e of ev) vals.set(key(e.says), e.says)
    if (vals.size === 1) { const [k, v] = [...vals][0]; return ruled.has(k) ? { about, standing: "uncertainty", says: [v, { ruledOut: v }] } : { about, standing: "knowledge", says: v } }
    if (vals.size > 1) return { about, standing: "uncertainty", says: [...vals.values()] } // keep every side
    const inf = all.filter(e => e.how === "inference").at(-1)
    if (inf) {
      if (ruled.has(key(inf.says))) return { about, standing: "impossibility", says: inf.says }
      // an inference is never stronger than what it rests on
      seen.add(about)
      const under = inf.from.filter(f => !seen.has(f)).map(f => this.standing(f, seen))
      const weakest = under.reduce((w, s) => RANK[s.standing] < RANK[w] ? s.standing : w, "inference")
      return { about, standing: weakest === "unknown" ? "best guess" : weakest, says: inf.says, restsOn: under.map(s => ({ about: s.about, standing: s.standing })) }
    }
    const told = all.filter(e => e.how === "belief").at(-1)
    if (told) return ruled.has(key(told.says)) ? { about, standing: "impossibility", says: told.says } : { about, standing: "belief", says: told.says, by: told.by }
    const g = all.filter(e => e.how === "guess").at(-1)
    if (g) return ruled.has(key(g.says)) ? { about, standing: "impossibility", says: g.says } : { about, standing: "best guess", says: g.says }
    return { about, standing: "impossibility", says: all.find(e => e.how === "rules out").says }
  }
  // is a particular value impossible? only evidence can say so
  impossible(about, says) { return this.log.some(e => e.about === about && e.how === "rules out" && JSON.stringify(e.says) === JSON.stringify(says)) }

  // METACOGNITION: what do I know, what do I only believe or guess, what is open, what couldn't I answer
  self() {
    const abouts = [...new Set(this.log.map(e => e.about))], by = {}
    for (const a of abouts) { const s = this.standing(a).standing; (by[s] ??= []).push(a) }
    const limits = abouts.filter(a => a.startsWith("can:") && this.standing(a).says === false)
    const gaps = [...this.asked.keys()].filter(a => !abouts.includes(a))
    return { name: this.name, knowledge: by.knowledge ?? [], inference: by.inference ?? [], belief: by.belief ?? [], bestGuess: by["best guess"] ?? [], uncertainty: by.uncertainty ?? [], impossibility: by.impossibility ?? [], limitations: limits, gaps }
  }
  // the swarm saying it in plain words
  describe() {
    const s = this.self(), n = k => s[k].length
    const parts = [`I know ${n("knowledge")} thing${n("knowledge") === 1 ? "" : "s"}`]
    if (n("inference")) parts.push(`infer ${n("inference")}`)
    if (n("belief")) parts.push(`believe ${n("belief")} I was told but haven't checked`)
    if (n("bestGuess")) parts.push(`have ${n("bestGuess")} best guess${n("bestGuess") === 1 ? "" : "es"}`)
    if (n("uncertainty")) parts.push(`am uncertain about ${s.uncertainty.slice(0, 3).join(", ")}`)
    if (s.limitations.length) parts.push(`can't yet: ${s.limitations.map(a => a.slice(4)).slice(0, 3).join(", ")}`)
    if (s.gaps.length) parts.push(`was asked and don't know: ${s.gaps.slice(0, 3).join(", ")}`)
    return parts.join("; ") + "."
  }

  // RELATIONAL DISCOVERY: who on the mesh holds this more strongly than I do?
  seek(about, peers) {
    const mine = RANK[this.standing(about).standing]
    return peers.filter(p => p !== this).map(p => ({ peer: p, ...p.standing(about) })).filter(r => RANK[r.standing] > mine).sort((a, b) => RANK[b.standing] - RANK[a.standing])
  }
  // take it from a peer: secondhand is belief here until checked, whatever it was there
  learnFrom(peer, about) {
    const s = peer.standing(about); if (s.standing === "unknown") return null
    return this.hold(about, s.says, "belief", { by: peer.name })
  }
}

// Knowing above remains the legacy observer. Paths are independently branchable.
import {places,add,total,cycle} from './maya.js'
import {format} from './transition.js'
const encode=(k,v)=>v instanceof Set?{$set:[...v]}:v
const decode=(k,v)=>v?.$set?new Set(v.$set):v
export class PathMemory{
 constructor(owner,initial){
  if(!owner)throw Error('owner required')
  this.owner=owner;this.events=[];this.count=places(0)
  this.zero={owner,ref:owner+'/0',address:format(initial.state),gate:initial.state.gate}
  this.occupied={...this.zero,state:{...initial.state},context:{...initial.context,head:this.zero.ref},relationships:[],condition:{},projections:{}}
  this.initial=this.occupied
 }
 observe(condition,relationships,projections){
  this.occupied={...this.occupied,condition,relationships,projections}
 }
 witness(){const {owner,ref,address,gate}=this.occupied;return {owner,ref,address,gate,previous:this.events.at(-1)?.before.gate??null,via:this.events.at(-1)?.parent??null}}
 complete(result){
  const before=this.occupied
  if(result.fired==='hold')return null
  if(result.context.head!==before.ref||result.context.tick!==before.context.tick+1||
    result.echo&&result.echo.self.address!==before.address)throw Error('stale or incomplete transition')
  const count=add(this.count,places(1)),ref=this.owner+'/'+(this.events.length+1)
  const after={...before,ref,address:result.address,gate:result.state.gate,state:result.state,
    context:{...result.context,head:ref},projections:{},relationships:result.echo?[result.echo.binding]:[],condition:{fired:result.fired}}
  const entry={ref,parent:before.ref,before,after,elapsed:count,cycle:cycle(total(count)),echo:result.echo,why:result.why,delta:result.whatChanged}
  this.events.push(entry);this.occupied=after;this.count=count;return entry
 }
 seek(i){
  if(!Number.isInteger(i)||i<0||i>this.events.length)throw RangeError('unrecorded time')
  return i?this.events[i-1].after:this.initial
 }
 *trace(i=this.events.length){this.seek(i);while(i)yield this.events[--i]}
 channel(i){
  const e=this.events[i-1];if(!e?.echo?.binding)throw Error('no completed binding')
  return {id:e.ref,scale:1,from:e.before.address,to:e.after.address,dependencies:e.echo.binding.needs}
 }
 save(){return JSON.stringify({owner:this.owner,initial:this.initial,events:this.events.map(({before,...e})=>({...e,observed:[before.condition,before.relationships,before.projections]})),occupied:this.occupied},encode)}
 static restore(raw){
  const x=JSON.parse(raw,decode),m=new PathMemory(x.owner,x.initial)
  m.initial=m.occupied=x.initial
  for(const {observed,...e} of x.events){
   if(e.parent!==m.occupied.ref||total(e.elapsed)!==BigInt(m.events.length+1)||e.after.address!==format(e.after.state)||e.ref!==m.owner+'/'+(m.events.length+1)||e.ref!==e.after.ref)throw Error('broken path')
   m.observe(...observed);m.events.push({...e,before:m.occupied});m.occupied=e.after;m.count=e.elapsed
  }
  if(x.occupied.ref!==m.occupied.ref||x.occupied.address!==m.occupied.address)throw Error('broken head')
  m.observe(x.occupied.condition,x.occupied.relationships,x.occupied.projections)
  return m
 }
}

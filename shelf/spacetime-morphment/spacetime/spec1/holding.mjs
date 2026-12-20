// Intake is provisional until all thirteen fields are known and verified.
// Held trace is not a canonical world node; it cannot be visited by outside entities.
import {address,canonical,deepFreeze} from './engine.mjs';
const clone=x=>structuredClone(x),hex=b=>[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('');
export async function sha256(s){return hex(await globalThis.crypto.subtle.digest('SHA-256',new TextEncoder().encode(s)));}
export function geometricConfidence(components,reference){
 if(!Array.isArray(components)||!Array.isArray(reference)||components.length!==reference.length||components.length===0)throw Error('component vectors required');
 // Vector-wise positive cosine; scalar sign agreement is not component strength.
 return components.map((v,i)=>{const w=reference[i];if(!Array.isArray(v)||!Array.isArray(w)||!v.length||v.length!==w.length||!v.every(Number.isFinite)||!w.every(Number.isFinite))throw Error('explicit equal-length vectors required');
 const a=Math.hypot(...v),b=Math.hypot(...w);return a&&b?Math.max(0,Math.min(1,v.reduce((sum,x,j)=>sum+x*w[j],0)/(a*b))):0;});
}
export function threshold(verifiedExperienceCount,{base=.90,decay=.000001,floor=.50}={}){
 if(!Number.isSafeInteger(verifiedExperienceCount)||verifiedExperienceCount<0||![base,decay,floor].every(Number.isFinite)||floor<0||base>1||floor>base||decay<0)throw Error('actual aggregate experience count required');
 return Math.max(floor,base-verifiedExperienceCount*decay);
}
export class HoldingQueue {
 #events=[];
 async hold({components,reference,originatingEntity,holdingAddress,timestamp}){
  if(!originatingEntity||!timestamp)throw Error('origin and timestamp required');
  const coordinate=address(holdingAddress); // address of holding region, not fabricated address for residue
  const confidence=geometricConfidence(components,reference),residue_hash=await sha256(JSON.stringify({components,confidence}));
  const key=residue_hash+':'+this.#events.length;
  const r=deepFreeze({type:'held',queue_key:key,address:coordinate,originatingEntity,timestamp,residue_hash,confidence,status:'awaiting_clarification'});this.#events.push(r);return clone(r);
 }
 inspect(key,entity){const r=this.#events.filter(e=>e.queue_key===key).at(-1);return r?.originatingEntity===entity?clone(r):null;}
 release({key,entity,completedAddress,verifiedExperienceCount,timestamp,version,verified}){
  const r=this.inspect(key,entity);if(!r||r.status==='released'||verified!==true)return {released:false};
  let coordinate;try{coordinate=address(completedAddress);}catch{return {released:false};}
  if(!r.confidence.every(c=>c>=threshold(verifiedExperienceCount)))return {released:false};
  const next=deepFreeze({...r,type:'released',status:'released',address:coordinate,version,timestamp});this.#events.push(next);return {released:true,address:clone(coordinate)};
 }
 history(){return clone(this.#events);}
}
// Hub-facing outcome records deliberately contain only coarse public counts.
// No individual identifiers, timestamps, content fingerprints, full addresses, or origin context.
export function aggregatePublicOutcomes(events,minSamples=5){
 if(!Number.isInteger(minSamples)||minSamples<2)throw Error('minimum cohort required');
 const groups=new Map();
 for(const e of events){if(!Number.isInteger(e.gate)||e.gate<1||e.gate>64||!['held','released'].includes(e.outcome))throw Error('invalid abstract outcome');
  const x=groups.get(e.gate)??{gate:e.gate,held:0,released:0};x[e.outcome]++;groups.set(e.gate,x);}
 return [...groups.values()].filter(x=>x.held+x.released>=minSamples).sort((a,b)=>a.gate-b.gate);
}

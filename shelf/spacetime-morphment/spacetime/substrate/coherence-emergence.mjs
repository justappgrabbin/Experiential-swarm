/** Coherence-to-neural FORMATION ADAPTER for the user's existing Synthia swarm.
 * Does not create a new state space or new VM. All state comes from the existing
 * positional ledger and append-only journal. Network weights are reconstructed
 * from observed particle movement relations, not saved as giant JSON.
 *
 * Three scales are an EXPERIMENTAL TESTABLE RULE, not a physical law:
 *   L1: local moving-neighbor vector agreement (interference at level 1)
 *   L2: within-origin collective vector agreement
 *   L3: agreement among independently derived dimensional vectors
 * A bounded, relation-weighted dense network is synthesized ONLY if all three
 * pass. It is executed by the existing primitive execution VM; after decoherence
 * it is unavailable. No workers, cloud models, eval, or background loops.
 */
import {composeDenseFormation,executeNeuralFormation} from '../donors/neural/neural-formation-adapter.mjs';
import {dimensionalIdentity} from '../state/spec-locked-dimensional-relations.mjs';
import {SOURCE_PAGES,SOURCE_PAGES_PROVENANCE} from './dimensional-source-pages.mjs';
const ORDER=Object.freeze(['Movement','Evolution','Being','Design','Space']);
const NATO=Object.freeze({A:'Alfa',B:'Bravo',C:'Charlie',D:'Delta',E:'Echo',F:'Foxtrot',G:'Golf',H:'Hotel',I:'India',J:'Juliett',K:'Kilo',L:'Lima',M:'Mike',N:'November',O:'Oscar',P:'Papa',Q:'Quebec',R:'Romeo',S:'Sierra',T:'Tango',U:'Uniform',V:'Victor',W:'Whiskey',X:'X-ray',Y:'Yankee',Z:'Zulu'});
const clamp=x=>Math.max(0,Math.min(1,x));
const mag=v=>Math.hypot(v.x,v.y);
const unit=v=>{const m=mag(v);return m>1e-8?{x:v.x/m,y:v.y/m}:null;};
const dot=(a,b)=>a.x*b.x+a.y*b.y;
const similarity=(a,b)=>clamp((dot(a,b)+1)/2);
const mean=xs=>xs.length?xs.reduce((a,b)=>a+b,0)/xs.length:0;
function pairScore(xs){
 // Algebraically identical to averaging (1 + a·b)/2 over all pairs, in O(n).
 const n=xs.length;if(n<2)return {score:0,pairs:0};
 const sx=xs.reduce((sum,x)=>sum+x.x,0),sy=xs.reduce((sum,x)=>sum+x.y,0);
 return {score:clamp(.5+.5*(sx*sx+sy*sy-n)/(n*(n-1))),pairs:n*(n-1)/2};
}
function scaleInput(participant,{history,coords}){
 const ids=new Set(participant);
 // Most recent TWO real observations of coordinates; no synthetic velocity.
 const tracks=new Map();
 for(let i=history.length-1;i>=0;i--){const e=history[i];if(e.type!=='particle-coordinate'||!ids.has(e.payload?.id))continue;
  const track=tracks.get(e.payload.id)??[];if(track.length<2)track.push(e.payload.point);tracks.set(e.payload.id,track);
  if([...tracks.values()].filter(x=>x.length>=2).length===ids.size)break;
 }
 return participant.map(id=>{
  const t=tracks.get(id)??[];if(t.length<2||!coords.has(id))return {id,point:coords.get(id)??null,direction:null};
  return {id,point:coords.get(id),direction:unit({x:t[0].x-t[1].x,y:t[0].y-t[1].y})};
 });
}
function validateOrder(order){if(!Array.isArray(order)||order.length<1||order.length>5||new Set(order).size!==order.length||order.some(d=>!ORDER.includes(d)))throw new RangeError('sequence must be 1 to 5 unique source-defined dimensional identities');return [...order];}
function validateSettings(opts){const defaults={localRadius:0.42,threshold:0.75,minMoving:6,minDimensions:3,minPerDimension:2};const c={...defaults,...opts};
 for(const [n,v] of Object.entries(c))if(!Number.isFinite(v)||v<=0)throw new RangeError('invalid coherence setting: '+n);
 if(c.threshold>1)throw new RangeError('threshold exceeds 1');for(const k of ['minMoving','minDimensions','minPerDimension'])if(!Number.isInteger(c[k]))throw new RangeError('integer required: '+k);return c;}
export class CoherenceEmergence {
 constructor(living,{settings={}}={}){
  if(!living?.swarm?.state?.ledger||!living?.swarm?.journal?.entries||!living?.forms)throw new TypeError('living existing Synthia substrate required');
  this.living=living;
  this.settings=validateSettings(settings);
 }
 /** Read-only: does NOT append events to the authoritative journal. */
 measure({particleIds=null,sequence=['Being','Movement','Space','Design','Evolution']}={}){
  sequence=validateOrder(sequence);
  const p=this.living.forms._projection(), ledger=this.living.swarm.state.ledger;
  const ids=particleIds??[...p.coords.keys()].sort();
  if(!Array.isArray(ids)||new Set(ids).size!==ids.length||ids.some(id=>!ledger.get(id)||!p.coords.has(id)))throw new Error('particleIds must be distinct registered geometric particles');
  const active=ids.filter(id=>p.active.get(id)!==false);
  const tracks=scaleInput(active,{history:this.living.swarm.journal.entries,coords:p.coords});
  const moving=tracks.filter(x=>x.direction);
  const byDimension=new Map(ORDER.map(d=>[d,[]]));
  for(const t of moving)byDimension.get(ledger.get(t.id).dimension).push(t);
  // L1: bounded spatial neighborhood pairs. Local interference does not require cross-dimensional agreement.
  const radius=this.settings.localRadius, buckets=new Map(),key=(i,j)=>`${i}:${j}`;
  for(let i=0;i<moving.length;i++){const t=moving[i],x=Math.floor(t.point.x/radius),y=Math.floor(t.point.y/radius),k=key(x,y);if(!buckets.has(k))buckets.set(k,[]);buckets.get(k).push(i);}
  let localSum=0,localPairs=0;
  for(let i=0;i<moving.length;i++){
   const a=moving[i],gx=Math.floor(a.point.x/radius),gy=Math.floor(a.point.y/radius);let visited=0;
   // 24 local interactions per moving unit, max; avoids dense all-pairs freeze.
   for(let dx=-1;dx<=1&&visited<24;dx++)for(let dy=-1;dy<=1&&visited<24;dy++){
    const bList=buckets.get(key(gx+dx,gy+dy))??[];
    for(const j of bList){if(j===i)continue;const b=moving[j];
     if(Math.hypot(a.point.x-b.point.x,a.point.y-b.point.y)<=radius){localSum+=similarity(a.direction,b.direction);localPairs++;visited++;if(visited>=24)break;}
    }
   }
  }
  const l1={score:localPairs?localSum/localPairs:0,evidencePairs:localPairs,meaning:'bounded local-neighbor vector agreement'};
  const origins=[];
  for(const d of ORDER){const group=byDimension.get(d);if(group.length<this.settings.minPerDimension)continue;
   const agreement=pairScore(group.map(x=>x.direction));
   const vector=unit({x:mean(group.map(x=>x.direction.x)),y:mean(group.map(x=>x.direction.y))});
   if(vector)origins.push({dimension:d,ids:group.map(x=>x.id),vector,withinScore:agreement.score,evidencePairs:agreement.pairs});
  }
  const l2={score:mean(origins.map(o=>o.withinScore)),evidencePairs:origins.reduce((s,o)=>s+o.evidencePairs,0),qualifyingDimensions:origins.length,meaning:'within-dimension collective agreement'};
  const l3a=pairScore(origins.map(o=>o.vector));
  const l3={score:l3a.score,evidencePairs:l3a.pairs,meaning:'between-dimension vector relationship agreement'};
  const levels=[l1,l2,l3];const thresholds=levels.map((s,i)=>s.score>=this.settings.threshold&&s.evidencePairs>0&&(i!==1||origins.length>=this.settings.minDimensions));
  const admissible=moving.length>=this.settings.minMoving&&origins.length>=this.settings.minDimensions;
  const coherent=admissible&&thresholds.every(Boolean);
  const originMap=new Map(origins.map(o=>[o.dimension,o]));
  // Full 5x5 ordered positional measure. No fabricated gate, macro/micro or arc address.
  const perspectives=ORDER.map(from=>ORDER.map(to=>{
    const a=originMap.get(from),b=originMap.get(to);
    return {from,to,address:`${from[0]}/${to[0]}`,quality:a&&b?similarity(a.vector,b.vector):null};
  }));
  const symbols=new Map();for(const e of this.living.swarm.journal.entries)if(e.type==='substrate-primitive')symbols.set(e.payload.id,e.payload.symbol);
  const parts=sequence.map((d,index)=>{
   const o=originMap.get(d), meta=dimensionalIdentity(d);
   const named=ids.filter(id=>ledger.get(id).dimension===d);
   const letterRefs=named.map(id=>{
    const symbol=symbols.get(id)??null;return {id,symbol,nato:typeof symbol==='string'?NATO[symbol.toUpperCase()]??null:null};
   });
   return {index,dimension:d,question:meta.question,term:meta.term,sourceIds:named,letters:letterRefs,coherence:o?.withinScore??null,vector:o?.vector??null};
  });
  const pages=ORDER.map(d=>({
   dimension:d,origin:dimensionalIdentity(d),sourcePage:structuredClone(SOURCE_PAGES[d]),
   sourceIds:ids.filter(id=>ledger.get(id).dimension===d),
   macro:ORDER.map(to=>({address:`${d[0]}:${to[0]}`,perspective:to,sourceNature:SOURCE_PAGES[d].macro,measure:perspectives[ORDER.indexOf(d)][ORDER.indexOf(to)].quality,
    functionsStatus:'undetermined from supplied source page'})),
   micro:ORDER.map(to=>({address:`${d[0]}:${to[0]}`,perspective:to,humanExpression:SOURCE_PAGES[d].micro,measure:perspectives[ORDER.indexOf(d)][ORDER.indexOf(to)].quality,
    functionsStatus:'undetermined from supplied source page'})),
   source:SOURCE_PAGES_PROVENANCE
  }));
  return {coherent,neuralEligible:coherent,sequence,levels,interference:{level1:1-l1.score,level3:1-l3.score},
   constraints:{...this.settings},movingCount:moving.length,particleCount:active.length,observedDimensionCount:origins.length,
   partialSequences:parts,perspectives,pages,originVectors:origins,reason:coherent?'three-observed-levels-coherent':!admissible?'insufficient-observations':'coherence-below-threshold',
   source:'existing Synthia ledger/journal; experimental three-level coherence formation rule'};
 }
 /** The neural formation is derived from current relations and EXECUTED by the existing VM.
  * It is not a permanently running neural service. No trained photorealistic model is claimed.
  */
 async step(options={}){
  const measure=this.measure(options), journal=this.living.swarm.journal;
  const last=[...journal.entries].reverse().find(e=>e.type==='coherence-neural-transition');
  const wasActive=last?.payload.active??false;
  if(measure.coherent!==wasActive){
   journal.append('coherence-neural-transition',{active:measure.coherent,levels:measure.levels.map(x=>Number(x.score.toFixed(5))),
    moving:measure.movingCount,reason:measure.reason,sequence:measure.sequence});
  }
  if(!measure.coherent)return {status:'inactive',formed:false,measurement:measure,output:null};
  const origin=new Map(measure.originVectors.map(o=>[o.dimension,o]));
  // Each source dimension contributes independently to all other dimensional perspectives.
  const weights=ORDER.map(from=>ORDER.map(to=>{
   const a=origin.get(from),b=origin.get(to);return a&&b?Number((similarity(a.vector,b.vector)*(from===to?1:0.25)).toFixed(6)):0;
  }));
  const inputs=ORDER.map(d=>Number((origin.get(d)?.withinScore??0).toFixed(6)));
  const formation=composeDenseFormation({id:'relation-derived-coherence-net',address:{origin:'existing-ledger',sequence:measure.sequence,rule:'experimental-three-level'},layers:[{weights,bias:Array(5).fill(0),activation:'tanh'}]});
  const result=await executeNeuralFormation(this.living.swarm.vm,formation,inputs);
  const output=Object.fromEntries(ORDER.map((d,i)=>[d,result.output[i]]));
  // Compact journal: no weight matrices, inference traces or giant JSON blobs.
  journal.append('coherence-neural-execution',{dimensions:measure.observedDimensionCount,sequence:measure.sequence,output:ORDER.map(d=>Number(output[d].toFixed(6)))});
  return {status:'emergent',formed:true,measurement:measure,output,origin:'relation-derived-in-existing-primitive-VM'};
 }
}
export {ORDER as DIMENSION_ORDER};

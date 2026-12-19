import {ReproductiveSwarm} from './reproduction.mjs';
import {zipStore,presentationFor} from './exports.mjs';
import {bodyAgents,pulseBody,skinFormation,decodeMovement} from './formation3d.mjs';
import {ProjectEvolution} from './project.mjs';
import {address as completeAddress,canonical as addressKey,Notebook} from '../spec1/engine.mjs';
import {PhaseSpaceEngine} from '../donors/user-phase/engine/v2/phase_space_engine.js';
import {LivingSubstrate} from '../substrate/living-substrate.mjs';
import {DiseminerMemory,AutoLingMemory} from '../donors/ato/klein-tools.mjs';
import {fragment,equivalent,classes,atomicWithin} from './relations.mjs';
import {evaluate,transferDirections,selectPolicy,updatePolicy} from './reward.mjs';
import {makeMesh,meshMetrics,entitySVG,meshOBJ,animationMetrics,soundTrace,imdctOverlap} from './media.mjs';
import {extract,buildPremise,simulate,turn,initialAdventure,novelHTML,ACTIONS,GENRES} from './story.mjs';
import {RULES} from '../source-preserved/bantu-spacetime-rules.js';
import {DIMENSIONS,presentParts} from '../source-preserved/black-book-lexicon.js';
export {GENRES,ACTIONS,entitySVG,meshOBJ,novelHTML,imdctOverlap,Notebook,zipStore,presentationFor,decodeMovement};
const copy=x=>structuredClone(x);
const stable=v=>JSON.stringify(v,(_k,x)=>x&&typeof x==='object'&&!Array.isArray(x)?Object.fromEntries(Object.entries(x).sort(([a],[b])=>a.localeCompare(b))):x);
const limit=(n,min,max)=>Math.max(min,Math.min(max,n));
const rulesFor=length=>[
 {id:'narrative-progress',hard:true,formula:{op:'eventually',start:0,end:length-1,arg:{op:'ge',metric:'progress',value:.45}}},
 {id:'energy-never-negative',hard:true,formula:{op:'always',start:0,end:length-1,arg:{op:'ge',metric:'energy',value:0}}},
 {id:'persistent-entities',hard:true,formula:{op:'always',start:0,end:length-1,arg:{op:'ge',metric:'identity',value:1}}},
 {id:'mesh-integrity',hard:true,formula:{op:'always',start:0,end:length-1,arg:{op:'ge',metric:'integrity',value:1}}},
 {id:'animation-continuity',hard:true,formula:{op:'always',start:0,end:length-1,arg:{op:'ge',metric:'continuity',value:1}}},
 {id:'narrative-variety-proxy',formula:{op:'eventually',start:0,end:length-1,arg:{op:'ge',metric:'variety',value:.5}}}
];
function fingerprint(value){
 const s=stable(value);let a=2166136261,b=0x9e3779b9;
 for(let i=0;i<s.length;i++){a=Math.imul(a^s.charCodeAt(i),16777619);b=Math.imul(b^s.charCodeAt(i),2246822519);}
 return (a>>>0).toString(16).padStart(8,'0')+(b>>>0).toString(16).padStart(8,'0');
}
const allowedGenres=Object.keys(GENRES);
const learnedKind=k=>['text','research','code'].includes(k);
function learnWholeSource(text){
 const temporary=new DiseminerMemory();temporary.ingest(text); // actual recovered token + neighborhood implementation
 // Sparse retained associations are a memory budget, not a rule about what can exist.
 return [...temporary.vectors].map(([term,v])=>[term,[...v].sort((a,b)=>b[1]-a[1]||a[0].localeCompare(b[0])).slice(0,12)]);
}
function restoreAssociations(memory,record){
 if(!record.associations){memory.ingest(record.excerpt,{source:record.id});return;}
 for(const [term,pairs] of record.associations){const v=memory.vectors.get(term)??new Map();for(const [other,count] of pairs)v.set(other,(v.get(other)??0)+count);memory.vectors.set(term,v);}
}
export class SemanticSpacetime {
 constructor(substrate=new LivingSubstrate()){
  this.substrate=substrate;
  // Existing journal is the sole persistent record. Maps are discardable projections.
  this.journal=substrate.swarm.journal;
  this.project=new ProjectEvolution({journal:this.journal});
  this.reproduction=new ReproductiveSwarm(this);
  this.diseminer=new DiseminerMemory();this.ling=new AutoLingMemory();
  this.ling.learn({id:'property',relation:'HAS_PROPERTY',pattern:['$object','is','$property'],template:'$object is $property'});
  for(const s of this.sources())if(learnedKind(s.kind))restoreAssociations(this.diseminer,s);
 }
 static restore(cp){return new SemanticSpacetime(LivingSubstrate.restore(cp));}
 checkpoint(){return this.substrate.checkpoint();}
 rows(type){return this.journal.entries.filter(e=>e.type==='spacetime:'+type).map(e=>e.payload);}
 emit(type,data){return this.journal.append('spacetime:'+type,data);}
 sources(){return this.rows('source');}
 entities(){const m=new Map();for(const e of this.rows('entity'))m.set(e.id,e);return [...m.values()];}
 worlds(){return this.rows('world');}
 bindAddress(id,value,evidence){
  if(!this.substrate.swarm.state.ledger.get(id)||typeof evidence!=='string'||!evidence.trim())throw Error('registered entity and addressing evidence required');
  const a=completeAddress(value),key=addressKey(a),existing=this.rows('address-binding');
  if(existing.some(r=>r.key===key&&r.id!==id))throw Error('address already bound');
  if(existing.some(r=>r.id===id&&r.key===key))return a;
  this.emit('address-binding',{id,address:a,key,evidence});return a;
 }
 coordinate(id){
  const records=this.journal.entries.filter(e=>e.type.startsWith('spacetime:')&&(e.payload.id===id||e.payload.from===id||e.payload.to===id||e.payload.sourceId===id));
  return {id,firstTick:records[0]?.sequence??null,lastTick:records.at(-1)?.sequence??null,neighbors:this.rows('relation').filter(r=>r.from===id||r.to===id),index:id,
   position:this.substrate.swarm.state.ledger.get(id)?.position??null,dimensionalAddress:this.rows('address-binding').filter(r=>r.id===id).at(-1)?.address??null,ontologyStatus:'no unverified gate or birth-derived fields assigned'};
 }
 link(from,relation,to){if(!from||!relation||!to)throw Error('invalid adjacency');this.emit('relation',{from,relation,to});}
 register(id,dimension,value){if(!this.substrate.swarm.state.ledger.get(id))this.substrate.register({id,dimension,value});}
 ingest({name,kind,text='',features=null,contentDigest=null}){
  if(typeof name!=='string'||!name||!['text','research','image','asset','program','code'].includes(kind))throw Error('unsupported source');
  if(typeof text!=='string'||text.length>2000000)throw Error('source text exceeds 2M character intake budget; split it into sections');
  const digest=contentDigest??fingerprint([kind,text,features]),id='source-'+fingerprint([kind,digest]);
  const prior=this.sources().find(s=>s.id===id);if(prior){if(prior.digest!==digest)throw Error('digest collision');return {...prior,duplicate:true};}
  const excerpt=text.slice(0,20000),analysis=text?extract(text):null;
  const associations=learnedKind(kind)&&text?learnWholeSource(text):null;
  const row={id,name,kind,digest,excerpt,analysis,features,associations,textLength:text.length,retainedExcerptLength:excerpt.length,operational:kind==='program'?'pending-execution-tests':'data-only'};
  this.register(id,'Being',{kind,name,digest});this.emit('source',row);
  if(learnedKind(kind)){restoreAssociations(this.diseminer,row);for(const t of analysis.terms.slice(0,20)){
   const token='term-'+fingerprint(t.term);this.register(token,'Evolution',t.term);this.link(id,'contains',token);
  }}
  return row;
 }
 recognize(term){return {term,neighbors:this.diseminer.neighbors(term,{limit:10}),method:'recovered Klein DiseMiner observed co-occurrence cosine'};}
 // User state and nested phase histories never define system coordinates.
 recordUserPhase({userId,phaseId,observation}){
  if(typeof userId!=='string'||!userId||typeof phaseId!=='string'||!phaseId||!observation||typeof observation!=='object')throw Error('user/phase observation required');
  const previous=this.rows('user-phase').filter(r=>r.userId===userId&&r.phaseId===phaseId).at(-1);
  const step=(previous?.step??-1)+1;
  let transformation=null;if(Array.isArray(observation.vector)&&observation.vector.length&&observation.vector.length<=256&&observation.vector.every(Number.isFinite)){const engine=new PhaseSpaceEngine();engine.tick=step;transformation=engine.compose({vector:copy(observation.vector)});}
  const event={userId,phaseId,step,observation:copy(observation),transformation};
  this.emit('user-phase',event);return event;
 }
 userState(userId){const rows=this.rows('user-phase').filter(e=>e.userId===userId),phases=Object.create(null);for(const e of rows)(phases[e.phaseId]??=[]).push(e);return {userId,phaseSpaces:phases};}
 operationalDiscovery(){
  const input='scalar',output='scalar',ops=[fragment('add-two',input,output,x=>x+2),fragment('increment-twice',input,output,x=>(x+1)+1),fragment('multiply-two',input,output,x=>x*2)];
  const contexts=[0,1,2,3].map(x=>({id:'sample-'+x,from:input,to:output,input:x,measure:y=>limit(y/8,0,1)}));
  const equivalence=equivalent(ops[0],ops[1],contexts);
  const result={equivalence,classes:classes(ops,contexts),atomic:atomicWithin([.25,.5],[[.125,.25]]),scope:'finite operational demonstration; no universal equivalence inferred'};
  this.emit('operational-discovery',result);return result;
 }
 growEntity({sourceId,entityId=null}={}){
  const source=this.sources().find(s=>s.id===sourceId);if(!source)throw Error('source identity required');
  const entities=this.entities(),prior=entityId?entities.find(e=>e.id===entityId):null;if(entityId&&!prior)throw Error('unknown entity');
  if(prior?.absorbed.includes(sourceId))return prior;
  const id=prior?.id??'entity-'+fingerprint(sourceId),absorbed=[...(prior?.absorbed??[]),sourceId];
  // Geometry is operational and measured, not invented Human Design coordinates.
  const motifs=source.analysis?.terms?.length??(source.features?.edgeDensity?Math.round(source.features.edgeDensity*10):4);
  const mesh=makeMesh({segments:Math.min(24,6+absorbed.length*2),radius:1+Math.min(.7,motifs/80),height:1.5+Math.min(.7,absorbed.length*.1)});
  const m=meshMetrics(mesh);if(!m.integrity)throw Error('mesh fails cohesion');
  if(!prior){this.register(id,'Being',{kind:'cohesive entity'});}
  // Retain every absorbed unit in positional ledger and graph; entity ID never changes.
  this.substrate.place({subjectId:sourceId,frameId:id,slot:'Arc-second'});
  this.link(sourceId,'absorbed-by',id);
  const agents=bodyAgents({...source,address:this.coordinate(sourceId).dimensionalAddress},prior?.formation?.agents??[]);
  const f=pulseBody(agents,12,{tick:prior?.formation?.tick??0,contacts:prior?.formation?.contacts??[]});
  this.logFormation(id,f);
  const e={id,revision:(prior?.revision??0)+1,absorbed,mesh,metrics:m,formation:{agents:f.agents,bonds:f.bonds,tick:f.tick,contacts:f.contacts}};this.emit('entity',e);return e;
 }
 logFormation(id,f){
  this.emit('movement',{id,fromTick:f.tick-f.steps,toTick:f.tick,frames:f.movement});
  for(const event of f.events){
   const units=event.agents.map(k=>f.agents.find(a=>a.id===k));
   const terms=units.map(a=>this.sources().find(s=>s.id===a?.sourceId)?.analysis?.terms?.map(t=>t.term)??[]);
   const shared=terms[0]?.filter(t=>terms[1]?.includes(t))??[];
   this.emit('encounter',{entityId:id,...event,sourceIds:units.map(a=>a?.sourceId),sharedTerms:shared});
  }
 }
 pulseEntity(id,steps=12){
  const entity=this.entities().find(e=>e.id===id);if(!entity?.formation)throw Error('form an entity first');
  if(!Number.isInteger(steps)||steps<1||steps>1000)throw Error('choose a batch of 1–1000 ticks');
  const f=pulseBody(entity.formation.agents,steps,entity.formation);
  this.logFormation(id,f);
  const e={...entity,formation:{agents:f.agents,bonds:f.bonds,tick:f.tick,contacts:f.contacts}};this.emit('entity',e);return e;
 }
 entity3D(id,options){const e=this.entities().find(e=>e.id===id);if(!e?.formation)throw Error('formation unavailable');return skinFormation(e.formation.agents,options);}
 async finishProject(files,manifest={},options={}){
  const result=await this.project.run(files,manifest,options);
  // Absorb observed file features into the same persistent swarm, preserving full input copies separately.
  const observed=this.journal.entries.filter(x=>x.type==='app-source-observed').map(x=>x.payload),prior=this.entities().at(-1);
  const fresh=[];
  for(const item of result.originals){
   const meta=observed.findLast(s=>s.name===item.name);
   const f=result.sourceFiles.find(f=>f.name===item.name),code= /\.(?:html?|[cm]?js|tsx?|jsx|css|json|xml|kt|java|py|md|txt)$/i.test(item.name);
   const observedText=code&&f?new TextDecoder().decode(f.bytes):'';
   const row=this.ingest({name:item.name,kind:code?'code':'asset',text:observedText.slice(0,2000000),features:{...meta,bytes:item.bytes,project:true,completeText:observedText.length<=2000000},contentDigest:meta?.id??null});
   if(!prior?.absorbed.includes(row.id)&&!fresh.some(s=>s.id===row.id))fresh.push(row);
  }
  if(fresh.length){
   const id=prior?.id??'entity-'+fingerprint(fresh[0].id),absorbed=[...(prior?.absorbed??[]),...fresh.map(s=>s.id)];
   if(!prior)this.register(id,'Being',{kind:'cohesive entity'});
   let agents=prior?.formation?.agents??[];
   for(const source of fresh){this.substrate.place({subjectId:source.id,frameId:id,slot:'Arc-second'});this.link(source.id,'absorbed-by',id);agents=bodyAgents({...source,address:this.coordinate(source.id).dimensionalAddress},agents);}
   const f=pulseBody(agents,12,{tick:prior?.formation?.tick??0,contacts:prior?.formation?.contacts??[]}),mesh=makeMesh({segments:Math.min(24,6+absorbed.length*2)});
   this.logFormation(id,f);this.emit('entity',{id,revision:(prior?.revision??0)+fresh.length,absorbed,mesh,metrics:meshMetrics(mesh),formation:{agents:f.agents,bonds:f.bonds,tick:f.tick,contacts:f.contacts}});
  }
  return result;
 }
 async verifyProgram({sourceId,program,samples,expected}){
  const s=this.sources().find(x=>x.id===sourceId);
  if(!s||s.kind!=='program'||!Array.isArray(samples)||!samples.length||!Array.isArray(expected)||expected.length!==samples.length)throw Error('typed program plus independent expected results required');
  if(this.rows('code-verification').some(r=>r.id===sourceId))throw Error('program already tested: ingest a revised artifact for retest');
  const exact=stable(program),bound=typeof s.features?.programDigest==='string'?s.features.programDigest===fingerprint(program):false;
  // Imported JSON can carry independent fixtures; it is never evaluated as JavaScript.
  if(!bound&&s.excerpt!==exact&&s.excerpt!==JSON.stringify(program))throw Error('program not linked to ingested bytes');
  const checks=[];
  try{
   const result=await this.substrate.ingestExecutableJSON({id:sourceId,source:JSON.stringify(program),samples});
   for(let i=0;i<samples.length;i++){const actual=(await this.substrate.executeProgram(sourceId,samples[i])).returnValue;checks.push({input:samples[i],expected:expected[i],actual,passed:stable(actual)===stable(expected[i])});}
   const passed=result.executable&&checks.every(c=>c.passed);
   const row={id:sourceId,passed,checks,label:passed?'operational-tested':'failed-requirements'};this.emit('code-verification',row);return row;
  }catch(error){const row={id:sourceId,passed:false,checks,reason:error.message,label:'not-operational'};this.emit('code-verification',row);return row;}
 }
 async buildTool(purpose,input){
  if(typeof purpose!=='string'||!purpose.trim())throw Error('tool purpose required');
  const mounted=this.substrate.createTool({purpose,dimension:'Space',input});
  if(!mounted.automaton)throw Error('ATO did not mount a tool');
  const output=await this.substrate.runTool(mounted.automaton.id,input);
  this.emit('capability',{id:mounted.automaton.id,purpose,output,status:'executed; independent requirements still needed'});return output;
 }
 async runExistingNeural(id,vector){
  if(!Array.isArray(vector)||vector.length!==4||!vector.every(Number.isFinite))throw Error('four numeric inputs required');
  if(!this.journal.entries.some(r=>r.type==='neural-register'&&r.payload.id===id))this.substrate.registerNeural({id,address:null});
  return this.substrate.runNeural(id,vector);
 }
 async generate({concept='',genres=['fantasy'],seed=19,userId='local',phaseId='adventure',sourceIds=null,attempts=4}={}){
  if(!genres.length||genres.some(g=>!allowedGenres.includes(g)))throw Error('unsupported genre');
  if(!Number.isInteger(attempts)||attempts<1||attempts>12)throw Error('invalid search budget');
  let sources=this.sources().filter(s=>!sourceIds||sourceIds.includes(s.id));
  if(!sources.length&&!concept.trim())throw Error('supply a source or concept');
  if(concept.trim()){const s=this.ingest({name:'Concept',kind:'text',text:concept});if(!sources.some(x=>x.id===s.id))sources=[...sources,s];}
  let entity=this.growEntity({sourceId:sources[0].id});
  for(const s of sources.slice(1,12))entity=this.growEntity({sourceId:s.id,entityId:entity.id});
  const premise=buildPremise(sources,concept,genres),scores={};
  const key=genres.slice().sort().join('+');
  for(const row of this.rows('reinforcement').filter(r=>r.key===key))scores[row.policy]=row.updated;
  const policies=['balanced','inquisitive','social','bold'];
  const priorRows=this.rows('reinforcement').filter(r=>r.key!==key&&Number.isFinite(r.progress));
  const priorByPolicy=Object.fromEntries(policies.map(policy=>{const matches=priorRows.filter(r=>r.policy===policy);return [policy,matches.length?matches.reduce((sum,r)=>sum+r.progress,0)/matches.length:null];}));
  const choose=(policy,world,i)=>{
   if(world.energy<.32)return 'rest';
   const seq={balanced:['explore','investigate','connect','confront'],inquisitive:['investigate','explore','investigate','connect'],social:['connect','explore','connect','investigate'],bold:['confront','explore','investigate','confront']}[policy];
   return seq[i%seq.length];
  };
  const candidates=[];
  const verifiedMesh=entity.formation?skinFormation(entity.formation.agents,{quality:16}).metrics:meshMetrics(entity.mesh);
  for(let i=0;i<attempts;i++){
   const ordered=[...policies].sort((a,b)=>(priorByPolicy[b]??-1)-(priorByPolicy[a]??-1)||policies.indexOf(a)-policies.indexOf(b));
   const policy=selectPolicy(ordered,scores,this.rows('reinforcement').length+i+1);
   const prediction=priorByPolicy[policy];
   const world=simulate(premise,seed+i,(w,j)=>choose(policy,w,j),18),mesh=verifiedMesh,anim=animationMetrics({speed:premise.profile.pace});
   const identity=entity.absorbed.every(sourceId=>this.substrate.swarm.state.ledger.get(sourceId)&&this.rows('relation').some(r=>r.from===sourceId&&r.to===entity.id&&r.relation==='absorbed-by'))&&this.substrate.swarm.state.ledger.get(entity.id)?1:0;
   const trace=world.events.map((e,j)=>({...e,identity,integrity:mesh.integrity,continuity:anim.continuity,variety:new Set(world.events.slice(0,j+1).map(x=>x.action)).size/5}));
   const outcome=evaluate(rulesFor(trace.length),trace);
   const updated=updatePolicy(scores[policy],outcome.reward);scores[policy]=updated;
   this.emit('reinforcement',{key,policy,reward:outcome.reward,updated,tests:outcome.checks,progress:world.progress,priorPrediction:prediction,transferError:prediction===null?null:Math.abs(prediction-world.progress),seed:seed+i});
   candidates.push({world,outcome,policy,seed:seed+i,mesh,anim});
  }
  candidates.sort((a,b)=>Number(b.outcome.valid)-Number(a.outcome.valid)||b.outcome.quality-a.outcome.quality||b.world.progress-a.world.progress);
  const best=candidates[0],id='world-'+fingerprint([premise.sourceIds,genres,seed,this.journal.entries.length]);
  this.register(id,'Design',{kind:'adventure',title:premise.title});this.link(entity.id,'inhabits',id);
  for(const s of sources)this.link(s.id,'informs',id);
  const transfer=transferDirections([{metric:'progress',primitive:'goal-advance',low:0,high:1,sign:1}],[{metric:'distance-to-target',primitive:'goal-advance',low:0,high:10,sign:-1}],{progress:0},{progress:best.world.progress});
  const result={id,entityId:entity.id,entityRevision:entity.revision,entity,world:best.world,reward:best.outcome,selectedPolicy:best.policy,candidates:candidates.map(c=>({policy:c.policy,seed:c.seed,reward:c.outcome.reward,valid:c.outcome.valid,progress:c.world.progress})),transfer:{...transfer,priorByPolicy,note:'Observed cross-genre goal-advance ranks untried policies; target runs supply direct verification and update their own scores.'},animation:best.anim,audio:soundTrace(best.world.events),status:best.outcome.valid?'accepted':'needs-refinement',fun:'unmeasured; user feedback required'};
  this.emit('world',result);
  this.recordUserPhase({userId,phaseId,observation:{worldId:id,progress:best.world.progress,accepted:best.outcome.valid}});
  if(best.outcome.valid)this.emit('accomplishment',{id,facts:['explicit requirements passed','cohesive mesh','novel generated'],reward:best.outcome.reward,coinStatus:'proposed only; user must award SynthCoins'});
  return result;
 }
 advance(id,action,seed=13,userId='local',phaseId='adventure'){
  const base=this.worlds().find(w=>w.id===id);if(!base)throw Error('unknown adventure');
  const prior=this.rows('adventure-turn').filter(r=>r.id===id&&r.userId===userId&&r.phaseId===phaseId).at(-1);
  const world=turn(prior?.world??initialAdventure(base.world.premise),action,seed);
  this.emit('adventure-turn',{id,userId,phaseId,world});this.recordUserPhase({userId,phaseId,observation:{worldId:id,tick:world.tick,progress:world.progress,action}});
  return world;
 }
 feedback(id,rating,userId='local'){
  if(!this.worlds().some(w=>w.id===id)||!Number.isInteger(rating)||rating<1||rating>5)throw Error('valid world and 1–5 rating required');
  const row={id,userId,rating,metric:'user-reported enjoyment'};this.emit('feedback',row);return row;
 }
 grammar(){return {dimensions:Object.keys(DIMENSIONS),rules:RULES.map(r=>({id:r.id,status:r.status})),partialExamples:presentParts(['PW','DW']),source:this.substrate.grammar(),system:'semantic spacetime (adjacency + journal time)',user:'state space containing phase spaces'};}
 stats(){return {sources:this.sources().length,entities:this.entities().length,worlds:this.worlds().length,relations:this.rows('relation').length,events:this.journal.entries.length,patterns:this.diseminer.vectors.size,accepted:this.rows('accomplishment').length};}
}
export {initialAdventure,turn,buildPremise};

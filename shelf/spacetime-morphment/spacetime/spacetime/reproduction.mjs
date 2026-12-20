// Reproductive morphogenesis: v64 mechanisms over the existing Semantic Spacetime journal.
// Source archives remain intact. All imported data stays inert; only donor's known pure operations execute.
import {planChild} from '../donors/v64-reproductive/reproduce.js';
import {unitsConstruct,runPlan,fingerprint} from '../donors/v64-reproductive/unitbuild-adapter.js';
import {TOOLBOX as BASE_TOOLBOX,TYPES as BASE_TYPES} from '../donors/v64-reproductive/toolbox.js';
import {spatialPrimitives,isPoint3} from '../donors/v64-reproductive/spatial_primitives.js';
import {Formation,patterns,arrive} from '../donors/v64-reproductive/formation_motion.js';
import {EmergentNet,channelsBetween} from '../donors/v64-reproductive/emergent_net.js';
import {gossip,structure,disagreement} from '../donors/v64-reproductive/gossip.js';
import {linesOf} from '../donors/v64-reproductive/address-lines.js';
import FORMS from '../donors/v64-reproductive/form_particles.mjs';
import RULES from '../donors/v64-reproductive/bhantugh_rules.mjs';
import {detectMeetings,skinFormation,decodeMovement} from './formation3d.mjs';
import {parse} from '../scripts/acorn.mjs';
import {compileLocalModules} from './local-modules.mjs';
import {presentationFor,zipStore} from './exports.mjs';
import {novelHTML} from './story.mjs';
import {meshOBJ} from './media.mjs';

const TOOLBOX=[...BASE_TOOLBOX,...spatialPrimitives],TYPES={...BASE_TYPES,point3:isPoint3};
const DIM=['Movement','Evolution','Being','Design'];
const clone=x=>structuredClone(x);
const json=x=>JSON.stringify(x);
const canonical=x=>JSON.stringify(x,(_k,v)=>v&&typeof v==='object'&&!Array.isArray(v)?Object.fromEntries(Object.entries(v).sort(([a],[b])=>a.localeCompare(b))):v);
const same=(a,b)=>canonical(a)===canonical(b);
const opIndex=new Map(TOOLBOX.map(x=>[x.id,x]));
const typeOf=x=>Object.keys(TYPES).find(k=>TYPES[k](x));
const round=x=>Math.round(x*1e5)/1e5;
const idName=s=>typeof s==='string'&&/^[A-Za-z_$][\w$]*$/.test(s);
const identifier=s=>{if(!idName(s))throw Error('valid JavaScript function name required');parse('function '+s+'(){}',{ecmaVersion:'latest',sourceType:'module'});return s;};
function sourcePath(s){if(typeof s!=='string'||!s.endsWith('.js')||s.startsWith('/')||s.includes('\\')||s.split('/').some(p=>!p||p==='.'||p==='..')||! /^[\w./-]+$/.test(s))throw Error('safe relative .js path required');return s;}
const validate=(type,x)=>{if(!TYPES[type]?.(x))throw Error('invalid value of type '+type);};
function fixture(spec){
 const name=identifier(spec.name),path=sourcePath(spec.path??name+'.js'),cases=clone(spec.cases);
 if(!Array.isArray(cases)||cases.length<3)throw Error('Supply at least three independent examples; last example is held back.');
 const types=spec.inputTypes??cases[0]?.args?.map(typeOf),output=spec.outputType??typeOf(cases[0]?.out);
 if(!Array.isArray(types)||!types.length||!types.every(t=>typeof t==='string'&&Object.hasOwn(TYPES,t))||!Object.hasOwn(TYPES,output)||cases.some(c=>!Array.isArray(c.args)||c.args.length!==types.length||c.args.some((v,i)=>!TYPES[types[i]](v))||!TYPES[output](c.out)))throw Error('v64 typed examples must consistently use text, numbers or arrays of those.');
 if(new Set(cases.map(c=>canonical(c.args))).size!==cases.length)throw Error('Examples must use distinct inputs.');
 const constants={};
 const add=v=>{if(typeOf(v)&&!Object.values(constants).some(x=>same(x,v)))constants['c'+Object.keys(constants).length]=v;};
 for(const v of spec.constants??[])add(v);
 // v64's own punctuation/space extraction, on TRAINING examples only.
 for(const c of cases.slice(0,-1))if(typeof c.out==='string'){
  for(const ch of new Set(c.out))if(!json(c.args).includes(ch)&&!/^[A-Za-z0-9]$/.test(ch))add(ch);
  for(const v of c.args)if(typeof v==='string'&&v.includes(' '))add(' ');
 }
 const params=types.map((_,i)=>'p'+i),input=c=>({...constants,...Object.fromEntries(params.map((p,i)=>[p,c.args[i]]))});
 return {name,path,cases,types,output,constants,params,input};
}
function runVerified(cap,args){
 if(!Array.isArray(args)||args.length!==cap.types.length)throw Error('argument count mismatch');
 cap.types.forEach((k,i)=>validate(k,args[i]));
 const inputs={...cap.constants,...Object.fromEntries(cap.params.map((p,i)=>[p,args[i]]))};
 const value=runPlan(cap.plan,cap.output,opIndex,validate,inputs);validate(cap.outType,value);return value;
}
function emitModule(cap,name=cap.name){
 identifier(name);
 const used=[...new Set(cap.plan.map(s=>s.op))];const vars=new Map();
 const lines=used.flatMap((op,i)=>{const v='op'+i;vars.set(op,v);const item=opIndex.get(op);return ['const '+v+' = '+item.run.toString()+';',...(item.guard?['const '+v+'Guard = '+item.guard.toString()+';']:[])];});
 const refs=new Map(cap.params.map(p=>['$'+p,p]));
 for(const [k,v] of Object.entries(cap.constants)){const c='k'+k;refs.set('$'+k,c);lines.push('const '+c+' = '+json(v)+';');}
 for(const [i,s] of cap.plan.entries()){
  const n='v'+i;
  const args=Object.entries(s.inputs).map(([p,r])=>{if(!refs.has(r))throw Error('unbound plan input');return json(p)+':'+refs.get(r);}).join(',');
  const expression='{'+args+'}';if(opIndex.get(s.op).guard)lines.push('if (!'+vars.get(s.op)+'Guard('+expression+')) throw Error("Operation guard failed");');
  lines.push('const '+n+' = '+vars.get(s.op)+'('+expression+');');refs.set(s.id,n);
 }
 if(!refs.has(cap.output))throw Error('unbound plan output');
 const code='// Synthia v64: composed from independently tested pure operations.\nexport function '+name+'('+cap.params.join(',')+') {\n  '+lines.join('\n  ')+'\n  return '+refs.get(cap.output)+';\n}\n';
 parse(code,{ecmaVersion:'latest',sourceType:'module'});return code;
}
function plainUnit(source,childId,index,dim,slot,prior,ontology){
 const key=source.id+':'+dim+':'+slot;
 // Computational fingerprint is NOT an ontological coordinate or gate assignment.
 const bits=ontology?linesOf({...ontology,dimension:dim},dim):fingerprint(key);
 const angle=index*2.399963229728653,ring=.13*Math.sqrt(index);
 return {id:childId+':unit:'+key,ancestorId:prior?.id??null,sourceId:source.id,dimension:dim,slot,
  ontology:ontology??null,lines:bits,position:prior?[...prior.position]:[round(Math.cos(angle)*ring),round((index%3-1)*.09),round(Math.sin(angle)*ring)],
  radius:.18,energy:1,craft:clone(prior?.craft??{}),morphLines:clone(prior?.morphLines??bits),capabilities:[...(prior?.capabilities??[])]};
}
const pairIds=pair=>JSON.parse(pair);
const asRows=(sys,k)=>sys.rows('repro-'+k);
function physicalContacts(units){return detectMeetings(units,units,[],0).contacts;}
function adjacency(units,pairs){
 const idx=new Map(units.map((u,i)=>[u.id,i])),adj=units.map(()=>new Set());
 for(const p of pairs){const [a,b]=pairIds(p),i=idx.get(a),j=idx.get(b);if(i===undefined||j===undefined||i===j)continue;adj[i].add(j);adj[j].add(i);}
 return {idx,adj};
}
function networkStep(child,pairs){
 const {idx,adj}=adjacency(child.units,pairs);
 const units=child.units.map(u=>({...u.ontology,dimension:u.dimension}));
 // Sparse wiring: donor channels only opened by actually observed contact/crossing.
 const net=new EmergentNet([],RULES);net.units=units;net.a=child.net?.activity?.slice()??units.map(()=>0);
 while(net.a.length<units.length)net.a.push(0);
 for(const s of child.net?.synapses??[]){const i=idx.get(s.a),j=idx.get(s.b);if(i!==undefined&&j!==undefined)net.syn.set(i+'|'+j+'|'+s.level,{...s,i,j});}
 for(const p of pairs){
  const [a,b]=pairIds(p);let i=idx.get(a),j=idx.get(b);if(i===undefined||j===undefined)continue;
  if(i>j)[i,j]=[j,i];
  for(const c of channelsBetween(net.channels,units[i],units[j])){const key=i+'|'+j+'|'+c.level;
   if(!net.syn.has(key))net.syn.set(key,{i,j,w:0,...c,a:child.units[i].id,b:child.units[j].id});}
 }
 net.step(adj.map(n=>n.size?.75:0));
 const synapses=[...net.syn.values()].filter(s=>s.w>1e-6).map(({i,j,...s})=>({...s,a:child.units[i].id,b:child.units[j].id}));
 const features=adj.map((_,i)=>structure(adj,i));const H=gossip(features,adj,3);
 return {activity:net.a,synapses,nets:net.nets().map(n=>({...n,units:n.units.map(i=>child.units[i].id)})),disagreement:disagreement(H)};
}
function mutualTransfer(child,events){
 for(const e of events)if(e.type==='meet'||e.type==='cross'){
  const [a,b]=e.agents.map(id=>child.units.find(u=>u.id===id));if(!a||!b)continue;
  // Actual co-located relationship, not identity equality; no private data moves between children.
  const beforeA=new Set(a.capabilities),beforeB=new Set(b.capabilities);
  const exchange=[...new Set([...beforeA,...beforeB])];
  a.capabilities=[...exchange];b.capabilities=[...exchange];
  e.transferred=exchange.filter(id=>!beforeA.has(id)||!beforeB.has(id));
 }
}
export class ReproductiveSwarm {
 constructor(system){this.sys=system;}
 rows(k){return asRows(this.sys,k);}
 emit(k,row){this.sys.emit('repro-'+k,row);}
 children(){const m=new Map();for(const row of this.rows('child'))m.set(row.id,row);return [...m.values()];}
 get(id){const c=this.children().find(x=>x.id===id);if(!c)throw Error('Unknown descendant');return clone(c);}
 capabilities(){return this.rows('capability');}
 capability(id){const c=this.capabilities().find(x=>x.id===id);if(!c)throw Error('Unknown tested capability');return c;}
 persist(c){this.emit('child',c);return clone(c);}
 refreshGenome(c){
  const verified=c.capabilityIds.map(id=>this.capability(id)),does=Object.fromEntries(verified.map(v=>[v.id,{verified:{n:v.checks.length}}]));
  const plan=planChild({request:c.purpose,parent:c.parentId??'semantic-spacetime',shelf:c.sourceIds.map(id=>({field:'Being',title:this.sys.sources().find(s=>s.id===id).name})),functions:verified,does,units:c.units.map(u=>({...u,address:{dimension:u.dimension},face:u.capabilities.length?{id:u.capabilities[0]}:null})),forms:FORMS});
  delete plan.genome.born;plan.genome.bornSequence=c.genome.bornSequence;plan.genome.revision=c.revision;plan.genome.readEvidence=c.genome.readEvidence;
  c.genome=plan.genome;c.steps=plan.steps;return c;
 }
 // Actual v64 reproduction plan, with independent lineage + shared-by-reference source material and capabilities.
 birth({parentId=null,purpose='Build another you',sourceIds=null}={}){
  const parent=parentId?this.get(parentId):null,known=this.sys.sources();
  const ids=[...new Set([...(parent?.sourceIds??[]),...(sourceIds??(parent?[]:known.map(s=>s.id)))])];
  if(!ids.length||ids.some(id=>!known.some(s=>s.id===id)))throw Error('Absorb existing sources first.');
  if(typeof purpose!=='string'||!purpose.trim())throw Error('Purpose required');
  let sequence=this.sys.journal.entries.length+1;while(this.sys.substrate.swarm.state.ledger.get('descendant-'+sequence))sequence++;
  const id='descendant-'+sequence,sourceRows=ids.map(id=>known.find(s=>s.id===id)),units=[];
  for(const s of sourceRows)for(const d of DIM)for(let slot=0;slot<2;slot++){
   const prior=parent?.units.find(u=>u.sourceId===s.id&&u.dimension===d&&u.slot===slot);
   units.push(plainUnit(s,id,units.length,d,slot,prior,this.sys.coordinate(s.id).dimensionalAddress));
  }
  const capabilities=[...(parent?.capabilityIds??[])];
  const verified=capabilities.map(id=>this.capability(id));
  const does=Object.fromEntries(verified.map(c=>[c.id,{verified:{n:c.checks.length}}]));
  const genomeUnits=units.map(u=>({...u,address:{dimension:u.dimension},face:u.capabilities.length?{id:u.capabilities[0]}:null}));
  const planned=planChild({request:purpose,parent:parent?.id??'semantic-spacetime',shelf:sourceRows.map(s=>({field:'Being',title:s.name})),functions:verified,does,units:genomeUnits,forms:FORMS});
  // Replace wall-clock timestamp with explicit journal position for deterministic reproduction.
  delete planned.genome.born;planned.genome.bornSequence=this.sys.journal.entries.length+1;planned.genome.readEvidence='Source inventory and extracted observations; not a claim that every manuscript was fully understood.';
  const c={id,parentId:parent?.id??null,purpose,generation:(parent?.generation??0)+1,sourceIds:ids,capabilityIds:capabilities,genome:planned.genome,steps:planned.steps,units,tick:0,contacts:[],net:{activity:[],synapses:[],nets:[],disagreement:0},shape:'cluster',worldAnchor:[this.children().length*2,0,0],revision:1};
  this.sys.register(id,'Design',{kind:'descendant swarm',parentId:c.parentId,purpose});
  if(parent)this.sys.link(parent.id,'reproduces',id);for(const sourceId of ids)this.sys.link(sourceId,'constitutes',id);
  this.persist(c);return this.advance(id,{steps:1});
 }
 absorb(id,sourceIds){
  const c=this.get(id),known=this.sys.sources();
  for(const sourceId of [...new Set(sourceIds)]){
   if(c.sourceIds.includes(sourceId))continue;
   const s=known.find(x=>x.id===sourceId);if(!s)throw Error('Unknown source');
   c.sourceIds.push(sourceId);this.sys.link(sourceId,'constitutes',id);
   for(const d of DIM)for(let slot=0;slot<2;slot++)c.units.push(plainUnit(s,id,c.units.length,d,slot,null,this.sys.coordinate(sourceId).dimensionalAddress));
  }
  c.revision++;this.refreshGenome(c);this.persist(c);return this.advance(id,{steps:1});
 }
 // Motion with persistent identities, offscreen recording, real swept 3D meetings and channel-gated Hebbian updates.
 advance(id,{steps=24,shape=null}={}){
  const c=this.get(id);
  if(!Number.isInteger(steps)||steps<1||steps>1000)throw Error('Choose a batch of 1–1,000 ticks; repeat for longer runs.');
  if(shape&&!['cluster','ring','line','grid','helix'].includes(shape))throw Error('Unknown formation');
  c.shape=shape??c.shape;
  const members=c.units.map(u=>({id:u.id,x:u.position[0],y:u.position[2]}));
  const pattern=c.shape==='ring'?patterns.circle(.14):c.shape==='line'?patterns.line(.22):c.shape==='grid'?patterns.grid(.24):c.shape==='helix'?patterns.points(members.map((_,i)=>({x:.32*Math.cos(i*.8),y:.32*Math.sin(i*.8)}))):patterns.points(members.map(m=>({x:m.x,y:m.y})));
  const F=new Formation({pattern});F.members=members;F.assign();const frames=[],events=[],old=new Map();
  const byId=new Map(c.units.map(u=>[u.id,u]));
  const startTick=c.tick;
  for(let t=0;t<steps;t++){
   const before=c.units.map(u=>({id:u.id,position:[...u.position],radius:u.radius}));
   for(const [i,m] of members.entries()){
    arrive(m,{maxSpeed:1.6,slowRadius:.45,arrivalTolerance:.001,dt:.05});
    const u=byId.get(m.id),targetY=c.shape==='helix'?(F.slots.get(m)-(members.length-1)/2)*.16:c.shape==='cluster'?u.position[1]:((F.slots.get(m)%3)-1)*.06;
    const y=u.position[1]+.22*(targetY-u.position[1]);u.position=[round(m.x),round(y),round(m.y)];
   }
   const result=detectMeetings(before,c.units,c.contacts,++c.tick);c.contacts=result.contacts;
   mutualTransfer(c,result.events);
   c.net=networkStep(c,[...new Set([...c.contacts,...result.events.filter(e=>e.type==='cross').map(e=>json(e.agents))])]);
   for(const e of result.events){events.push({...e,childId:id,sourceIds:e.agents.map(a=>byId.get(a)?.sourceId??null)});}
   const points=[];for(const u of c.units){const p=[u.id,...u.position];if(!t||!same(old.get(u.id),p)){points.push(p);old.set(u.id,p);}}
   frames.push({tick:c.tick,keyframe:t===0,points});
  }
  this.emit('movement',{id,fromTick:startTick,toTick:c.tick,frames});for(const e of events)this.emit('encounter',e);
  c.error=F.error();return this.persist(c);
 }
 history(id){return decodeMovement(this.rows('movement').filter(m=>m.id===id).flatMap(m=>m.frames));}
 mesh(id,options={}){return skinFormation(this.get(id).units,options);}
 // Learn a missing function by actual v64 bonded unit construction, not a canned answer.
 // Only the trusted local primitive library runs. Imported assertions/source are never evaluated.
 learn(id,spec,{rounds=150}={}){
  const c=this.get(id),f=fixture(spec);
  if(!Number.isInteger(rounds)||rounds<1||rounds>500)throw Error('Choose a construction budget of 1–500 rounds.');
  const check=cap=>f.cases.map((item,i)=>{try{const actual=runVerified(cap,item.args);return {args:item.args,expected:item.out,actual,passed:same(actual,item.out),heldOut:i===f.cases.length-1};}catch(error){return {args:item.args,expected:item.out,passed:false,reason:error.message,heldOut:i===f.cases.length-1};}});
  // Reuse only capabilities the descendant inherited/earned; even those are tested on new independent examples.
  for(const capid of c.capabilityIds){
   const cap=this.capability(capid);if(!same(cap.types,f.types)||cap.outType!==f.output)continue;
   const checks=check(cap);if(checks.every(x=>x.passed)){
    const r={id,capabilityId:capid,name:f.name,path:f.path,passed:true,reused:true,checks,code:emitModule(cap,f.name),plan:cap.plan,method:'inherited verified formation'};
    this.emit('experiment',r);return r;
   }
  }
  const {idx,adj}=adjacency(c.units,physicalContacts(c.units));
  const units=c.units.map((u,i)=>({id:i,address:{dimension:u.dimension,lines:u.lines},morphLines:u.morphLines,craft:clone(u.craft),bonds:[...adj[i]].map(j=>({a:i,b:j})),broken:false}));
  const observations=Object.entries(f.input(f.cases[0])).map(([key,value])=>({id:key,type:f.params.includes(key)?f.types[f.params.indexOf(key)]:typeOf(value),value}));
  const cases=f.cases.slice(0,-1).map(x=>({inputs:f.input(x),goal:{type:f.output,constraints:[{path:[],equals:x.out}]}}));
  const result=unitsConstruct({units,leader:'Movement'},{types:TYPES,observations,primitives:TOOLBOX,cases},{rounds});
  const receipt={id,name:f.name,path:f.path,passed:false,reused:false,method:'v64 bonded-unit construction',rounds:result.rounds,executions:result.executions??0,checks:[]};
  if(!result.found){receipt.reason='No verified formation found within the current budget/reach.';this.emit('experiment',receipt);return receipt;}
  const plan=result.formation.plan.map(s=>({...s,unit:c.units[s.unit].id}));
  let capSeq=this.sys.journal.entries.length+1;while(this.capabilities().some(c=>c.id==='capability-'+capSeq))capSeq++;
  const cap={id:'capability-'+capSeq,name:f.name,types:f.types,outType:f.output,params:f.params,constants:f.constants,plan,output:result.formation.output,origin:id};
  const checks=check(cap);receipt.checks=checks;receipt.plan=plan;
  if(!checks.every(x=>x.passed)){receipt.reason='Held-out verification failed; candidate not inherited.';this.emit('experiment',receipt);return receipt;}
  cap.checks=checks;cap.code=emitModule(cap);
  this.emit('capability',cap);c.capabilityIds.push(cap.id);
  // Only commit craft and changes once an independent held-out example passes.
  for(const [i,u] of units.entries()){c.units[i].craft=u.craft;c.units[i].morphLines=u.morphLines;}
  for(const s of plan){const carrier=c.units.find(u=>u.id===s.unit);if(carrier&&!carrier.capabilities.includes(cap.id))carrier.capabilities.push(cap.id);}
  c.revision++;this.refreshGenome(c);this.persist(c);
  Object.assign(receipt,{passed:true,capabilityId:cap.id,code:cap.code});this.emit('experiment',receipt);return receipt;
 }
 perform(id,capabilityId,args){
  const c=this.get(id);if(!c.capabilityIds.includes(capabilityId))throw Error('Capability not earned or inherited by this descendant.');
  const cap=this.capability(capabilityId),value=runVerified(cap,args);
  this.emit('execution',{id,capabilityId,args:clone(args),value,carriers:c.units.filter(u=>u.capabilities.includes(capabilityId)).map(u=>u.id)});return value;
 }
 // Independent runtime checkpoint: only this descendant's actual sources, tested plans and history.
 // No unrelated user phases, siblings, parents' private data, or whole donor library duplicated.
 portable(id){
  const c=this.get(id),isolated=new this.sys.constructor(),r=isolated.reproduction;
  for(const sourceId of c.sourceIds){
   const src=this.sys.sources().find(s=>s.id===sourceId);isolated.register(src.id,'Being',{kind:src.kind,name:src.name,digest:src.digest});isolated.emit('source',src);
   const a=this.sys.coordinate(src.id).dimensionalAddress;if(a)isolated.bindAddress(src.id,a,'Inherited explicitly bound source coordinate');
  }
  if(c.parentId)isolated.register(c.parentId,'Design',{kind:'external ancestor reference'});
  isolated.register(c.id,'Design',{kind:'descendant swarm',purpose:c.purpose,parentId:c.parentId});if(c.parentId)isolated.link(c.parentId,'reproduces',c.id);
  for(const sourceId of c.sourceIds)isolated.link(sourceId,'constitutes',c.id);
  for(const capId of c.capabilityIds){const cap=this.capability(capId);if(!cap.checks.every(x=>same(runVerified(cap,x.args),x.expected)))throw Error('Capability failed export revalidation');r.emit('capability',cap);}
  for(const e of this.sys.journal.entries){const row=e.payload;
   if(e.type.startsWith('spacetime:repro-')&&['movement','encounter','experiment','execution','expression'].includes(e.type.slice('spacetime:repro-'.length))&&(row.id===id||row.childId===id))r.emit(e.type.slice('spacetime:repro-'.length),row);
  }
  r.persist(c);return {id,checkpoint:isolated.checkpoint()};
 }
 // Explicit inter-descendant crossing. Their internal state stays separate; only selected
 // already-verified capabilities can migrate following a recorded geometric contact.
 meet(aId,bId,{steps=24,transfer=[]}={}){
  if(aId===bId||!Number.isInteger(steps)||steps<1||steps>1000)throw Error('Two distinct descendants and valid tick budget required');
  const a=this.get(aId),b=this.get(bId),available=new Set([...a.capabilityIds,...b.capabilityIds]);
  if(!Array.isArray(transfer)||transfer.some(id=>!available.has(id)))throw Error('Only earned capabilities can be selected for exchange');
  const span=Math.max(.5,...a.units.concat(b.units).map(u=>Math.abs(u.position[0])+u.radius))+.5;
  const ax=a.worldAnchor?.[0]??0,bx=b.worldAnchor?.[0]??span*2,sessionId='crossing-'+(this.sys.journal.entries.length+1);
  const startA=ax===bx?ax-span:ax,startB=ax===bx?bx+span:bx;
  const projection=(c,offset)=>c.units.map(u=>({...u,position:[u.position[0]+offset,u.position[1],u.position[2]],childId:c.id}));
  let before=[...projection(a,startA),...projection(b,startB)],contacts=[],events=[],frames=[],exchanged=new Set();
  const index=new Map(before.map(u=>[u.id,u.childId]));
  for(let t=1;t<=steps;t++){
   const k=t/steps,offsetA=startA+(startB-startA)*k,offsetB=startB+(startA-startB)*k,after=[...projection(a,offsetA),...projection(b,offsetB)];
   const r=detectMeetings(before,after,contacts,t);contacts=r.contacts;
   for(const e of r.events.filter(e=>index.get(e.agents[0])!==index.get(e.agents[1]))){
    const receipt={...e,sessionId,children:[a.id,b.id],transferred:[]};
    if(e.type==='meet'||e.type==='cross')for(const cap of transfer){
     const from=a.capabilityIds.includes(cap)?a:b,to=from===a?b:a;
     if(!to.capabilityIds.includes(cap)){to.capabilityIds.push(cap);const member=to.units.find(u=>e.agents.includes(u.id));member?.capabilities.push(cap);receipt.transferred.push(cap);exchanged.add(cap);}
    }events.push(receipt);this.emit('cross-swarm-encounter',receipt);
   }
   frames.push({tick:t,keyframe:true,points:after.map(u=>[u.id,...u.position.map(round)])});before=after;
  }
  this.emit('cross-swarm-movement',{sessionId,children:[a.id,b.id],steps,frames});a.worldAnchor=[startB,0,0];b.worldAnchor=[startA,0,0];if(exchanged.size){a.revision++;b.revision++;this.refreshGenome(a);this.refreshGenome(b);}this.persist(a);this.persist(b);
  return {sessionId,children:[a.id,b.id],events,transferred:[...exchanged],frames};
 }
 // Express the descendant through existing executable artifact producers. The same lineage survives the form change.
 async express(id,{kind='mesh',genres=['fantasy'],capabilityId=null}={}){
  const c=this.get(id);let result;
  if(kind==='mesh'){const {mesh,metrics}=this.mesh(id);result={name:id+'.obj',content:meshOBJ(mesh,id),mime:'text/plain',metrics};}
  else if(kind==='genome'){result={name:id+'-genome.json',content:json({genome:c.genome,sourceIds:c.sourceIds,capabilityIds:c.capabilityIds,units:c.units.map(u=>({id:u.id,ancestorId:u.ancestorId,sourceId:u.sourceId}))}),mime:'application/json'};}
  else if(kind==='code'){const cap=this.capability(capabilityId??c.capabilityIds.at(-1));if(!c.capabilityIds.includes(cap.id))throw Error('No inherited capability');result={name:cap.name+'.js',content:cap.code,mime:'text/javascript'};}
  else if(kind==='timeline'){result={name:id+'-timeline.json',content:json({movement:this.rows('movement').filter(r=>r.id===id),encounters:this.rows('encounter').filter(r=>r.childId===id)}),mime:'application/json'};}
  else if(kind==='novel'||kind==='presentation'){
   const world=await this.sys.generate({sourceIds:c.sourceIds,genres});this.sys.link(id,'expresses',world.id);
   result=kind==='novel'?{name:id+'-novel.html',content:novelHTML(world.world),mime:'text/html',worldId:world.id}:{name:id+'.pptx',content:presentationFor(world),mime:'application/vnd.openxmlformats-officedocument.presentationml.presentation',worldId:world.id};
  }else throw Error('Unsupported expression');
  this.emit('expression',{id,kind,name:result.name,worldId:result.worldId??null,bytes:typeof result.content==='string'?new TextEncoder().encode(result.content).length:result.content.length});
  return result;
 }
 // Same original project assembler, with additive v64 synthesis on a copied source tree.
 async repairProject(files,manifest={},parentId=null){
  const first=await this.sys.finishProject(files,manifest);
  const functions=manifest.functions??[];if(!Array.isArray(functions))throw Error('functions must be an array of typed requirements');
  if(!functions.length)return first;
  const allSources=this.sys.sources();const sourceIds=[...new Set(first.originals.map(f=>allSources.findLast(s=>s.features?.project&&s.name===f.name)?.id).filter(Boolean))];
  const child=this.birth({parentId,purpose:'Complete imported application',sourceIds});
  const additions=[],reports=[],paths=new Set(first.sourceFiles.map(f=>f.name));
  for(const spec of functions){
   const path=sourcePath(spec.path??spec.name+'.js');
   if(paths.has(path)){reports.push({name:spec.name,path,passed:false,reason:'Existing file preserved; no overwrite'});continue;}
   const r=this.learn(child.id,spec);reports.push(r);
   if(r.passed){additions.push({name:path,content:r.code});paths.add(path);}
  }
  const next=additions.length?await this.sys.finishProject([...first.sourceFiles,...additions],{...manifest,truthTables:[]}):first;
  const checks=reports.map(r=>({name:'V64 independent examples: '+r.name,passed:r.passed,detail:r.passed?r.checks.length+' examples verified; last held out':r.reason}));
  const local=compileLocalModules(next.html,next.sourceFiles);
  if(local.ok){
   next.html=local.html;
   next.warnings=next.warnings.filter(w=>!w.includes('Bundled script imports other modules')&&!w.includes('Unlinked source files preserved in input, not embedded in HTML'));
   const previous=next.rounds.at(-1).checks;
   const unresolved=next.warnings.filter(w=>/unresolved|missing CSS|imports other modules|external URLs|unsafe relative/i.test(w));
   next.rounds.push({iteration:next.rounds.length,changes:[{file:next.entry,reason:'Compiled static local module graph: '+local.modules.join(', ')}],checks:[...previous.filter(x=>x.name!=='Local dependency closure'),{name:'Local dependency closure',passed:!unresolved.length,detail:unresolved.join('; ')}]});
   if(!unresolved.length&&next.rounds.at(-1).checks.every(x=>x.passed))next.status='static-and-declared-tests-passed';
  }
  next.rounds.push({iteration:next.rounds.length,changes:additions.map(a=>({file:a.name,reason:'Verified v64 descendant construction'})),checks});
  // Never claim an app runs merely because individual functions pass or static checks pass.
  if(!checks.every(c=>c.passed)||first.capabilities.some(c=>!c.passed))next.status='needs-more-evidence';
  return {...next,originals:first.originals,reproductive:{childId:child.id,reports},runtime:'Generated modules tested against declared examples. App runtime still requires isolated verification.'};
 }
}

// SPEC-1: the invariant resolver. No dependencies on the experiential engine.
export const ADDRESS_FIELDS=Object.freeze(['gate','line','color','tone','base','degree','minute','second','axis','zodiac','house','scope','origin_context']);
const roles=Object.freeze(['agent','visitor','member','creator']),scopes=Object.freeze(['universal','personal','question']);
const date=s=>typeof s==='string'&&/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(\.\d+)?(Z|[+-]\d{2}:\d{2})$/.test(s)&&Number.isFinite(Date.parse(s));
const integer=(n,min,max=Number.MAX_SAFE_INTEGER)=>Number.isSafeInteger(n)&&n>=min&&n<=max;
const num=(x,min,max=Infinity)=>typeof x==='number'&&Number.isFinite(x)&&x>=min&&x<max;
const string=(s,max=2048)=>typeof s==='string'&&s.trim().length>0&&s.length<=max;
const copy=v=>structuredClone(v);
export function deepFreeze(x){if(x&&typeof x==='object'&&!Object.isFrozen(x)){for(const v of Object.values(x))deepFreeze(v);Object.freeze(x);}return x;}
export function address(a){
 if(!a||typeof a!=='object'||Array.isArray(a)||Object.keys(a).length!==ADDRESS_FIELDS.length||!ADDRESS_FIELDS.every(f=>Object.hasOwn(a,f)))throw Error('complete thirteen-component address required');
 const r=a.origin_context;
 if(!integer(a.gate,1,64)||!integer(a.line,1,6)||!integer(a.color,1,6)||!integer(a.tone,1,6)||!integer(a.base,1)||!num(a.degree,0)||!num(a.minute,0,60)||!num(a.second,0,60)||!string(a.axis)||!string(a.zodiac)||!integer(a.house,1)||!scopes.includes(a.scope)||!r||Object.keys(r).length!==2||!date(r.signup_time)||!string(r.signup_location))throw Error('invalid address component');
 // No default fields, invented coordinates, or normalization that would discard original values.
 return deepFreeze({...Object.fromEntries(ADDRESS_FIELDS.slice(0,-1).map(f=>[f,a[f]])),origin_context:{signup_time:r.signup_time,signup_location:r.signup_location}});
}
export function packet(a){const x=address(a);return ADDRESS_FIELDS.map(f=>f==='origin_context'?[x.origin_context.signup_time,x.origin_context.signup_location]:x[f]);}
export function canonical(a){return JSON.stringify(packet(a));}
export function deserialize(s){const p=JSON.parse(s);if(!Array.isArray(p)||p.length!==13||!Array.isArray(p[12])||p[12].length!==2)throw Error('invalid address packet');return address({...Object.fromEntries(ADDRESS_FIELDS.slice(0,12).map((k,i)=>[k,p[i]])),origin_context:{signup_time:p[12][0],signup_location:p[12][1]}});}
export function equal(a,b){return canonical(a)===canonical(b);}
const isRoles=a=>Array.isArray(a)&&new Set(a).size===a.length&&a.every(r=>roles.includes(r));
const semver=s=>typeof s==='string'&&/^\d+\.\d+\.\d+$/.test(s);
function nodeDef(n){
 const a=address(n.address);
 if(!integer(n.primary_gate,1,64)||!isRoles(n.role_tags)||typeof n.visitable!=='boolean'||!string(n.orientation)||!string(n.label)||!date(n.created_at))throw Error('invalid node definition');
 return deepFreeze({address:a,primary_gate:n.primary_gate,role_tags:[...n.role_tags],visitable:n.visitable,orientation:n.orientation,label:n.label,created_at:n.created_at,expression_state:'potential'});
}
function ruleDef(r){
 // Rule must name all complete coordinates. A frame is an address, not a fuzzy label.
 const a=address(r.address),from=address(r.from),to=address(r.to),frame=address(r.frame);
 if(!integer(r.entry_gate,1,64)||!string(r.orientation))throw Error('invalid alignment rule');
 return deepFreeze({address:a,from,to,frame,entry_gate:r.entry_gate,orientation:r.orientation});
}
export function makeRuleSet(input){
 if(!input||!semver(input.version)||!Array.isArray(input.rules))throw Error('versioned, explicit invariant rules required');
 const rules=input.rules.map(ruleDef),keys=rules.map(r=>canonical(r.address));if(new Set(keys).size!==keys.length)throw Error('duplicate rule coordinates');
 return deepFreeze({version:input.version,rules});
}
// Append-only journal. Deeply copied/frozen entries; persistent adapters must enforce append-only independently.
export class RecordLog {
 #records=[];
 append(record){
  const r=copy(record);if(!date(r.timestamp)||!string(r.type))throw Error('timestamped record required');
  // A canonical address is compulsory for every canonical record.
  r.address=address(r.address);r.sequence=this.#records.length;
  this.#records.push(deepFreeze(r));return copy(r);
 }
 entries(){return copy(this.#records);}
 static restore(records){const l=new RecordLog();for(const r of records){if(r.sequence!==l.#records.length)throw Error('history sequence mismatch');l.append(r);}return l;}
}
export class Notebook {
 #rules;#nodes=new Map();#log;#versions=new Map();#active=null;#control;
 constructor({rules,controlAddress,version='1.0.0'}){
  this.#rules=makeRuleSet(rules);this.#control=address(controlAddress);if(!semver(version))throw Error('engine version required');
  this.version=version;Object.freeze(this);
  this.#log=new RecordLog();this.#versions.set('baseline',deepFreeze({version:'baseline',frames:[]}));
 }
 get rules(){return this.#rules;}
 get activeVersion(){return this.#active??'baseline';}
 get(addressValue){const key=canonical(addressValue),n=this.#nodes.get(key);if(!n)return null;const visits=this.#log.entries().filter(r=>r.type==='visit'&&canonical(r.address)===key),provenance=this.#log.entries().find(r=>r.type==='provenance'&&canonical(r.address)===key);
  const independents=new Set(visits.map(v=>v.entity_id));
  return copy({...n,expression_state:independents.size>=2?'stabilized':visits.length?'expressed':'potential',visits:visits.length,provenance:provenance?.metadata??null});
 }
 nodes(){return [...this.#nodes.values()].map(x=>this.get(x.address));}
 declare(n){
  const node=nodeDef(n),k=canonical(node.address);
  if(this.#nodes.has(k)||this.#rules.rules.some(r=>canonical(r.address)===k)||k===canonical(this.#control))throw Error('address already allocated');
  this.#nodes.set(k,node);this.#log.append({type:'declare',address:node.address,timestamp:node.created_at,metadata:{node}});return this.get(node.address);
 }
 // Binary reach: exact tuple identity or one explicitly installed invariant frame.
 // No interpolated partial matches, permission denial, or invented relationships.
 evaluate(attempt,{version=this.activeVersion}={}){
  try{
   const from=address(attempt.from_address),to=address(attempt.to_address),target=this.#nodes.get(canonical(to));
   if(!target?.visitable||!isRoles(attempt.entity_roles)||!string(attempt.entity_id)||!date(attempt.timestamp))return {reachable:false};
   // Roles are interaction channels; an incompatible channel is out of reach, not an authorization error.
   if(target.role_tags.length&&!attempt.entity_roles.some(r=>target.role_tags.includes(r)))return {reachable:false};
   if(equal(from,to)&&from.gate===target.primary_gate)return {reachable:true};
   if(!attempt.frame_address||!this.#versions.has(version))return {reachable:false};
   const frame=address(attempt.frame_address),overlay=this.#versions.get(version);
   const rule=this.#rules.rules.find(r=>equal(r.from,from)&&equal(r.to,to)&&equal(r.frame,frame)&&r.orientation===target.orientation&&r.entry_gate===target.primary_gate);
   if(!rule)return {reachable:false};
   // Clarification may select an already defined frame for this entire coordinate pair only.
   if(version!=='baseline'){
    const selection=overlay.frames.find(f=>equal(f.from,from)&&equal(f.to,to));
    if(selection&&!equal(selection.frame,frame))return {reachable:false};
   }
   return {reachable:true};
  }catch{return {reachable:false};}
 }
 visit(attempt){
  const verdict=this.evaluate(attempt);if(!verdict.reachable)return verdict;
  const target=this.get(attempt.to_address),meta={engine_version:this.version,clarification_version:this.activeVersion},common={address:target.address,timestamp:attempt.timestamp,entity_id:attempt.entity_id,scope:target.address.scope};
  this.#log.append({...common,type:'traversal',metadata:{...meta,from_address:address(attempt.from_address),frame_address:attempt.frame_address?address(attempt.frame_address):null}});
  if(target.expression_state==='potential')this.#log.append({...common,type:'provenance',metadata:{originating_witness:attempt.entity_id,originating_engine_version:this.version,instantiated_at:attempt.timestamp,ownership:false}});
  this.#log.append({...common,type:'visit',metadata:{...meta,entity_roles:[...attempt.entity_roles]}});return verdict;
 }
 propose(overlay,timestamp){
  if(!date(timestamp)||!semver(overlay.version)||this.#versions.has(overlay.version)||!Array.isArray(overlay.frames))throw Error('new clarification version required');
  const coordinate=address(overlay.address),key=canonical(coordinate);
  if(this.#nodes.has(key)||key===canonical(this.#control)||this.#rules.rules.some(r=>equal(r.address,coordinate))||[...this.#versions.values()].some(v=>v.address&&equal(v.address,coordinate)))throw Error('clarification address already allocated');
  const frames=overlay.frames.map(x=>({from:address(x.from),to:address(x.to),frame:address(x.frame)}));
  const pairs=frames.map(f=>canonical(f.from)+'→'+canonical(f.to));if(new Set(pairs).size!==pairs.length)throw Error('ambiguous clarification for pair');
  for(const f of frames)if(!this.#rules.rules.some(r=>equal(r.from,f.from)&&equal(r.to,f.to)&&equal(r.frame,f.frame)))throw Error('clarification would introduce or modify a rule');
  const v=deepFreeze({version:overlay.version,address:coordinate,frames});this.#versions.set(v.version,v);this.#log.append({type:'clarification-proposed',address:coordinate,timestamp,metadata:{overlay:v}});return copy(v);
 }
 adopt(version,timestamp){if(!this.#versions.has(version))throw Error('unknown clarification');const addr=this.#versions.get(version).address??this.#control;this.#log.append({type:'clarification-adopted',address:addr,timestamp,metadata:{previous:this.activeVersion,version}});this.#active=version;return version;}
 history(){return this.#log.entries();}
 checkpoint(){return {schema:'spec1-notebook-v1',engine_version:this.version,control_address:this.#control,rules:this.#rules,records:this.history()};}
 static restore(cp){
  if(cp?.schema!=='spec1-notebook-v1')throw Error('invalid checkpoint');
  const n=new Notebook({rules:cp.rules,controlAddress:cp.control_address,version:cp.engine_version});
  // Replay commands, including first-visit provenance, and compare every generated record.
  for(let i=0;i<cp.records.length;){const r=cp.records[i],before=n.history().length;
   if(r.type==='declare')n.declare(r.metadata.node);
   else if(r.type==='clarification-proposed')n.propose(r.metadata.overlay,r.timestamp);
   else if(r.type==='clarification-adopted')n.adopt(r.metadata.version,r.timestamp);
   else if(r.type==='traversal'){const target=n.get(r.address);const next=cp.records.slice(i+1,i+3).find(x=>x.type==='visit');if(!target||!next)throw Error('incomplete traversal');const verdict=n.visit({from_address:r.metadata.from_address,to_address:r.address,frame_address:r.metadata.frame_address,entity_id:r.entity_id,entity_roles:next.metadata.entity_roles??target.role_tags,timestamp:r.timestamp});if(!verdict.reachable)throw Error('replay reachability diverged');}
   else if(r.type==='artifact-release')n.releaseArtifact(r.address,r.timestamp,r.metadata);
   else throw Error('unrecognized record');
   const generated=n.history().slice(before);if(!generated.length||JSON.stringify(generated)!==JSON.stringify(cp.records.slice(i,i+generated.length)))throw Error('non-identical historical replay');i+=generated.length;
  }return n;
 }
 // Explicit release of a verified result, after canonical arrival. No application-level rule discovery.
 releaseArtifact(coordinate,timestamp,metadata){
  const n=this.get(coordinate);if(!n||n.expression_state==='potential'||!string(metadata.digest)||metadata.verified!==true)throw Error('release requires expressed full coordinate and explicit verification');
  this.#log.append({type:'artifact-release',address:n.address,timestamp,metadata:{digest:metadata.digest,verified:true,source:metadata.source??'local-experiment'}});
 }
}
// An addressable declaration may be potential and visitable; undefined or nonvisitable nodes cannot be entered.
export function agentAttempt(notebook,fromAddress,frameAddress,entityId,timestamp){
 for(const node of notebook.nodes()){
  if(node.expression_state!=='potential')continue;
  const request={from_address:fromAddress,to_address:node.address,frame_address:frameAddress,entity_id:entityId,entity_roles:['agent'],timestamp};
  if(notebook.evaluate(request).reachable)return notebook.visit(request);
 }return {reachable:false};
}

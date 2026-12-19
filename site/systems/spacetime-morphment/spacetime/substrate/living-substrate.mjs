/**
 * SWARM-OS source-locked living substrate on the EXISTING AssembledSwarm.
 * Authoritative identities, compositions and placements: swarm.state.ledger.
 * Authoritative event record: swarm.journal. All other views are projections.
 * No new canonical state-space, no LLM, backend, network, Worker, eval or Function.
 */
import {AssembledSwarm} from '../assembled-swarm.mjs';
import {FormationBridge} from '../formation/formation-bridge.mjs';
import {traverse,PRIMITIVE_LETTERS,DIMENSIONS,gateRow,GATE_COUNT} from '../causal/causal-graph.mjs';
import {fixedDimensionalKey,beingLedTraversal} from '../state/spec-locked-dimensional-relations.mjs';
import {optimizeFormation} from './adaptive-formation.mjs';
import {CoherenceEmergence} from './coherence-emergence.mjs';
import {FileToAppAssembler} from '../app/file-to-app.mjs';

const keys=Object.freeze({WHO:'Space',WHAT:'Evolution',WHERE:'Being',WHEN:'Movement',WHY:'Design'});
const slots=new Set(['Axon','Axion','Arc-second','Axiom','Axis']);
const clone=x=>structuredClone(x);
function ensureId(id){if(typeof id!=='string'||!id.trim())throw new TypeError('nonempty id required');return id;}
function dimension(input){if(!Object.values(keys).includes(input))throw new RangeError('Must use a source-defined dimension');return input;}
const mappedLetter=s=>PRIMITIVE_LETTERS[s]?.toLowerCase().replace(/^./,x=>x.toUpperCase())??null;

export class LivingSubstrate {
 constructor(swarm=new AssembledSwarm()){
  if(!(swarm instanceof AssembledSwarm))throw new TypeError('Existing assembled Synthia runtime required');
  this.swarm=swarm;
  this.forms=new FormationBridge(swarm);
  this.coherence=new CoherenceEmergence(this);
  this.appAssembler=new FileToAppAssembler({journal:this.swarm.journal});
 }
 static restore(checkpoint){return new LivingSubstrate(AssembledSwarm.restore(checkpoint));}
 /** These mappings are identities; positional slots do not rename identities. */
 grammar(){return {fiveQuestions:keys,intrinsic:fixedDimensionalKey(),beingLed:beingLedTraversal(),gateCount:GATE_COUNT,source:'Untitled document.docx final recap and gate matrix'};}
 register({id,symbol=null,value=null,dimension:given=null,point=null,motion='FREE'}={}){
  ensureId(id);
  const mapped=symbol===null?null:mappedLetter(symbol);
  if(symbol!==null&&(typeof symbol!=='string'||[...symbol].length!==1))throw new TypeError('letter symbol required');
  if(given&&mapped&&given!==mapped)throw new RangeError('explicit dimension conflicts with source-defined letter');
  const d=dimension(given??mapped); // Unknown alphabet requires explicit caller-provided dimension.
  if(point!==null)this.forms.registerParticle({id,dimension:d,point});
  else this.swarm.state.register({id,dimension:d});
  if(!['FREE','UP','HORIZONTAL','DIAGONAL','STILL'].includes(motion))throw new RangeError('invalid motion constraint');
  const record={id,dimension:d,symbol,value:value===null?symbol:value,identitySource:mapped?'source-vowel-or-M':'caller-specified',
    motion,createdFrom:'document recursive primitive law'};
  this.swarm.journal.append('substrate-primitive',record);
  if(point!==null)this.swarm.journal.append('particle-motion-constraint',{id,motion});
  return {node:this.swarm.state.ledger.get(id),...record};
 }
 /** Formation is a scale-relative primitive: constituent references never disappear. */
 compose({id,parts,dimension:chosen=null,operation='CONCAT',governingId=null}={}){
  ensureId(id);if(!Array.isArray(parts)||parts.length===0||new Set(parts).size!==parts.length)throw new Error('unique nonempty constituents required');
  for(const p of parts)if(!this.swarm.state.ledger.get(p))throw new Error(`unknown constituent ${p}`);
  if(!['CONCAT','JOIN_SPACE','GROUP'].includes(operation))throw new RangeError('unsupported composition operation');
  if(governingId!==null&&!parts.includes(governingId))throw new Error('governing primitive must be a constituent');
  const governing=governingId??parts[0],leading=this.swarm.state.ledger.get(governing);
  const d=dimension(chosen??leading.dimension);this.swarm.state.register({id,dimension:d,components:parts});
  const values=parts.map(pid=>this.describe(pid).value);
  const value=operation==='CONCAT'?values.map(v=>String(v??'')).join(''):
      operation==='JOIN_SPACE'?values.map(v=>String(v??'')).join(' '):clone(values);
  const record={id,parts:clone(parts),governing,dimension:d,operation,value,scale:this.scale(id),
    source:'document scale-relative composition, leading role, and non-destructive lineage'};
  this.swarm.journal.append('substrate-composition',record);
  return this.describe(id);
 }
 scale(id){const node=this.swarm.state.ledger.get(id);if(!node)throw new Error(`unknown id ${id}`);return node.components.length===0?0:1+Math.max(...node.components.map(p=>this.scale(p)));}
 describe(id){const node=this.swarm.state.ledger.get(ensureId(id));if(!node)throw new Error(`unknown id ${id}`);
  const record=[...this.swarm.journal.entries].reverse().find(e=>['substrate-primitive','substrate-composition'].includes(e.type)&&e.payload.id===id);
  return {...node,scale:this.scale(id),value:record?.payload.value??null,governing:record?.payload.governing??null,
    chain:node.components.map(p=>this.describe(p)),history:this.swarm.state.ledger.history().filter(e=>e.kind==='placement'&&e.subjectId===id)};
 }
 place({subjectId,frameId,slot}={}){
  if(!slots.has(slot))throw new RangeError('slot must be source-mapped Axon, Axion, Arc-second, Axiom or Axis');
  const reading=this.swarm.state.place({subjectId,frameId,slot});
  this.swarm.journal.append('substrate-placement',{subjectId,frameId,slot,source:'final recap: identity persists through placement'});
  return reading;
 }
 enter(frameId){return this.swarm.state.ledger.enter(frameId);}
 /** Graph traversal uses only the downloaded source's rules and reports proposed edges. */
 qualify({id,gate,line,color,tone,base,axis,zodiac,house}={}){
  const node=this.swarm.state.ledger.get(ensureId(id));if(!node)throw new Error('node required');
  const row=gateRow(gate);if(node.dimension.toUpperCase()!==row.dimension)throw new RangeError(`gate ${gate} belongs to ${row.dimension}, not ${node.dimension}`);
  const result=traverse({gate,line,color,tone,base,axis,zodiac,house});
  this.swarm.journal.append('substrate-causal-traversal',{id,input:{gate,line,color,tone,base,axis,zodiac,house},result:clone(result)});
  return result;
 }
 move(id,to,{sound=null,source='caller-observation'}={}){
  if(sound!==null&&typeof sound!=='boolean'&&typeof sound!=='object')throw new TypeError('sound must be true, false, observation, or null');
  const p=this.forms._projection();const from=p.coords.get(id);if(!from)throw new Error('registered particle coordinates required');
  const motion=[...this.swarm.journal.entries].reverse().find(e=>e.type==='particle-motion-constraint'&&e.payload.id===id)?.payload.motion??'FREE';
  const delta={x:to.x-from.x,y:to.y-from.y};
  if(motion==='UP'&&(!(delta.y>=0)||delta.x!==0)||motion==='HORIZONTAL'&&delta.y!==0||motion==='STILL'&&(delta.x!==0||delta.y!==0)||motion==='DIAGONAL'&&Math.abs(delta.x-delta.y)>1e-10)throw new RangeError('movement violates declared motion constraint');
  const result=this.forms.moveParticle(id,to);
  this.swarm.journal.append('substrate-movement',{id,from,to:result,sound,status:sound===null?'unknown':sound===false?'absent':'observed',source});return result;
 }
 createFormation(args){return this.forms.createFormation(args);}
 measure(id){return this.forms.recordMeasurement(id);}
 optimize(id,options){return optimizeFormation(this.forms,id,options);}
 /** One caller-driven self-organization feedback step: measure -> adapt -> journal. */
 pulse(id,{targetError=0.01,steps=12,population=12,seed=31}={}){
  if(!Number.isFinite(targetError)||targetError<0)throw new RangeError('nonnegative targetError required');
  const observation=this.forms.measure(id);
  if(observation.error<=targetError){
   const result={id,action:'stable',error:observation.error,targetError};
   this.swarm.journal.append('substrate-pulse',result);return result;
  }
  const past=this.swarm.journal.entries.filter(e=>e.type==='formation-optimization'&&e.payload.id===id);
  const scores={PSO:0,GA:0,ABC:0};const counts={PSO:0,GA:0,ABC:0};
  for(const e of past){if(!(e.payload.method in scores)||!e.payload.steps)continue;
   scores[e.payload.method]+=(e.payload.beforeCost-e.payload.afterCost)/e.payload.steps;counts[e.payload.method]++;
  }
  const method=past.length<3?'HYBRID':Object.keys(scores).sort((a,b)=>
   ((counts[b]?scores[b]/counts[b]:0)-(counts[a]?scores[a]/counts[a]:0)) || a.localeCompare(b))[0];
  const search=this.optimize(id,{method,steps,population,seed});
  const after=this.forms.measure(id);
  const result={id,action:'optimize',method,targetError,beforeError:observation.error,afterError:after.error,
   improved:search.improved,historyEventCount:this.swarm.journal.entries.length,context:'bounded 2D shape feedback'};
  this.swarm.journal.append('substrate-pulse',result);return result;
 }
 activate(id,active){return this.forms.activateParticle(id,active);}
 async ingestExecutableJSON(options){return this.swarm.ingestExecutablePrimitiveJSON(options);}
 async executeProgram(id,inputs){return this.swarm.runReconstructed(id,inputs);}
 createTool(request){return this.swarm.generateTool(request);}
 async runTool(id,input){return this.swarm.runTool(id,input);}
 registerNeural(args){return this.swarm.registerNeural(args);}
 async runNeural(id,input){return this.swarm.runNeural(id,input);}
 checkpoint(){return this.swarm.checkpoint();}
 journal(){return this.swarm.journal.export();}
 measureCoherence(options){return this.coherence.measure(options);}
 async assembleWebApp(files,options){return this.appAssembler.assemble(files,options);}
 async runAdaptive({neuralId=null,toolId=null,programId=null,input=null,inputs=null,sequence}={}){
  const policy=await this.adaptExpression(sequence?{sequence}:{}),attempts=[];
  // Neural is an optional emergent execution path, not a prerequisite to being a computer.
  if(policy.mode==='neural-eligible'&&neuralId){
   try{
    const result=await this.runNeural(neuralId,input);
    this.swarm.journal.append('adaptive-execution',{engine:'neural',ok:true,neuralId});
    return {mode:policy.mode,engine:'neural',usable:true,result};
   }catch(error){attempts.push('neural: '+error.message);}
  }
  if(programId){
   try{
    const result=await this.executeProgram(programId,inputs??input??{});
    this.swarm.journal.append('adaptive-execution',{engine:'primitive-vm',ok:true,programId});
    return {mode:policy.mode,engine:'primitive-vm',usable:true,result,attempts};
   }catch(error){attempts.push('primitive-vm: '+error.message);}
  }
  if(toolId){
   try{
    const result=await this.runTool(toolId,input);
    this.swarm.journal.append('adaptive-execution',{engine:'ato-tool',ok:true,toolId});
    return {mode:policy.mode,engine:'ato-tool',usable:true,result,attempts};
   }catch(error){attempts.push('ato-tool: '+error.message);}
  }
  this.swarm.journal.append('adaptive-execution',{engine:'awaiting-valid-operation',ok:false,attempts});
  return {mode:policy.mode,engine:'awaiting-valid-operation',usable:true,result:null,attempts};
 }
 async adaptExpression(options={}){
  const measure=this.coherence.measure(options);
  const mode=measure.coherent?'neural-eligible':measure.movingCount?'primitive-direct':'stable-or-source-driven';
  const latest=[...this.swarm.journal.entries].reverse().find(e=>e.type==='adaptive-expression')?.payload;
  if(latest?.mode!==mode)this.swarm.journal.append('adaptive-expression',{mode,previous:latest?.mode??null,levels:measure.levels.map(x=>x.score),sequence:measure.sequence});
  return {mode,usable:true,measurement:measure};
 }
 stepEmergence(options){return this.coherence.step(options);}
}
export {DIMENSIONS};

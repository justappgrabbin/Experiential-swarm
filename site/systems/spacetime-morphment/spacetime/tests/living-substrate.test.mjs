import test from 'node:test';
import assert from 'node:assert/strict';
import {LivingSubstrate} from '../substrate/living-substrate.mjs';
import {gateRow} from '../causal/causal-graph.mjs';
const program={inputs:{a:0,b:0},nodes:[{id:'sum',op:'add',inputs:['a','b']},{id:'factor',op:'const',value:3,inputs:[]},{id:'result',op:'mul',inputs:['sum','factor']}],outputs:['result']};

test('the five terms and questions are source-defined and there is one shared journal',()=>{
 const v=new LivingSubstrate();assert.equal(v.grammar().intrinsic.WHEN.term,'Axiom');assert.equal(v.grammar().intrinsic.WHO.term,'Axon');
 assert.equal(v.grammar().intrinsic.WHERE.term,'Arc-second');assert.equal(v.grammar().intrinsic.WHY.term,'Axis');
 assert.equal(v.grammar().intrinsic.WHAT.term,'Axion');assert.strictEqual(v.forms.swarm,v.swarm);
});

test('symbolic primitive composition retains exact parts and hierarchy after restore',()=>{
 const v=new LivingSubstrate();v.register({id:'p-i',symbol:'I'});v.register({id:'p-a',symbol:'A'});v.register({id:'p-e',symbol:'E'});
 const word=v.compose({id:'word',parts:['p-i','p-a','p-e'],operation:'CONCAT',governingId:'p-i'});
 assert.equal(word.value,'IAE');assert.equal(word.scale,1);assert.deepEqual(word.components,['p-i','p-a','p-e']);
 v.compose({id:'line',parts:['word','p-a'],operation:'JOIN_SPACE',dimension:'Design'});
 const r=LivingSubstrate.restore(v.checkpoint());assert.equal(r.describe('line').value,'IAE A');
 assert.equal(r.describe('line').scale,2);assert.equal(r.describe('line').chain[0].chain[1].dimension,'Evolution');
 assert.equal(r.swarm.state.ledger.get('word').dimension,'Movement');
});

test('unsupported character cannot silently acquire a dimensional identity',()=>{
 const v=new LivingSubstrate();assert.throws(()=>v.register({id:'n',symbol:'N'}),/source-defined dimension/);
 assert.equal(v.register({id:'n',symbol:'N',dimension:'Design'}).identitySource,'caller-specified');
 assert.throws(()=>v.register({id:'wrong',symbol:'I',dimension:'Being'}),/conflicts/);
});

test('position is not identity and change appends history even after checkpoint',()=>{
 const v=new LivingSubstrate();v.register({id:'x',symbol:'I'});v.register({id:'human',symbol:'E'});
 let a=v.place({subjectId:'x',frameId:'human',slot:'Axis'});
 let b=v.place({subjectId:'x',frameId:'human',slot:'Arc-second'});
 assert.equal(a.subject.identity.dimension,'Movement');assert.equal(a.placement.slot,'Axis');assert.equal(b.placement.slot,'Arc-second');
 const restored=LivingSubstrate.restore(v.checkpoint());const node=restored.describe('x');
 assert.equal(node.history.length,2);assert.equal(node.dimension,'Movement');
 assert.deepEqual(node.history.map(x=>x.slot),['Axis','Arc-second']);
});

test('64 actual gate rows, source-defined compatibility and no invented bridges',()=>{
 const v=new LivingSubstrate();v.register({id:'i',symbol:'I'});
 assert.equal([...Array(64)].map((_,i)=>gateRow(i+1)).length,64);
 const good=v.qualify({id:'i',gate:1,line:1,color:1,tone:1,base:1});assert.equal(good.dimension,'MOVEMENT');
 assert.ok(Array.isArray(good.path));assert.equal(good.modifiers.resonanceWeight,1);
 const high=v.qualify({id:'i',gate:1,line:5,color:3,tone:3,base:1});assert.equal(high.modifiers.resonanceWeight,2);
 assert.throws(()=>v.qualify({id:'i',gate:1,line:1,color:6,tone:1,base:1}),/COLOR_TONE_INCOMPATIBLE/);
 assert.throws(()=>v.qualify({id:'i',gate:1,line:1,color:1,tone:1,base:5}),/GATE_BASE_CONFLICT/);
 assert.throws(()=>v.qualify({id:'i',gate:29,line:1,color:1,tone:1}),/belongs to/);
});

test('movement sound absent is distinct from unknown; strict positional constraints',()=>{
 const v=new LivingSubstrate();v.register({id:'up',symbol:'I',point:{x:0,y:-.5},motion:'UP'});
 assert.throws(()=>v.move('up',{x:.1,y:0}),/constraint/);
 v.move('up',{x:0,y:-.25},{sound:false});v.move('up',{x:0,y:0},{sound:null});
 assert.deepEqual(v.journal().filter(x=>x.type==='substrate-movement').map(x=>x.payload.status),['absent','unknown']);
 assert.equal(v.forms._projection().coords.get('up').y,0);
});

test('PSO GA ABC HYBRID do bounded work and preserve original geometry constraints',()=>{
 for(const method of ['PSO','GA','ABC','HYBRID']){
  const v=new LivingSubstrate();v.register({id:'a',symbol:'I',point:{x:-.8,y:-.8}});v.register({id:'b',symbol:'A',point:{x:.8,y:.8}});
  v.createFormation({id:'f',dimension:'Space',memberIds:['a','b'],targetPoints:[{x:-.15,y:-.15},{x:.15,y:.15}]});
  const before=v.forms.measure('f').error;
  const r=v.optimize('f',{method,steps:18,population:15,seed:23});
  assert.equal(r.stages.length,18);assert.ok(r.afterCost<=r.beforeCost+1e-10);assert.ok(v.forms.measure('f').error<=before+1e-8);
  const cp=v.checkpoint();const restored=LivingSubstrate.restore(cp);
  assert.equal(restored.forms.measure('f').error,v.forms.measure('f').error);
  assert.ok(restored.journal().some(x=>x.type==='formation-optimization'));
 }
});

test('real local JS primitive VM, generated ATO tool, neural formation all coexist in one runtime',async()=>{
 const v=new LivingSubstrate();
 const ingested=await v.ingestExecutableJSON({id:'calculation',source:JSON.stringify(program),samples:[{a:2,b:3}]});assert.equal(ingested.executable,true);
 assert.deepEqual((await v.executeProgram('calculation',{a:2,b:3})).returnValue,{result:15});
 const tool=v.createTool({purpose:'orchestrate a workflow system',dimension:'Space',input:'sense build test mount'});
 assert.ok(tool.automaton);const execution=await v.runTool(tool.automaton.id,'sense build test mount');
 assert.equal(execution.outputs[tool.automaton.id].output,'sense build test mount');
 v.registerNeural({id:'neural-a',address:{dimension:'Being',gate:1}});
 const neural=await v.runNeural('neural-a',[1,0,0,0]);assert.equal(neural.output.length,3);
 const restored=LivingSubstrate.restore(v.checkpoint());
 assert.deepEqual((await restored.executeProgram('calculation',{a:3,b:4})).returnValue,{result:21});
 assert.ok(restored.swarm.mesh.automatons.has(tool.automaton.id));
});

test('offline/no-web/no-workers core operations are synchronous and deterministic',()=>{
 const backup={fetch:globalThis.fetch,WebSocket:globalThis.WebSocket,Worker:globalThis.Worker,SharedWorker:globalThis.SharedWorker};
 try{
  for(const n of Object.keys(backup))Object.defineProperty(globalThis,n,{value:()=>{throw Error('forbidden global: '+n);},configurable:true,writable:true});
  const v=new LivingSubstrate();v.register({id:'m',symbol:'M',point:{x:0,y:0},motion:'STILL'});
  assert.equal(v.qualify({id:'m',gate:29,line:1,color:1,tone:1}).dimension,'BEING');
  assert.deepEqual(v.forms._projection().coords.get('m'),{x:0,y:0});
 }finally{for(const [k,val]of Object.entries(backup))Object.defineProperty(globalThis,k,{value:val,configurable:true,writable:true});}
});

test('caller-driven pulse self-organizes measured shape and journal survives restore',()=>{
 const v=new LivingSubstrate();v.register({id:'first',symbol:'I',point:{x:-.75,y:-.8}});v.register({id:'second',symbol:'A',point:{x:.75,y:.8}});
 v.createFormation({id:'w',dimension:'Space',memberIds:['first','second'],targetPoints:[{x:-.2,y:-.2},{x:.2,y:.2}]});
 const before=v.forms.measure('w').error;
 const pulse=v.pulse('w',{targetError:.01,steps:15,seed:17});
 assert.equal(pulse.action,'optimize');assert.ok(pulse.afterError<before);
 const restored=LivingSubstrate.restore(v.checkpoint());
 assert.ok(restored.journal().some(e=>e.type==='substrate-pulse'));
 const stable=restored.pulse('w',{targetError:100});assert.equal(stable.action,'stable');
});

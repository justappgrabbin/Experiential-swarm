import test from 'node:test';
import assert from 'node:assert/strict';
import {LivingSubstrate} from '../substrate/living-substrate.mjs';
const dims=[['Movement','I'],['Evolution','A'],['Being','E'],['Design','U'],['Space','O']];
function seeded({groups=dims,dir=1}={}){
 const s=new LivingSubstrate();
 for(let d=0;d<groups.length;d++){
  const [dimension,symbol]=groups[d];
  for(let j=0;j<3;j++){
   const id=`${dimension}-${j}`;
   const x=-.4+d*.16+j*.018,y=-.12+j*.021;
   s.register({id,dimension,symbol,point:{x,y}});
   s.move(id,{x:x+.035*dir,y},{sound:false});
  }
 }
 return s;
}

test('three observed coherence levels synthesize real executable relation-derived neural program',async()=>{
 const s=seeded();const m=s.measureCoherence();
 assert.equal(m.coherent,true);assert.equal(m.levels.length,3);assert.ok(m.levels.every(x=>x.score>.99));
 assert.deepEqual(m.partialSequences.map(x=>x.dimension),['Being','Movement','Space','Design','Evolution']);
 assert.equal(m.perspectives.length,5);assert.ok(m.perspectives.every(row=>row.length===5));
 const out=await s.stepEmergence();assert.equal(out.status,'emergent');assert.equal(Object.keys(out.output).length,5);
 assert.ok(Object.values(out.output).every(x=>Number.isFinite(x)));
 assert.equal(s.swarm.vm.constructor.name,'PrimitiveExecutionVM');
 assert.ok(s.journal().some(x=>x.type==='coherence-neural-transition'&&x.payload.active));
 assert.ok(s.journal().some(x=>x.type==='coherence-neural-execution'));
});

test('the SAME dimensional source contributions are re-ordered by the user without identity loss',()=>{
 const s=seeded();const a=s.measureCoherence({sequence:['Space','Design','Movement']});
 const b=s.measureCoherence({sequence:['Movement','Design','Space']});
 assert.deepEqual(a.partialSequences.map(x=>x.question),['WHO','WHY','WHEN']);
 assert.deepEqual(b.partialSequences.map(x=>x.question),['WHEN','WHY','WHO']);
 assert.deepEqual(a.partialSequences[0].sourceIds,b.partialSequences[2].sourceIds);
 assert.equal(a.partialSequences[0].letters[0].nato,'Oscar');
 assert.equal(a.partialSequences[0].letters[0].symbol,'O');
});

test('level 3 cross-origin interference deactivates network even when level 2 remains coherent',async()=>{
 const s=seeded(),first=await s.stepEmergence();assert.equal(first.formed,true);
 for(let j=0;j<3;j++){const id=`Being-${j}`,p=s.forms._projection().coords.get(id);
  s.move(id,{x:p.x-.07,y:p.y},{sound:false});
 }
 const m=s.measureCoherence();assert.ok(m.levels[1].score>.99,'dimension remains internally aligned');
 assert.ok(m.levels[2].score<.75,'inter-dimension alignment failed');
 const failed=await s.stepEmergence();assert.equal(failed.status,'inactive');assert.equal(failed.output,null);
 assert.equal(s.journal().filter(e=>e.type==='coherence-neural-transition').at(-1).payload.active,false);
});

test('level 1 local interference changes emergent eligibility and never overwrites states',async()=>{
 const s=seeded();await s.stepEmergence();
 const p=s.forms._projection().coords.get('Movement-0');
 s.move('Movement-0',{x:p.x-.07,y:p.y},{sound:false});
 const m=s.measureCoherence();assert.ok(m.levels[0].score<1);assert.ok(m.interference.level1>0);
 assert.equal(s.swarm.state.ledger.get('Movement-0').dimension,'Movement');
});

test('neural formation requires moving evidence, at least three origin dimensions; absence never invents motion',async()=>{
 const s=new LivingSubstrate();for(let i=0;i<3;i++)s.register({id:`s${i}`,symbol:'I',point:{x:0,y:i*.05}});
 const before=s.journal().length,m=s.measureCoherence();assert.equal(m.coherent,false);assert.equal(m.reason,'insufficient-observations');
 assert.equal(s.journal().length,before,'measurement does not append events');
 const out=await s.stepEmergence();assert.equal(out.formed,false);assert.equal(s.journal().length,before);
});

test('checkpoint restores movements, sparse histories and previous emergence transitions in ONE journal',async()=>{
 const s=seeded();await s.stepEmergence();const cp=s.checkpoint(),r=LivingSubstrate.restore(cp);
 assert.equal(r.measureCoherence().coherent,true);assert.deepEqual(r.measureCoherence().originVectors,s.measureCoherence().originVectors);
 assert.equal(r.journal().length,s.journal().length);
 const orig=r.journal().filter(x=>x.type==='coherence-neural-transition').length;
 await r.stepEmergence();assert.equal(r.journal().filter(x=>x.type==='coherence-neural-transition').length,orig,'no duplicated formation');
 assert.ok(r.journal().length>s.journal().length,'new inference appended after restore');
});

test('sufficient coherence is configurable and directional score scale is bounded',async()=>{
 const s=seeded({groups:dims.slice(0,2)});assert.equal(s.measureCoherence().coherent,false);
 assert.equal((await s.stepEmergence()).formed,false);
 assert.throws(()=>s.measureCoherence({sequence:['Movement','Movement']}),/unique/);
 assert.throws(()=>new s.coherence.constructor(s,{settings:{minMoving:0}}),/invalid/);
});

test('large particle counts use bounded local comparisons and compact neural journal entries',async()=>{
 const s=new LivingSubstrate();for(let i=0;i<240;i++){
  const [dimension,symbol]=dims[i%5],id=`heavy-${i}`,p={x:-.1+(i%9)*.001,y:-.1+(i%11)*.001};
  s.register({id,symbol,dimension,point:p});s.move(id,{x:p.x+.02,y:p.y});
 }
 const m=s.measureCoherence();assert.equal(m.coherent,true);
 assert.ok(m.levels[0].evidencePairs<=240*24);
 await s.stepEmergence();
 const e=s.journal().findLast(x=>x.type==='coherence-neural-execution');
 assert.ok(e);assert.ok(JSON.stringify(e.payload).length<300);
});

test('after an L3 collapse, later aligned movements reconstruct a valid formation without deleting history',async()=>{
 const s=seeded();await s.stepEmergence();
 for(let j=0;j<3;j++){const id=`Being-${j}`,p=s.forms._projection().coords.get(id);s.move(id,{x:p.x-.07,y:p.y},{sound:false});}
 assert.equal((await s.stepEmergence()).formed,false);
 for(let j=0;j<3;j++){const id=`Being-${j}`,p=s.forms._projection().coords.get(id);s.move(id,{x:p.x+.06,y:p.y},{sound:false});}
 assert.equal((await s.stepEmergence()).formed,true);
 const transitions=s.journal().filter(e=>e.type==='coherence-neural-transition');
 assert.deepEqual(transitions.map(e=>e.payload.active),[true,false,true]);
});

test('all five source-defined pages retain macro/micro positions while sharing one authoritative ledger',()=>{
 const s=seeded(),m=s.measureCoherence();
 assert.equal(m.pages.length,5);
 assert.deepEqual(m.pages.find(x=>x.dimension==='Evolution').sourcePage.macro,['Evolution','Gravity','Memory','Taste','Love','Light']);
 const b=m.pages.find(x=>x.dimension==='Being');
 assert.equal(b.sourcePage.micro,'The Body');assert.equal(b.macro.length,5);assert.equal(b.micro.length,5);
 assert.equal(b.macro[1].functionsStatus,'undetermined from supplied source page');
 assert.equal(s.forms.swarm,s.swarm,'one owner for all projections');
});

test('sufficient level-1 interference alone is measured explicitly and disables formation',async()=>{
 const s=seeded();await s.stepEmergence();
 // Disrupt every other nearby particle, including the same native dimension.
 for(let d=0;d<5;d++)for(let j=0;j<3;j++)if((d+j)%2===0){
  const id=`${dims[d][0]}-${j}`,p=s.forms._projection().coords.get(id);
  s.move(id,{x:p.x-.07,y:p.y},{sound:false});
 }
 const m=s.measureCoherence();assert.ok(m.levels[0].score<.75);
 assert.ok(m.interference.level1>.25);
 assert.equal((await s.stepEmergence()).formed,false);
});

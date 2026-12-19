import test from 'node:test';
import assert from 'node:assert/strict';
import {SemanticSpacetime} from '../spacetime/core.mjs';
import {fragment,compose,identity,parallel,equivalent,atomicWithin} from '../spacetime/relations.mjs';
import {evaluate,robustness,transferDirections,updatePolicy,selectPolicy} from '../spacetime/reward.mjs';
import {makeMesh,meshMetrics,meshOBJ,entitySVG,imdctOverlap} from '../spacetime/media.mjs';
import {GENRES,genreProfile,extract,buildPremise,simulate,initialAdventure,turn,novelHTML} from '../spacetime/story.mjs';
const manuscript='Mira wanted to discover the beacon. Arun said the forest must be protected. Mira was curious. Arun feared the ancient machine. They entered the ruined observatory, where light flickered.';
test('typed relations compose and preserve finite contextual equivalence',()=>{
 const a=fragment('plus','n','n',x=>x+1),b=compose(a,a),c=fragment('two','n','n',x=>x+2);
 const context=[0,1,2].map(x=>({id:String(x),from:'n',to:'n',input:x,measure:v=>v/5}));
 assert.equal(equivalent(b,c,context).equivalent,true);
 assert.equal(equivalent(compose(identity('n'),b),c,context).equivalent,true);
 assert.deepEqual(parallel(a,b).apply([1,1]),[2,3]);
 assert.throws(()=>compose(a,identity('text')),/incompatible/);
 assert.equal(atomicWithin([.4,.6],[[.2,.3]]),true);
 assert.equal(atomicWithin([.4,.6],[[.2,.1]]),false);
});
test('formal liveness, invariance and incomplete windows reject missing evidence',()=>{
 const trace=[{x:0,y:1},{x:.3,y:1},{x:.8,y:-.1}],f={op:'eventually',start:0,end:2,arg:{op:'ge',metric:'x',value:.5}};
 assert.ok(robustness(f,trace)>0);
 const specs=[{id:'goal',hard:true,formula:f},{id:'safe',hard:true,formula:{op:'always',start:0,end:2,arg:{op:'ge',metric:'y',value:0}}}];
 const r=evaluate(specs,trace);assert.equal(r.valid,false);assert.equal(r.reward,0);
 assert.equal(evaluate([{id:'missing',hard:true,formula:{...f,end:9}}],trace).valid,false);
});
test('normalized signed direction transfers across differing measurement scales',()=>{
 const r=transferDirections([{metric:'progress',primitive:'advance',low:0,high:1,sign:1}],[{metric:'distance',primitive:'advance',low:0,high:10,sign:-1}],{progress:.2},{progress:.7});
 assert.ok(Math.abs(r.predictions[0].delta+5)<1e-8);
 assert.equal(selectPolicy(['a','b'],{a:{n:1,mean:.5}},1),'b');
 assert.deepEqual(updatePolicy({n:1,mean:.5},1),{n:2,mean:.75});
});
test('ingestion uses original Klein pattern memory, dedupes and preserves graph on restore',()=>{
 const s=new SemanticSpacetime(),a=s.ingest({name:'manuscript.txt',kind:'text',text:manuscript});
 const duplicate=s.ingest({name:'another.txt',kind:'text',text:manuscript});
 assert.equal(a.id,duplicate.id);assert.equal(s.sources().length,1);
 assert.ok(s.recognize('mira').neighbors.length);assert.ok(s.coordinate(a.id).neighbors.length);
 const recovered=SemanticSpacetime.restore(s.checkpoint());
 assert.deepEqual(recovered.stats(),s.stats());assert.deepEqual(recovered.recognize('mira'),s.recognize('mira'));
});
test('user state and phase histories remain distinct and use donor phase engine',()=>{
 const s=new SemanticSpacetime();s.recordUserPhase({userId:'one',phaseId:'novel',observation:{vector:[0,1,1,0]}});
 s.recordUserPhase({userId:'two',phaseId:'novel',observation:{vector:[1,0,0,1]}});
 s.recordUserPhase({userId:'one',phaseId:'study',observation:{progress:1}});
 assert.equal(s.userState('one').phaseSpaces.novel.length,1);
 assert.equal(s.userState('two').phaseSpaces.novel[0].transformation.trace.length,5);
 assert.equal(s.sources().length,0);assert.equal(s.entities().length,0);
});
test('two source absorptions evolve physical mesh under one persistent identity',()=>{
 const s=new SemanticSpacetime(),a=s.ingest({name:'a',kind:'text',text:manuscript}),b=s.ingest({name:'photo',kind:'image',features:{averageRGB:[100,110,120],edgeDensity:.3}});
 const first=s.growEntity({sourceId:a.id}),next=s.growEntity({sourceId:b.id,entityId:first.id});
 assert.equal(first.id,next.id);assert.equal(next.revision,2);assert.ok(next.mesh.vertices.length>first.mesh.vertices.length);
 assert.equal(next.metrics.manifold,true);assert.equal(next.metrics.connected,true);assert.equal(next.metrics.euler,2);
 assert.deepEqual(s.growEntity({sourceId:b.id,entityId:first.id}),next);
 assert.match(meshOBJ(next.mesh,next.id),/^o /);assert.match(entitySVG(next),/<polygon/);assert.equal(s.coordinate(b.id).neighbors[0].to,first.id);
});
test('genres alter simulation parameters, actual simulation paths and generated novel',()=>{
 for(const g of Object.keys(GENRES)){const p=genreProfile([g]);assert.ok(p.pace>0&&p.gravity>0);}
 const facts=extract(manuscript);assert.ok(facts.characters.some(c=>c.name==='Mira'));assert.ok(facts.rules.length);
 const a=buildPremise([],manuscript,['action']),b=buildPremise([],manuscript,['romance']);
 assert.notEqual(a.profile.pace,b.profile.pace);
 const aw=simulate(a,13,()=> 'explore'),bw=simulate(b,13,()=> 'explore');
 assert.notEqual(aw.progress,bw.progress);assert.match(novelHTML(aw),/Chapter 1/);
 const different=turn(initialAdventure(a),'investigate',13);assert.notEqual(different.events[0].prose,aw.events[0].prose);
 assert.ok(a.structure.relations.length);
});
test('core executable program verified against independent fixtures and wrong answer rejected',async()=>{
 const s=new SemanticSpacetime(),program={inputs:{a:0,b:0},nodes:[{id:'sum',op:'add',inputs:['a','b']}],outputs:['sum']};
 const a=s.ingest({name:'sum',kind:'program',text:JSON.stringify(program)});
 assert.equal((await s.verifyProgram({sourceId:a.id,program,samples:[{a:1,b:8}],expected:[{sum:9}]})).passed,true);
 const bad={inputs:{a:0,b:0},nodes:[{id:'sum',op:'mul',inputs:['a','b']}],outputs:['sum']};
 const b=s.ingest({name:'bad',kind:'program',text:JSON.stringify(bad)});
 assert.equal((await s.verifyProgram({sourceId:b.id,program:bad,samples:[{a:3,b:4}],expected:[{sum:7}]})).passed,false);
});
test('adaptive generation retains valid candidates, transfers prior only across verified target runs, restores phases',async()=>{
 const s=new SemanticSpacetime();s.ingest({name:'story',kind:'text',text:manuscript});
 const a=await s.generate({genres:['action','fantasy'],attempts:4}),b=await s.generate({genres:['mystery'],attempts:4});
 assert.equal(a.status,'accepted');assert.equal(b.candidates.length,4);assert.equal(Object.values(b.transfer.priorByPolicy).filter(x=>x!==null).length,4);
 assert.ok(s.rows('reinforcement').some(r=>r.transferError!==null));assert.equal(s.rows('accomplishment').every(r=>r.coinStatus.startsWith('proposed')),true);
 const w=s.advance(b.id,'connect');assert.equal(w.tick,1);s.feedback(b.id,4);
 const restored=SemanticSpacetime.restore(s.checkpoint());assert.equal(restored.advance(b.id,'investigate').tick,2);assert.equal(restored.rows('feedback').length,1);
});
test('source research never executed and MDCT renders finite normalized sound',()=>{
 const s=new SemanticSpacetime(),r=s.ingest({name:'paper',kind:'research',text:'Abstract: relational composition.'});
 assert.equal(r.operational,'data-only');assert.ok(s.recognize('relational').neighbors.length);
 const N=16,frame=Array(N).fill(0);frame[3]=1;const audio=imdctOverlap([frame,frame],{N});
 assert.equal(audio.length,48);assert.ok(audio.some(x=>x!==0));assert.ok(audio.every(x=>Number.isFinite(x)&&Math.abs(x)<=1));
});

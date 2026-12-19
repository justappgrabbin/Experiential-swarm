import {test} from 'node:test';
import assert from 'node:assert/strict';
import {SkillMesh} from './skill-mesh.mjs';
import {WorldContact} from './world-contact.mjs';
import {enactPlan} from './enact-plan.mjs';
test('unexpected observed consequence changes remaining procedure',async()=>{
 const mesh=new SkillMesh();mesh.join('a',[{gate:48}]);
 let facts=['wet','empty'];
 const actions=[{id:'absorb',skill:'clean',predicate:'transform',what:'water',from:'surface',why:'dry',requires:['wet','empty'],add:['dry','full'],remove:['wet','empty'],contact:{channel:'street',target:'absorb'}},{id:'squeeze',skill:'clean',predicate:'transform',what:'water',from:'surface',why:'dry',requires:['full'],add:['empty'],remove:['full'],contact:{channel:'street',target:'squeeze'}},{id:'replace',skill:'clean',predicate:'transform',what:'water',from:'surface',why:'dry',requires:['broken'],add:['empty'],remove:['broken'],contact:{channel:'street',target:'replace'}}];
 const world=new WorldContact({authorize:()=>true,monitor:(_,a)=>{facts=a.target==='absorb'?['dry','broken']:['dry','empty'];return {enacted:true,observation:facts.join(',')};}});
 const contact=world.actor('a');contact.forecast('absorb then squeeze');
 const result=await enactPlan({actor:mesh.actor('a'),contact,perceive:()=>({facts,actions}),goal:['dry','empty']});
 assert.equal(result.status,'goal-observed');assert.deepEqual(result.trace.map(x=>x.action),['absorb','replace']);
 assert.equal(world.evidence().filter(x=>x.kind==='consequence').length,2);console.log(result);
});

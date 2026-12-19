import {test} from 'node:test';
import assert from 'node:assert/strict';
import {SkillMesh} from './skill-mesh.mjs';
import {composePlans} from './planner.mjs';
test('compose from perceived action contracts, not supplied procedures',()=>{
 const clean={id:'absorb',skill:'clean',predicate:'remove',what:'water',from:'surface',why:'dry',requires:['wet','empty'],add:['dry','full'],remove:['wet','empty']};
 const dispose={id:'squeeze',skill:'dispose',predicate:'transfer',what:'water',from:'sponge',why:'empty',requires:['full'],add:['empty'],remove:['full']};
 const alternative={...clean,id:'evaporate',predicate:'evaporate',requires:['wet'],add:['dry'],remove:['wet']};
 const mesh=new SkillMesh();for(const id of ['a','b','peer','control'])mesh.join(id,[{gate:id==='control'?16:48}]);
 const perception={facts:['wet','empty'],goal:['dry','empty'],actions:[dispose,clean,alternative]};
 const plans=composePlans(perception);assert.equal(plans.length,2);assert.ok(plans.some(p=>p.map(a=>a.id).join(',')==='absorb,squeeze'));
 const count=id=>Array.from({length:1000},(_,i)=>mesh.actor(id).plan(perception,()=> (i+.5)/1000)).filter(p=>p.length===2).length;
 const before=count('peer');for(const [actor,a] of [['a',clean],['b',dispose]])mesh.record({id:actor,actor,gate:48,skill:a.skill,action:a.id,gain:1,morphology:a});
 assert.ok(count('peer')>before);assert.equal(count('control'),before);assert.equal(mesh.events.size,2);
 assert.deepEqual(composePlans({...perception,actions:[dispose,clean],facts:['wet']}),[]);
 assert.equal(mesh.actor("peer").plan({...perception,actions:[]}),null);
 console.log({before,after:count('peer'),control:count('control'),plans:plans.map(p=>p.map(a=>a.id))});
});

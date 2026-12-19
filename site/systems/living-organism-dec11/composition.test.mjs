import {test} from 'node:test';
import assert from 'node:assert/strict';
import {SkillMesh} from './skill-mesh.mjs';
// A host supplies feasible ordered plans; the mesh only biases selection.
test('independent partial skills combine without fabricating a completed practice event',()=>{
 const mesh=new SkillMesh(); for(const id of ['a','b','peer','control'])mesh.join(id,[{gate:id==='control'?16:48}]);
 const remove={predicate:'remove',what:'water',from:'surface',why:'dry'};
 const dispose={predicate:'transfer',what:'water',from:'sponge',why:'empty'};
 const plans=[[{...remove,skill:'clean',verb:'absorb'},{...dispose,skill:'dispose',verb:'squeeze'}],[{...remove,skill:'clean',verb:'absorb'},{...dispose,skill:'dispose',predicate:'observe'}]];
 const count=id=>Array.from({length:1000},(_,i)=>mesh.actor(id).choosePlan(plans,()=> (i+.5)/1000)).filter(p=>p===plans[0]).length;
 assert.equal(count('peer'),500);
 mesh.record({id:'a1',actor:'a',gate:48,skill:'clean',action:'wipe',gain:1,morphology:remove});
 assert.equal(count('peer'),500); // both plans benefit equally
 mesh.record({id:'b1',actor:'b',gate:48,skill:'dispose',action:'wring',gain:1,morphology:dispose});
 const result=count('peer'); assert.ok(result>500);assert.equal(count('control'),500);
 assert.equal(mesh.events.size,2);assert.equal(mesh.actor('peer').record,undefined);
 console.log('composed plan selections:',result,'/1000; control 500; recorded practice events:',mesh.events.size);
});

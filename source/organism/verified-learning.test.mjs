import {test} from 'node:test';
import assert from 'node:assert/strict';
import {WorldContact} from './world-contact.mjs';
import {SkillMesh} from './skill-mesh.mjs';
import {VerifiedLearning} from './verified-learning.mjs';
test('only host-verified enacted consequences distribute gains; replay is idempotent',async()=>{
 const world=new WorldContact({authorize:(_,a)=>a.target!=='denied',monitor:async(_,a)=>({enacted:a.target==='clean',observation:a.target==='clean'?'surface dry':'no change',helper:'helper'})});
 const mesh=new SkillMesh(); for(const [id,gate] of [['joe',48],['peer',48],['control',16]])mesh.join(id,[{gate}]);
 const bridge=new VerifiedLearning({world,mesh,namespace:'experiment',evaluate:(a,o)=>o.observation==='surface dry'?{gate:48,skill:'clean',action:'wipe',gain:1,morphology:{predicate:'remove',what:'water',from:'surface',why:'dry'}}:null});
 const joe=world.actor('joe');joe.forecast('I will clean');
 await joe.contact({channel:'phone',target:'denied'});joe.recall('I cleaned everything');bridge.reconcile();assert.equal(mesh.events.size,0);
 await joe.contact({channel:'phone',target:'failed'});joe.recall('I cleaned everything');bridge.reconcile();assert.equal(mesh.events.size,0);
 await joe.contact({channel:'phone',target:'clean'});bridge.reconcile();bridge.reconcile();
 assert.equal(mesh.events.size,1);assert.equal(mesh.get('joe').skills.get('clean').get('wipe'),1);assert.equal(mesh.get('peer').skills.get('clean').get('wipe'),.1);assert.equal(mesh.get('control').skills.size,0);
 assert.equal(world.evidence().findLast(e=>e.kind==='consequence').helper,'helper');
});

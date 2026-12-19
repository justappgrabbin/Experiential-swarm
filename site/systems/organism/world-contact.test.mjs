import test from 'node:test'; import assert from 'node:assert/strict'; import {WorldContact} from './world-contact.mjs';
test('host records forecasts, denied actions, monitor consequences and recall separately',async()=>{
 let calls=0; const world=new WorldContact({authorize:(id,a)=>id==='experienced'&&a.channel==='phone',monitor:async()=>{calls++;return {enacted:true,observation:'door opened',helper:'resident'};}});
 const a=world.actor('experienced'), b=world.actor('control');
 await assert.rejects(a.contact({channel:'phone',target:'door'}),/forecast/);
 a.forecast('door stays closed'); b.forecast('unknown');
 assert.throws(()=>a.forecast('changed'),/forecast/);
 assert.deepEqual(await b.contact({channel:'phone',target:'door'}),{ok:false});
 assert.deepEqual(await a.contact({channel:'phone',target:'door'}),{ok:true,observation:'door opened'});
 a.recall('resident helped'); assert.equal(calls,1); assert.equal(b.evidence,undefined);
 const events=world.evidence(); assert.equal(events.find(e=>e.kind==='consequence').helper,'resident');
 assert.equal(events.find(e=>e.kind==='consequence').agent,'experienced'); events[0].prediction='tampered'; assert.equal(world.evidence()[0].prediction,'door stays closed');
});

import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {SemanticSpacetime} from '../spacetime/core.mjs';
import vm from 'node:vm';
const create=vm.runInThisContext(readFileSync('spacetime/qualities.js','utf8')+'\nqualityEngine');
test('paired probe resolves ambiguity, re-identification preserves individual meshes and replay',async()=>{
 const sys=new SemanticSpacetime(),e=create(sys);
 const a=await e.learn(e.specimen(0),'bright'),b=await e.learn(e.specimen(1),'quiet'),c=await e.learn(e.specimen(0),'');
 assert.deepEqual(a.units,b.units);assert.equal(a.id,c.id);assert.equal(c.match,'bright');assert.equal(b.match,null);
 for(const j of [0,1,3])assert.equal(a.gains[j],b.gains[j]);
 assert.ok(a.gains[2]>0&&b.gains[2]<0);
 for(const u of c.units){assert.ok(b.mesh[u].nodes.length>a.mesh[u].nodes.length);assert.equal(c.mesh[u].edges[0].count,2)}
 const replay=create(SemanticSpacetime.restore(sys.checkpoint()));assert.deepEqual(replay.latest(),c)
});
test('blind continuous fixture, three built-ins and held-out trajectory',async()=>{
 const e=create(new SemanticSpacetime());
 for(const f of [e.specimen(0),e.specimen(1),e.specimen(2),(x,p,t)=>.53*x+.21*p+.07*t+.045*p*t]){
 const q=await e.learn(f,'',3);console.log(q.gains,q.check.error,q.check.baseline);assert.ok(q.check.error<1e-10&&q.check.baseline>.001);assert.equal(q.samples[0].order[0],'Recovery')}
});
test('reject nonlinear unknown before mutation',async()=>{
 const e=create(new SemanticSpacetime());await assert.rejects(()=>e.learn((x,p,t)=>p*p+t,''));assert.equal(e.rows().length,0)
});

import test from 'node:test';import assert from 'node:assert/strict';
import {AssembledSwarm} from '../assembled-swarm.mjs';
test('existing reducer inspects real JavaScript source and retains structure',async()=>{
 const s=new AssembledSwarm();const r=await s.inspectSource('js:1','export function square(x){return x*x}',{name:'square.js'});
 assert.equal(r.source.kind,'javascript');assert.ok(r.decomposition.primitiveCount>0);assert.equal(r.executableIR,false);
 assert.equal(AssembledSwarm.restore(s.checkpoint()).sourceReducer.records.length,1);
});
test('JSON source is reduced without claiming executable reconstruction',async()=>{
 const s=new AssembledSwarm();const r=await s.inspectSource('json:1','{"hello":[1,2]}',{name:'data.json'});
 assert.equal(r.source.kind,'json');assert.ok(r.decomposition.primitiveCount>0);assert.equal(r.executableIR,false);
});
test('duplicate source IDs are rejected',async()=>{
 const s=new AssembledSwarm();await s.inspectSource('x','abc',{name:'a.txt'});
 await assert.rejects(()=>s.inspectSource('x','def',{name:'b.txt'}),/duplicate/);
});

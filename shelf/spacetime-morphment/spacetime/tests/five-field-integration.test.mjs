import test from 'node:test';
import assert from 'node:assert/strict';
import {AssembledSwarm} from '../assembled-swarm.mjs';
test('existing five-field compiler classifies real source reduction and survives checkpoint',async()=>{
 const s=new AssembledSwarm();
 const r=await s.inspectSource('five:js','export function square(x){return x*x}',{name:'square.js'});
 assert.equal(r.fieldMap.schema,'synthia.five-field-execution-map.v1');
 assert.deepEqual(r.fieldMap.order,['shared','knowledge','causal','dependency','stateSpace']);
 assert.ok(r.fieldMap.fields.knowledge.some(x=>x.kind==='definition'&&x.value==='square'));
 assert.ok(r.fieldMap.fields.stateSpace.length>0);
 assert.equal(r.executableIR,false);
 const restored=AssembledSwarm.restore(s.checkpoint());
 assert.deepEqual(restored.sourceReducer.records[0].fieldMap,r.fieldMap);
});
test('five-field mapping distinguishes dependencies without pretending execution',async()=>{
 const s=new AssembledSwarm();const r=await s.inspectSource('five:dep','import x from "external"; export const y=x;', {name:'dep.js'});
 assert.ok(r.fieldMap.fields.dependency.some(x=>x.kind==='module'));
 assert.equal(r.executableIR,false);
});

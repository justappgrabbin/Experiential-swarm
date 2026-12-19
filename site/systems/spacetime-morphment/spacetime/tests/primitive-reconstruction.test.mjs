import test from 'node:test';import assert from 'node:assert/strict';
import {AssembledSwarm} from '../assembled-swarm.mjs';
const program={inputs:{x:0,y:0},nodes:[{id:'total',op:'add',inputs:['x','y']},{id:'factor',op:'const',value:3,inputs:[]},{id:'scaled',op:'mul',inputs:['total','factor']}],outputs:['scaled']};
test('reduce to primitive parts, reconstruct executable graph without original program',async()=>{
 const s=new AssembledSwarm();s.reducePrimitiveProgram('math',program);
 const reconstructed=s.reconstructPrimitiveProgram('math');assert.deepEqual(reconstructed.nodes,program.nodes);
 assert.deepEqual((await s.runReconstructed('math',{x:4,y:2})).returnValue,{scaled:18});
 const cp=structuredClone(s.checkpoint());const restored=AssembledSwarm.restore(cp);
 assert.deepEqual((await restored.runReconstructed('math',{x:4,y:2})).returnValue,{scaled:18});
});
test('missing or tampered primitive is rejected',()=>{
 const s=new AssembledSwarm();s.reducePrimitiveProgram('math',program);const cp=s.checkpoint();cp.primitiveCatalog.parts.pop();assert.throws(()=>AssembledSwarm.restore(cp),/missing or corrupt primitive/);
});
test('unresolved graph dependencies rejected',()=>{
 const s=new AssembledSwarm();assert.throws(()=>s.reducePrimitiveProgram('broken',{nodes:[{id:'a',op:'add',inputs:['missing',{value:1}]}]}),/unresolved dependency/);
});

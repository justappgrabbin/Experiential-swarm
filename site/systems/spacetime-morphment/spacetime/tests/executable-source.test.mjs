import test from 'node:test';
import assert from 'node:assert/strict';
import {AssembledSwarm} from '../assembled-swarm.mjs';
const program={inputs:{a:0,b:0},nodes:[{id:'sum',op:'add',inputs:['a','b']},{id:'square',op:'mul',inputs:['sum','sum']}],outputs:['square']};
test('real JSON source reduces, reconstructs, and verifies behavioral equivalence',async()=>{
 const s=new AssembledSwarm();const result=await s.ingestExecutablePrimitiveJSON({id:'calc',source:JSON.stringify(program),samples:[{a:2,b:3},{a:-4,b:1}]});
 assert.equal(result.executable,true);assert.deepEqual(result.checks.map(x=>x.equivalent),[true,true]);
 assert.deepEqual((await s.runReconstructed('calc',{a:2,b:3})).returnValue,{square:25});
 const restored=AssembledSwarm.restore(s.checkpoint());
 assert.deepEqual((await restored.runReconstructed('calc',{a:-4,b:1})).returnValue,{square:9});
});
test('rejects unsupported operations rather than claiming executable reduction',async()=>{
 const s=new AssembledSwarm();await assert.rejects(()=>s.ingestExecutablePrimitiveJSON({id:'bad',source:JSON.stringify({nodes:[{id:'x',op:'unknown'}]})}),/unsupported/);
});
test('rejects invalid JSON source',async()=>{
 const s=new AssembledSwarm();await assert.rejects(()=>s.ingestExecutablePrimitiveJSON({id:'bad',source:'not json'}),/invalid JSON/);
});

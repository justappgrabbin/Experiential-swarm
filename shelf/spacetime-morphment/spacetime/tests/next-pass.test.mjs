import test from 'node:test';import assert from 'node:assert/strict';
import {AssembledSwarm} from '../assembled-swarm.mjs';
test('restores mounted tool and neural formation without new runtime',async()=>{
 const s=new AssembledSwarm();const t=s.generateTool({purpose:'orchestrate a workflow system',dimension:'Space',input:'sense build test mount'});
 s.registerNeural({id:'seed',address:{dimension:'Being',gate:1}});
 const cp=structuredClone(s.checkpoint());const restored=AssembledSwarm.restore(cp);
 assert.equal(restored.mesh.automatons.has(t.tool.id),true);
 const run=await restored.runTool(t.tool.id,'hello');assert.equal(run.outputs[t.tool.id].output,'hello');
 const n=await restored.runNeural('seed',[1,0,0,0]);assert.equal(n.output.length,3);
 assert.deepEqual(restored.state.checkpoint(),cp.state);
});
test('rejects tampered checkpoint sequence',()=>{const s=new AssembledSwarm();s.registerNeural({id:'a'});const cp=s.checkpoint();cp.events[0].seq=4;assert.throws(()=>AssembledSwarm.restore(cp),/sequence/)});

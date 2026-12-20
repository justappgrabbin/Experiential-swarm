import {test} from 'node:test';
import assert from 'node:assert/strict';
import {EmbodiedVoice,localVoice} from './embodied-voice.mjs';
import {LiveSwarm} from './swarm_live.mjs';
test('voice adapter drives real body and receives measured consequence',async()=>{
 const body=new LiveSwarm(),events=[],prompts=[];
 const voice=new EmbodiedVoice({body,record:e=>events.push(e),generate:async p=>{prompts.push(JSON.parse(p));return prompts.length===1?'{"forecast":"tick advances","action":"step"}':'observed';}});
 const r=await voice.turn('move');assert.equal(body.t,1);assert.equal(r.after.tick,1);assert.ok(r.receipt.result.fired>0);assert.deepEqual(prompts[1].receipt,r.receipt);assert.deepEqual(events.map(e=>e.kind),['forecast','consequence','recall']);
});
test('invalid action cannot move body; missing weights fail explicitly',async()=>{
 const body=new LiveSwarm();const voice=new EmbodiedVoice({body,generate:async()=>'{"forecast":"x","action":"phone"}'});assert.equal((await voice.turn('call')).receipt.ok,false);assert.equal(body.t,0);await assert.rejects(localVoice({model:'/nonexistent.gguf'}),/ENOENT/);
});
test('fenced model choice is accepted and measured primitive activity reaches recollection',async()=>{
 const body=new LiveSwarm(), prompts=[];
 const voice=new EmbodiedVoice({body,generate:async p=>{prompts.push(JSON.parse(p));return prompts.length===1?'```json\n{"forecast":"move","action":"step"}\n```':'fixture';}});
 const result=await voice.turn('move');assert.equal(body.t,1);assert.equal(result.after.activity.successful,body.lastActivity.filter(a=>a.ok).length);assert.deepEqual(prompts[1].after,result.after);assert.ok(result.after.activity.units.length>0);
});
test('ambiguous multiple choices do not enact anything',async()=>{
 const body=new LiveSwarm();const voice=new EmbodiedVoice({body,generate:async()=>'{"forecast":"x","action":"step"}\n{"forecast":"y","action":"observe"}'});assert.equal((await voice.turn('move')).receipt.ok,false);assert.equal(body.t,0);
});

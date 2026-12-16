import assert from 'node:assert/strict';
import {DynamicSwarm} from './dynamic_swarm.mjs';
import {P} from './primitives.mjs';
const s=new DynamicSwarm();
const kind='test-provenance';
P.set(kind,{name:kind,probes:[[2,4]],run:x=>{if(typeof x!=='number')throw Error('number required');return x*2;}});
try {
 const u=s._addUnit(kind,false); s.units=[u]; u.tone=1;u.sign=1;
 s.say('invalid','respond'); const r=s.step();
 assert.equal(s.feel.at(-1).control,0);assert.equal(u.out,undefined);
 assert.equal(u.practiceOut,4);assert.equal(r.execution.practiceSucceeded,1);assert.equal(r.execution.requestSucceeded,0);
 s.say(3,'respond');u.tone=2;u.sign=2;const r2=s.step();assert.equal(u.out,6);assert.equal(r2.execution.requestSucceeded,1);assert.equal(u.practiceOut,undefined);
 console.log('request failure, practice success, subsequent real success verified');
} finally {P.delete(kind);}

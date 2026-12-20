import assert from 'node:assert/strict';
import {DynamicSwarm} from './dynamic_swarm.mjs';
import {P} from './primitives.mjs';
const s=new DynamicSwarm();
const names=['test-double','test-add'];
P.set(names[0],{name:names[0],probes:[[2,4]],run:x=>{if(typeof x!=='number')throw Error('number');return x*2;}});
P.set(names[1],{name:names[1],probes:[[2,3]],run:x=>{if(typeof x!=='number')throw Error('number');return x+1;}});
try {
 const a=s._addUnit(names[0],false), b=s._addUnit(names[1],false);s.units=[a,b];
 s.say('invalid','respond');
 for(let i=0;i<3;i++){a.tone=b.tone=s.today().tone;s.step();}
 const key=names.join('>');assert.equal(s.practicePairs.get(key),3);assert.equal(s.pairCount.has(key),false);assert.equal(s.bondsByKind.size,0);assert.equal(a.out,undefined);
 s.say(3,'respond');a.tone=b.tone=s.today().tone;a.address={...a.address,dimension:'Movement'};s.step();
 assert.equal(s.transferPairs.get(key),1);assert.equal(s.pairCount.get(key),1);assert.equal(s.practicePairs.get(key),3);assert.equal(s.bondsByKind.size,0);
 console.log('observed successful request encounter after rehearsal; no causal transfer claim');
}finally{names.forEach(n=>P.delete(n));}

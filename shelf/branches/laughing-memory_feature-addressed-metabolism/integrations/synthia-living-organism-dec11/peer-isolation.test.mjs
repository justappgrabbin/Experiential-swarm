import assert from 'node:assert/strict';
import {DynamicSwarm} from './dynamic_swarm.mjs';
import {P,call} from './primitives.mjs';
const a=new DynamicSwarm(), b=new DynamicSwarm();
const names=['isolation-a','isolation-b'];
for(const [i,run] of [x=>x*17,x=>x+23].entries()) P.set(names[i],{name:names[i],probes:[[2,run(2)],[3,run(3)]],run});
const key=names.join('>');
try {
 a._grow(...names);
 assert.equal(a.units.some(u=>u.kind===key),true,'growth must actually occur');
 assert.throws(()=>call(key,7),/no primitive/,'private growth must not enter global registry');
 assert.equal(a.callPrimitive(key,7),142);
 assert.throws(()=>b.callPrimitive(key,7),/no primitive/);
 const c=new DynamicSwarm(); assert.equal(c.units.some(u=>u.kind===key),false);
 a.undo(2); assert.throws(()=>a.callPrimitive(key,7),/no primitive/);
 console.log('private grown capability executes locally, absent from existing and new peers, undo verified');
}finally{[...names,key].forEach(n=>P.delete(n));}

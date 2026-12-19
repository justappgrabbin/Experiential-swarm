import assert from 'node:assert/strict';
import {DynamicSwarm} from './dynamic_swarm.mjs';
import {P} from './primitives.mjs';
const names=['idle-double','idle-add','idle-undefined'];
for(const [i,run] of [x=>x*2,x=>x+1,x=>undefined].entries()) P.set(names[i],{name:names[i],probes:[[2,4]],run});
try {
 const s=new DynamicSwarm(); const [a,b,c]=names.map(n=>s._addUnit(n,false)); s.units=[a,b];
 a.address={...a.address,dimension:'Movement'};
 for(let i=0;i<5;i++){a.tone=b.tone=s.today().tone;s.step();}
 assert.equal(s.pairCount.size,0);assert.equal(s.bondsByKind.size,0);assert.equal(s.practicePairs.get(names[0]+'>'+names[1]),5);
 assert.equal(a.out,undefined);
 a.address={...a.address,dimension:'Evolution'};s.say(2,'respond');assert.equal(s.meet(a,c),-1);
 s.pieces.set('test',{tool:names[2]});assert.equal(s.press('test').ran,false);
 s.say(null,'respond');s.pieces.set('test',{tool:names[0]});const r=s.press('test');assert.equal(r.provenance,'practice');assert.equal(s.pieces.get('test').value,undefined);
 console.log('idle rehearsal, undefined comparison, and manual practice provenance verified');
}finally{names.forEach(n=>P.delete(n));}

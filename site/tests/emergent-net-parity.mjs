import fs from 'node:fs';import assert from 'node:assert/strict';import {EmergentNet as Original} from './fixtures/emergent_net.original.mjs';
const {EmergentNet:Updated}=await import('../emergent_net.js');const rules=JSON.parse(fs.readFileSync('bhantugh_rules.json'));
const units=n=>Array.from({length:n},(_,i)=>({gate:i%64+1,line:i%6+1,color:(i*7)%6+1,tone:(i*5)%6+1,base:i%5+1,dimension:['Movement','Being','Design','Evolution'][i%4]}));
const input=(n,t)=>Array.from({length:n},(_,i)=>(i+t)%5===0?.5:0);
for(const n of [64,128,256,512]){let u=units(n),a=new Original(u,rules),b=new Updated(u,rules);
for(let t=0;t<10;t++){assert.deepEqual(a.step(input(n,t)),b.step(input(n,t)));}assert.deepEqual(a.toJSON(),b.toJSON());assert.deepEqual(a.nets(),b.nets());
let runs=[];for(let trial=0;trial<3;trial++){for(let [name,net] of [['old',a],['new',b]]){let t=performance.now();for(let i=0;i<20;i++)net.step(input(n,i));runs.push([name,(performance.now()-t)/20]);}}
assert.deepEqual(a.toJSON(),b.toJSON());let median=name=>runs.filter(x=>x[0]===name).map(x=>x[1]).sort((a,b)=>a-b)[1];console.log(JSON.stringify({n,synapses:a.possible(),oldMs:median('old'),newMs:median('new'),parity:'exact'}));}

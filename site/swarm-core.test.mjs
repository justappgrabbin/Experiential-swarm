import assert from 'node:assert/strict';
import {DIMENSIONS,updateProbabilities,evolveModulators,modulatedControls,SemanticSwarm} from './swarm-core.mjs';

const bits=Object.fromEntries(DIMENSIONS.map((d,i)=>[d,i%2]));
const p=updateProbabilities(new Map([['a',.25],['b',.25],['c',.25],['d',.25]]),new Set(['a']),new Set(['b']),.2);
assert(Math.abs(p.get('a')-.25)<1e-10);
assert(Math.abs(p.get('b')-.35)<1e-10);
assert(Math.abs(p.get('c')-.2)<1e-10);
assert(Math.abs([...p.values()].reduce((a,b)=>a+b,0)-1)<1e-10);
assert.throws(()=>updateProbabilities(p,new Set(['a']),new Set(['a']),.2));
let m={DA:.5,NA:.15,ACh:.25,HT:.5};
for(let i=0;i<40;i++)m=evolveModulators(m,{reward:.75,surprise:1,novelty:.8,stability:.25});
assert(Object.values(m).every(x=>Number.isFinite(x)&&x>=0&&x<=1));
assert(modulatedControls(m).alpha<=.3);

const s=new SemanticSwarm({seed:125,warmTTL:3});
for(const id of ['a','b','c','d'])s.addParticle({id,kernel:id.charCodeAt(0)-97,bits,memorySlots:1});
assert.throws(()=>s.connect('a','b'));
for(const [a,b] of [['a','b'],['a','c'],['b','d'],['c','d']])s.connect(a,b,{approved:true});
assert.deepEqual([...s.nodes.get('a').probabilities.values()],[.5,.5]);
const r=s.request('a','c',{feedback:{reward:1,surprise:1,novelty:1,stability:0}});
assert.deepEqual(r.path,['a','c']);
assert.equal(r.onDemand,1);
assert(s.nodes.get('a').probabilities.get('c')>.5,'policy learns requested cold neighbor');
for(let i=0;i<15;i++){
  s.tick();
  for(const node of s.nodes.values()){
    assert(s.occupancy(node.id)<=node.memorySlots,'bounded readiness memory');
    assert(Math.abs([...node.probabilities.values()].reduce((a,b)=>a+b,0)-1)<1e-8);
  }
}
assert.equal(s.warmTokens.size<=2,true);
const r2=s.request('a','d');
assert(r2.path.length>=3);
assert.equal(r2.ready+r2.onDemand,r2.path.length-1);
assert.equal(s.edges.size,4,'durable semantic relationships are not consumed');
const out=s.snapshot();
assert(out.events.find(e=>e.type==='route_prepared'));
assert(JSON.stringify(out).length>100);
console.log('PASS: 5-bit particles, Eq.4, neuromodulator controls, owner consent, bounded/expiring warm links, routing, events');

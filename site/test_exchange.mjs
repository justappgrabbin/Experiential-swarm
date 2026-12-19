import {Exchange,triplet} from './exchange.js'
import assert from 'node:assert/strict'
const all=Array.from({length:64},(_,x)=>triplet(x))
assert.equal(new Set(all).size,64)
for(const x of all)assert.match(x,/^[ABCD]{3}$/)
const S={units:['Movement','Space','Evolution','Design','Being'].map((dimension,id)=>({id,address:{dimension,line:1,gate:id+1}}))}
let time=0
const x=new Exchange(S,{},()=>{},()=>time)
const E=[['x','y'],['y','x']],d={E,cycle:true}
assert.equal(x.offer('structure',1,{E,cycle:false}),0)
assert.equal(x.offer('structure',1,d),.08)
assert.equal(x.offer('structure',1,d),0)
const reduced=x.offer('structure',2,d);assert(reduced>0&&reduced<.08)
time+=60000;assert(x.energy(S.units[0])<.001)
assert(x.offer('structure',3,d)>.07)
assert.equal(x.offer('recall',1,{E,prior:E,map:{x:'x',y:'x'}}),0)
assert(x.offer('recall',1,{E,prior:E,map:{x:'y',y:'x'}})>0)
assert.equal(x.offer('limit',1,{state:'blocked',values:['unknown']}),0)
assert(x.offer('limit',1,{state:'blocked',values:['no']})>0)
assert.equal(x.offer('meaning',1,{guess:'what',answer:'who'}),0)
assert(x.offer('meaning',1,{guess:'when',answer:'when'})>0)
assert(x.offer('arithmetic',1,{guess:'+',answer:'+'})>0)
S.units[1].address.line=2
assert.equal(x.offer('structure',4,d),0)
S.units[1].address.line=1;S.units[1].broken=true
assert.equal(x.offer('structure',5,d),0)
x.reset();assert.equal(x.memory.size,0);assert(S.units.every(u=>!u.localFeeling))
console.log('PASS: 64 triplets; 5 routes; mismatch, collapse, incompatibility, broken unit, duplicate, reset; first +0.080, immediate second +'+reduced.toFixed(3)+', recovery after 60s.')

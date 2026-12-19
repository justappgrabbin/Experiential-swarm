import {family} from './families.js'
import assert from 'node:assert/strict'
const all=Array.from({length:64},(_,i)=>family(i+1))
for(const x of all){
 assert.equal(family(x.partner).partner,x.gate)
 assert(x.group.includes(x.gate))
 for(const member of x.group)assert.deepEqual(family(member).group,x.group)
 for(const h of x.harmonic)assert(family(h).harmonic.includes(x.gate))
}
assert.equal(new Set(all.map(x=>x.group.join())).size,21)
assert.equal(new Set(all.map(x=>x.code)).size,64)
console.log('64 complements checked against headers; 21 groups; reciprocal harmonics',all.reduce((a,x)=>a+x.harmonic.length,0)/2)
console.log(all[0],all[11])

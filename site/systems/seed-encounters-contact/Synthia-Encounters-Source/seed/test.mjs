import assert from 'node:assert/strict'
import fs from 'node:fs'
import {compile,parse,serialize,compare,op,record,replay,binary} from './core.mjs'
import {describe} from './native/hexagram.js'
import r from './example.json' with {type:'json'}
const t=compile(r)
for(let x=0;x<64;x++){
 assert.equal(parseInt(binary(x),2),x)
 assert.equal(describe(x).lines.reduce((a,b,i)=>a+(b<<i),0),x)
 for(const name of ['reverse','exchange','NOT','complement'])assert.equal(op(name,op(name,x)),x)
 for(let l=1;l<=6;l++)assert.equal(op('flip',x,l),x^(1<<(l-1)))
 const s=binary(x)
 assert.equal(binary(op('nuclear',x)),[1,2,3,2,3,4].map(i=>s[i]).join(''))
 const oracle=[4,3,2,3,2,1].map(i=>s[i]).join('')
 assert.equal(t.run(x).output,parseInt(oracle,2)^4)
 for(let y=0;y<64;y++)for(const [name,z] of Object.entries({AND:x&y,OR:x|y,XOR:x^y,XNOR:63^(x^y),NAND:63^(x&y),NOR:63^(x|y)}))assert.equal(op(name,x,y),z)
}
console.log('PASS 64 masks, 384 flips, 24576 binary cases, 7 examples + 57 held-out outputs')
for(const [k,v] of [['nsnf1',r.raw],['opening1','EVO.JUP.61.6.VIR.GL24.6.5.2.28.59.12.H8'],['rules1','Sun.?.64.6.6.6.5.29.59.59.99.?.?']])assert.equal(serialize(parse(k,v)),v)
for(const v of ['0','7','-1','3x'])assert.throws(()=>parse(r.schema,r.raw.replace('.3.','.'+v+'.')),/line/)
const unknown=r.raw.replace('.3.','.?.')
assert.equal(compare(parse(r.schema,r.raw),parse(r.schema,unknown)).components[1].status,'unknown')
assert.equal(compile({...r,raw:unknown}).status,'unresolved')
assert.throws(()=>compile({...r,pairs:[[0,0],[0,2]]}),/Conflicting/)
const a=compile({...r,pairs:[[0,2]]})
assert.equal(a.status,'ambiguous');assert(a.alternatives.length>1)
assert.equal(compile({...r,pairs:[[0,37],[1,36]]}).program.step.name,'XNOR')
console.log('PASS schemas, invalid values, line ablation, contradiction, ambiguity and native XNOR')
const child={...r,prior:r,pairs:r.pairs.map(([x,y])=>[x,y^63])}
const e=record(child,13)
assert.equal(e.result.output,37);assert(e.result.trace.some(s=>s.child))
assert.deepEqual(replay(e),e)
fs.writeFileSync('descendant.json',JSON.stringify(e,null,2))
e.result.output=0;assert.throws(()=>replay(e),/mismatch/)
assert.throws(()=>compile({...child,raw:unknown}),/same address/)
console.log('PASS nested execution, replay, changed result rejected, reuse scope')
const times=[]
for(let i=0;i<110;i++){
 const start=performance.now();record(r,13)
 if(i>=10)times.push(performance.now()-start)
}
times.sort((a,b)=>a-b)
console.log({node:process.version,platform:process.platform,arch:process.arch,p50ms:times[49],p95ms:times[94],peakProcessKiB:process.resourceUsage().maxRSS,generated:t.generated,unique:t.unique,tableEntries:t.operations})

import assert from 'node:assert/strict'
import fs from 'node:fs'
import {Encounter,expected,verify} from './encounter.mjs'
function run(cfg){
 const s=new Encounter(cfg)
 for(let i=0;i<5;i++)s.advance()
 return s
}
const w=run()
assert.deepEqual(w.log.map(e=>e.state.map(u=>u.held)),[[1,0,0],[1,1,0],[1,2,0],[1,2,1],[1,2,1]])
assert.deepEqual(w.log.map(e=>e.contacts.length),[0,1,0,1,0])
assert.deepEqual(w.log[3].offers.map(o=>o.status),['rejected','accepted'])
assert.equal(w.log[2].solo.output,26)
assert.equal(w.log[4].solo.output,37)
assert(w.log[4].solo.trace.some(s=>s.depth===1))
const p=w.log[1].offers[0].packet
assert.deepEqual(Object.keys(p).sort(),['body','id','parent','version'])
assert.equal(w.log[3].offers[1].packet.parent,p.id)
console.log('PASS native bonds, two transfers, task rejection, minimal packet, nested lineage')
const snap=w.snapshot()
fs.writeFileSync('verified-run.json',JSON.stringify(snap,null,2))
for(let i=0;i<=5;i++){
 const part={...snap,events:snap.events.slice(0,i)}
 const restored=Encounter.restore(part)
 while(restored.round<5)restored.advance()
 assert.deepEqual(restored.snapshot(),snap)
}
snap.events[4].solo.output=0
assert.throws(()=>Encounter.restore(snap),/diverged/)
console.log('PASS recovery at every tick and replay mismatch')
const [a,b,c]=w.units
a.local.tools.clear()
for(let x=0;x<64;x++)assert.equal(b.local.run(x).output,expected(x,true))
b.local.tools.clear()
for(let x=0;x<64;x++)assert.equal(c.local.run(x).output,expected(x,true))
const isolated=new Encounter()
isolated.advance();isolated.advance()
isolated.units[0].local.tools.clear()
for(let x=0;x<64;x++)assert.equal(isolated.units[1].local.run(x).output,expected(x))
console.log('PASS B original 64/64 without A, B descendant 64/64 without A, C descendant 64/64 without A or B tools')
for(const cfg of [{line:6},{share:false}]){
 const s=run(cfg)
 assert(s.log[1].contacts[0].visible)
 assert.equal(s.log[1].offers[0].status,cfg.line?'rejected':'disabled')
 assert.equal(s.units[2].local.tools.size,0)
}
const far=new Encounter();far.advance()
assert.equal(far.step().offers.length,0)
assert.equal(far.units[1].local.tools.size,0)
const bad=structuredClone(p);bad.body[0].name='unknown'
assert.throws(()=>verify(bad,3,expected),/Unknown/)
bad.body=Array(6).fill({name:'reverse'})
assert.throws(()=>verify(bad,3,expected),/limit/)
console.log('PASS no proximity, incompatible line, no consent, unsupported instruction, budget')
const times=[]
for(let i=0;i<60;i++){
 const start=performance.now();run()
 if(i>=10)times.push(performance.now()-start)
}
times.sort((a,b)=>a-b)
console.log({node:process.version,platform:process.platform,arch:process.arch,fiveTickMedianMs:times[24],p95ms:times[47],processPeakKiB:process.resourceUsage().maxRSS})

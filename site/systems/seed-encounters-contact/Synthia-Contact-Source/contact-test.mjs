import assert from 'node:assert/strict'
import fs from 'node:fs'
import {compile,record,replay,portable} from './core.mjs'
import sample from './example.json' with {type:'json'}
const r={...sample,mode:'ring'},e=record(r,13),t=compile(r),l=t.log
assert.equal(l.consensusAt,3)
assert.equal(l.messages,70)
assert.equal(l.payloadBytes,4620)
assert(l.rounds[0].every(a=>a.remaining>1))
assert(l.rounds[2].every(a=>a.remaining===1))
assert.equal(e.result.output,26)
console.log('PASS ring',l.rounds.map(row=>row.map(a=>a.remaining).join(',')).join(' / '),l.messages,'messages',l.payloadBytes,'payload bytes')
const isolated=compile({...r,mode:'isolated'})
assert.equal(isolated.status,'incomplete')
assert.equal(isolated.log.messages,0)
assert.deepEqual(isolated.log.rounds[0],isolated.log.rounds[5])
assert.throws(()=>portable(record({...r,mode:'isolated'},13)))
assert.equal(compile({...r,raw:r.raw.replace('.3.','.?.')}).status,'unresolved')
assert.equal(compile({...r,pairs:[[0,2]]}).status,'ambiguous')
assert.throws(()=>compile({...r,pairs:[[1,2],[1,3]]}))
console.log('PASS disconnected, missing line, ambiguity, conflicting examples')
const child=record({...r,prior:r,pairs:r.pairs.map(([x,y])=>[x,63-y])},13)
assert(child.result.trace.some(a=>a.child))
for(const [name,event] of [['Synthia-Tool',e],['Contact-Child',child]]){
 fs.writeFileSync(name+'.json',JSON.stringify(event,null,2))
 fs.writeFileSync(name+'.mjs',portable(event))
 const fn=(await import('./'+name+'.mjs')).default
 assert.throws(()=>fn(64))
 const live=compile(event.request)
 for(let x=0;x<64;x++){
  const b=x.toString(2).padStart(6,'0')
  const expected=parseInt([4,3,2,3,2,1].map(i=>b[i]).join(''),2)^4^(event===child?63:0)
  assert.equal(live.run(x).output,expected)
  assert.equal(fn(x),expected)
 }
 assert.deepEqual(replay(event),event)
 const bad=structuredClone(event);bad.decision.log.rounds[0][0].remaining++
 assert.throws(()=>replay(bad))
 console.log('PASS',name,'7 seen + 57 held out, live and exported, replay, altered trace refused')
}
for(let n=1;n<=7;n++){
 const req={...sample,pairs:sample.pairs.slice(0,n)}
 const a=compile(req),b=compile({...req,mode:'ring'})
 assert.equal(b.status,a.status);assert.deepEqual(b.program,a.program)
}
const times=[]
for(let i=0;i<55;i++){
 const start=performance.now();record(r,13)
 if(i>=5)times.push(performance.now()-start)
}
times.sort((a,b)=>a-b)
console.log('PASS parity for 1–7 units',{p50ms:times[24],p95ms:times[47],peakProcessKiB:process.resourceUsage().maxRSS,node:process.version})

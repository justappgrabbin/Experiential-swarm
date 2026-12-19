import {start,next,DEFAULT_CONFIG,format} from './transition.js'
import {performance as timer} from 'node:perf_hooks'
import {pack,resolve,unit,plan,kinds,changed} from './calculator.js'
import {total} from './maya.js'
import {cpus} from 'node:os'
console.log(process.version,cpus()[0].model,process.memoryUsage())
for(const diagonal of [false,true])for(const damping of ['none','fixed','tzolkin','bars','marks']){
 const t=timer.now(),cpu=process.cpuUsage()
 let back=0,novel=0,rawNovel=0,attempts=0
 for(let seed=1;seed<=10;seed++){
  let {state,context}=start('Sun',10.1,seed),seen=new Set([format(state)]),raw=new Set()
  for(let n=0;n<2000;){
   if(++attempts>100000)throw Error('stuck')
   const r=next(state,context,{...DEFAULT_CONFIG,diagonal,damping})
   if(r.fired!=='hold'){
    n++;back+=Number(context.prevGate===r.state.gate)
    const k=[r.state.gate,r.state.line,r.state.color,r.state.tone,r.state.base].join('/')
    novel+=Number(!raw.has(k));raw.add(k)
    rawNovel+=Number(!seen.has(r.address));seen.add(r.address)
   }
   state=r.state;context=r.context
  }
 }
 console.log({diagonal,damping,attempts,backPct:back/200,newActivationPct:novel/200,newAddressPct:rawNovel/200,ms:timer.now()-t,cpu:process.cpuUsage(cpu)})
}
function bench(name,n,fn){
 let checksum=0;const t=timer.now()
 for(let i=0;i<n;i++)checksum+=fn(i)
 console.log(name,{n,nsPerOp:Math.round((timer.now()-t)*1e6/n),checksum})
}
for(const depth of [1,6,12,36,128]){
 const arr=Uint8Array.from({length:depth},(_,i)=>(i*7+13)%64),index=pack([...arr])
 bench('packed '+depth,100000,i=>resolve(index,i%depth))
 bench('flat byte '+depth,100000,i=>arr[i%depth])
}
global.gc?.()
const heap=process.memoryUsage().heapUsed
const u=unit('bench','Sun',10.1),opts={selection:'weighted'}
let delta=0,stable=0,lines=0,steps=0,t=timer.now()
while(u.events.length<2000){
 const r=plan(u,null,opts);steps++
 if(r.fired==='hold'){u.occupied={...u.occupied,state:r.state,context:r.context};continue}
 const e=u.complete(r);delta+=e.delta.length;stable+=r.whatPreserved.length;lines+=changed(e.before.context.history.at(-1),e.after.context.history.at(-1)).length
}
const ms=timer.now()-t
global.gc?.()
console.log({steps,ms,completed:String(total(u.count)),delta,stable,lines,retainedHeap:process.memoryUsage().heapUsed-heap,serializedBytes:Buffer.byteLength(u.save())})
bench('checkpoint seek',100000,i=>u.seek(i%2000).gate)
bench('reverse 2000',100,()=>{let n=0;for(const e of u.trace())n+=e.before.gate;return n})

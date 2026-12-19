import {channelsBetween,loadChannels} from './emergent_net.js'
import {maskFromKingWen} from './kingwen.js'
import {Needs} from './needs.js'
// Reversible grouping of the existing six lines, not a new hexagram numbering.
export function triplet(mask){
 if(!Number.isInteger(mask)||mask<0||mask>63)throw RangeError()
 return [0,2,4].map(i=>'ABCD'[(mask>>i)&3]).join('')
}
export function cyclic(E){
 const edges=new Map()
 for(const [a,b] of E)edges.set(a,[...(edges.get(a)||[]),b])
 function walk(a,path){return path.has(a)||(edges.get(a)||[]).some(b=>walk(b,new Set([...path,a])))}
 return [...edges.keys()].some(a=>walk(a,new Set()))
}
export function sameEdges(A,B,m){
 if(!m||A.length!==B.length)return false
 const ids=new Set(A.flat()),mapped=[...ids].map(x=>m[x])
 return mapped.every(Boolean)&&new Set(mapped).size===ids.size&&A.every(([a,b])=>B.some(([x,y])=>x===m[a]&&y===m[b]))
}
const tasks={
 structure:['Movement','Space','Dependency shape checked',d=>d.E.length>0&&cyclic(d.E)===d.cycle],
 recall:['Evolution','Design','Earlier pattern checked',d=>sameEdges(d.prior,d.E,d.map)],
 limit:['Being','Design','Unusable step caught',d=>d.state==='blocked'&&d.values.includes('no')],
 meaning:['Space','Evolution','Word role confirmed',d=>!!d.guess&&d.guess===d.answer],
 arithmetic:['Design','Movement','Operation confirmed',d=>!!d.guess&&d.guess===d.answer]
}
export class Exchange {
 constructor(S,rules,display=()=>{},clock=()=>performance.now()){
 this.S=S;this.ch=loadChannels(rules);this.display=display;this.clock=clock;this.reset()
 }
 reset(){this.used=new Set();this.memory=new Map();this.last=new Map();this.log=[]
 for(const u of this.S.units)delete u.localFeeling
 this.display(this.log)}
 energy(u){
 const f=u.localFeeling
 return f?f.amount*Math.exp(-(this.clock()-f.at)/12000):0
 }
 offer(task,key,d){
 const [src,dst,label,test]=tasks[task],id=JSON.stringify([task,key])
 if(this.used.has(id)||this.used.size>=256)return 0
 const team=dim=>this.S.units.filter(u=>!u.broken&&!u.latent&&u.address.dimension===dim&&u.address.gate).slice(0,16)
 let best
 for(const a of team(src))for(const b of team(dst)){
 if(a===b)continue
 const links=channelsBetween(this.ch,a.address,b.address,{dimension:false})
 if(!links.length)continue
 const code=triplet(maskFromKingWen(a.address.gate)),recipient=b.id+':'+task
 const age=this.clock()-(this.last.get(recipient)??-1e9)
 const demand=1-0.8*Math.exp(-age/15000)
 const skill=this.memory.get(recipient)?.rules[task]?.[code]?.confidence??0.5
 const score=demand*(skill+0.05*links.length+this.energy(a))
 if(!best||best.score<score)best={a,b,score,code,recipient,demand,level:links[0].level}
 }
 if(!best)return 0
 const {a,b,code,recipient,demand,level}=best
 // Separate needs ledger per receiver. Only a successful task-specific check closes its gap.
 const ledger=this.memory.get(recipient)||new Needs()
 const need=ledger.raise(task,id)
 if(!need)return 0
 // The receiving unit owns its check; a supplier cannot send an award amount.
 if(!b.acceptContribution)Object.defineProperty(b,'acceptContribution',{enumerable:false,value:function(kind,payload){
 const [,wanted,,check]=tasks[kind]
 return !this.broken&&!this.latent&&this.address.dimension===wanted&&check(payload)
 }})
 if(!b.acceptContribution(task,d)){ledger.open=ledger.open.filter(n=>n!==need);return 0}
 ledger.record(need,code,true,{reason:label})
 this.memory.set(recipient,ledger);this.used.add(id);this.last.set(recipient,this.clock())
 const gain=0.08*demand
 a.localFeeling={amount:Math.min(0.24,this.energy(a)+gain),at:this.clock(),from:b.id}
 this.log.unshift({src,dst,label,code,gain,level,unit:a.id,receiver:b.id,gate:a.address.gate})
 this.log.length=Math.min(this.log.length,5);this.display(this.log)
 return gain
 }
}
